import { formatDate, topicOf, type Post } from "@/content/blog";

// One article as a card: cover, topic and date, title, opening lines. Shared by the homepage's Insights row, the
// blog index and the "more articles" row under an article (.post in styles.css).
export default function PostCard({ post, heading: Heading = "h3" }: { post: Post; heading?: "h2" | "h3" }) {
  const topic = topicOf(post);
  return (
    <article className="post" data-topic={topic}>
      <a className="post__link" href={`/blog/${post.slug}`}>
        <figure className="post__media">
          {post.image && (
            <img src={post.image.thumb} alt={post.image.alt} width="640" height="337" loading="lazy" decoding="async" />
          )}
        </figure>
        <p className="post__meta">
          <span>{topic}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <Heading>{post.title}</Heading>
        <p className="post__excerpt">{post.excerpt}</p>
        <span className="post__cta" aria-hidden="true">
          Read article<i>→</i>
        </span>
      </a>
    </article>
  );
}
