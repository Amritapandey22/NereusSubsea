import { cache } from "react";
import { cleanArticle, textOf } from "@/lib/blog-html";
import snapshot from "./posts.json";

// Blog articles, read live from the WordPress blog (nereussubsea.com/blog) and refreshed every REFRESH seconds: a
// post published or edited there shows up here without a deploy. If WordPress cannot be reached, the bundled
// snapshot (posts.json, written by tools/blog/import.py) is served instead. Newest first.
export type Post = {
  slug: string;
  title: string;
  /** ISO date, e.g. "2026-10-29". */
  date: string;
  categories: string[];
  excerpt: string;
  /** src: the cover at full size; thumb: a smaller copy for cards. */
  image: { src: string; thumb: string; width: number; height: number; alt: string } | null;
  /** Reading time. */
  minutes: number;
  /** Plain content tags only (lib/blog-html). */
  html: string;
};

/** How long a fetched copy of the blog is reused before WordPress is asked again (seconds). */
export const REFRESH = 600;
/** How long to wait for WordPress before falling back to the snapshot (ms). */
const FETCH_TIMEOUT = 15000;

const API =
  "https://www.nereussubsea.com/blog/wp-json/wp/v2/posts?per_page=100&_embed=wp:featuredmedia,wp:term" +
  "&_fields=slug,date,title,content,_links.wp:featuredmedia,_links.wp:term,_embedded";

const SNAPSHOT = snapshot as Post[];
// Covers saved with the site (resized, served from this domain) are used for the articles the snapshot knows.
const LOCAL_IMAGE = new Map(SNAPSHOT.map((p) => [p.slug, p.image]));

// Category names as shown here (the blog's own have a few typos).
const CATEGORY: Record<string, string> = {
  "Underater ship pugging-blanking": "Plugging & Blanking",
  "Rov Services": "ROV Services",
};

type WpMedia = {
  source_url?: string;
  alt_text?: string;
  media_details?: { width?: number; height?: number; sizes?: Record<string, { source_url?: string }> };
};
type WpPost = {
  slug: string;
  date: string;
  title: { rendered: string };
  content: { rendered: string };
  _embedded?: { "wp:featuredmedia"?: WpMedia[]; "wp:term"?: { name: string; taxonomy: string }[][] };
};

function cover(slug: string, media?: WpMedia): Post["image"] {
  const local = LOCAL_IMAGE.get(slug);
  if (local) return local;
  if (!media?.source_url) return null;
  const sizes = media.media_details?.sizes ?? {};
  return {
    src: media.source_url,
    thumb: sizes.medium_large?.source_url ?? sizes.medium?.source_url ?? media.source_url,
    width: media.media_details?.width ?? 1400,
    height: media.media_details?.height ?? 700,
    alt: textOf(media.alt_text ?? ""),
  };
}

function toPost(wp: WpPost, slugs: Set<string>): Post {
  const html = cleanArticle(wp.content.rendered, slugs);
  const text = textOf(html);
  // The opening paragraph, not a heading above it.
  let excerpt = textOf(/<p>([\s\S]*?)<\/p>/.exec(html)?.[1] ?? text);
  if (excerpt.length > 190) excerpt = `${excerpt.slice(0, 190).replace(/\s+\S*$/, "").replace(/[,;:.]+$/, "")}…`;
  const terms = wp._embedded?.["wp:term"]?.flat() ?? [];
  return {
    slug: wp.slug,
    title: textOf(wp.title.rendered),
    date: wp.date.slice(0, 10),
    categories: terms.filter((t) => t.taxonomy === "category").map((t) => CATEGORY[textOf(t.name)] ?? textOf(t.name)),
    excerpt,
    image: cover(wp.slug, wp._embedded?.["wp:featuredmedia"]?.[0]),
    minutes: Math.max(1, Math.round(text.split(" ").length / 220)),
    html,
  };
}

/** One page of posts. A busy WordPress (429 / 503) gets one more try after a short pause. */
async function fetchPage(page: number) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(`${API}&page=${page}`, {
      next: { revalidate: REFRESH },
      // A slow or unresponsive WordPress must never hold a page: give up and serve the snapshot instead.
      signal: AbortSignal.timeout(FETCH_TIMEOUT),
      headers: { "User-Agent": "Mozilla/5.0 (compatible; NereusSubseaSite/1.0)" },
    });
    if (attempt > 0 || (res.status !== 429 && res.status !== 503)) return res;
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }
}

/** Every article from WordPress, newest first; the snapshot if WordPress cannot be reached. */
async function loadPosts(): Promise<{ posts: Post[]; live: boolean }> {
  try {
    const all: WpPost[] = [];
    for (let page = 1; page <= 10; page++) {
      const res = await fetchPage(page);
      if (!res.ok) throw new Error(`WordPress answered ${res.status}`);
      const batch = (await res.json()) as WpPost[];
      all.push(...batch);
      if (batch.length < 100) break;
    }
    if (!all.length) throw new Error("WordPress returned no posts");
    const slugs = new Set(all.map((p) => p.slug));
    return { posts: all.map((p) => toPost(p, slugs)).sort((a, b) => b.date.localeCompare(a.date)), live: true };
  } catch (error) {
    console.error("[blog] live fetch failed, serving the bundled snapshot:", error);
    return { posts: SNAPSHOT, live: false };
  }
}

// One fetch per server process, shared by every page it renders: a build renders ~70 blog pages at once, and asking
// WordPress for the whole blog once per page overloads it. A live result is reused for REFRESH seconds, a fallback
// to the snapshot for one minute before WordPress is tried again.
let shared: { at: number; ttl: number; result: Promise<{ posts: Post[]; live: boolean }> } | null = null;

/** Every article, newest first. */
export const getPosts = cache(async (): Promise<Post[]> => {
  if (!shared || Date.now() - shared.at > shared.ttl) {
    const entry = { at: Date.now(), ttl: REFRESH * 1000, result: loadPosts() };
    shared = entry;
    void entry.result.then(({ live }) => {
      if (!live) entry.ttl = 60_000;
    });
  }
  return (await shared.result).posts;
});

export const getPost = async (slug: string) => (await getPosts()).find((p) => p.slug === slug);

// The blog's many categories, gathered into the few topics the index filters by. Anything unlisted is company news.
export const TOPICS = ["Hull cleaning", "Inspection & survey", "Repair", "Maintenance", "Company news"] as const;
export type Topic = (typeof TOPICS)[number];

const TOPIC_OF: Record<string, Topic> = {
  "Underwater Hull Cleaning": "Hull cleaning",
  Biofouling: "Hull cleaning",
  "Hull Inspection": "Inspection & survey",
  "Underwater Surveys": "Inspection & survey",
  "ROV Services": "Inspection & survey",
  "Underwater Ship Repair": "Repair",
  "Plugging & Blanking": "Repair",
  "Underwater Maintenance": "Maintenance",
};

export const topicOf = (post: Post): Topic => TOPIC_OF[post.categories[0]] ?? "Company news";

const DATE = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const formatDate = (iso: string) => DATE.format(new Date(`${iso}T00:00:00Z`));

/** Up to `count` other articles: the same topic first (newest first), then the newest of the rest. */
export function relatedPosts(post: Post, posts: Post[], count = 3) {
  const others = posts.filter((p) => p.slug !== post.slug);
  const topic = topicOf(post);
  return [...others.filter((p) => topicOf(p) === topic), ...others.filter((p) => topicOf(p) !== topic)].slice(0, count);
}
