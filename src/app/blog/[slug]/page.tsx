import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/blog/Article";
import InnerHero from "@/components/inner/InnerHero";
import JsonLd from "@/components/layout/JsonLd";
import SiteShell from "@/components/layout/SiteShell";
import { formatDate, getPost, getPosts, topicOf } from "@/content/blog";
import { SITE_URL, pageSchema } from "@/lib/site";
import "@/styles/page.css";
import "@/styles/service.css";
import "@/styles/inner.css";

type Props = { params: Promise<{ slug: string }> };

// The articles known at build time are built ahead; one published later is built the first time it is asked for.
// Each page is refreshed from WordPress every REFRESH seconds (content/blog).
export const generateStaticParams = async () => (await getPosts()).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} | Nereus Subsea`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", publishedTime: post.date, images: post.image ? [post.image.src] : undefined },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const schema = pageSchema({
    path: `/blog/${post.slug}`,
    crumb: post.title,
    schema: {
      "@type": "BlogPosting",
      headline: post.title,
      datePublished: post.date,
      description: post.excerpt,
      ...(post.image ? { image: `${SITE_URL}${post.image.src}` } : {}),
      author: { "@type": "Organization", name: "Nereus Subsea" },
    },
  });
  return (
    <SiteShell script="service" ocean={false}>
      <main id="main">
        <InnerHero title={post.title} short>
          <p className="article-meta">
            <a href="/blog">Blog</a>
            <span>{topicOf(post)}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.minutes} min read</span>
          </p>
        </InnerHero>
        <Article post={post} posts={await getPosts()} />
      </main>
      <JsonLd data={schema} />
    </SiteShell>
  );
}
