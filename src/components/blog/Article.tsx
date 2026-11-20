import Bubbles from "@/components/inner/Bubbles";
import { relatedPosts, type Post } from "@/content/blog";
import PostCard from "./PostCard";

// ARTICLE: the cover, then the article's own text in a reading column (.article in inner.css styles its headings,
// lists, tables and images), a row of further articles, and the closing enquiry panel the service pages use.
export default function Article({ post, posts }: { post: Post; posts: Post[] }) {
  return (
    <>
      <section data-dive="" className="svc-sec hexfield svc-sec--why article-sec">
        <div className="wrap">
          <div className="article-col">
            {post.image && (
              <figure className="article__cover">
                <img
                  src={post.image.src}
                  alt={post.image.alt}
                  width={post.image.width}
                  height={post.image.height}
                  fetchPriority="high"
                  decoding="async"
                />
              </figure>
            )}
            {/* Imported and reduced to plain content tags by tools/blog/import.py */}
            <div className="article" dangerouslySetInnerHTML={{ __html: post.html }} />
            <p className="article__back">
              <a href="/blog">
                <span aria-hidden="true">←</span> All articles
              </a>
            </p>
          </div>
        </div>
      </section>

      <section data-dive="" className="svc-sec svc-sec--methods" aria-labelledby="moreTitle">
        <div className="wrap">
          <header className="insights__head">
            <h2 id="moreTitle" data-split="">
              Keep reading.
            </h2>
            <a className="insights__all" href="/blog">
              All articles <span aria-hidden="true">→</span>
            </a>
          </header>
          <div className="insights__grid" data-stagger="">
            {relatedPosts(post, posts).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <section data-dive="" className="svc-cta" aria-labelledby="ctaTitle">
        <div className="wrap">
          <div className="svc-cta__panel">
            <Bubbles />
            <h2 id="ctaTitle">Need underwater support?</h2>
            <p>
              Share your vessel details, location and the work required. Our team will review the scope and come back
              to you with a practical plan.
            </p>
            <div className="svc-cta__actions">
              <a className="btn" href="/contact-us" data-enquire="">
                Send an enquiry
              </a>
              <a className="btn btn--ghost" href="/#services">
                Our services
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
