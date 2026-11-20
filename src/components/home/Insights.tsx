import PostCard from "@/components/blog/PostCard";
import { getPosts } from "@/content/blog";

// INSIGHTS: latest three blog posts; image wipes and title rises (motion.js)
export default async function Insights() {
  const posts = await getPosts();
  return (
    <section data-dive="" className="insights" id="insights" aria-labelledby="insightsTitle">
      <div className="wrap">
        <header className="insights__head">
          <div>
            <h2 id="insightsTitle" data-split="">
              From the dive log.
            </h2>
          </div>
          <a className="insights__all" href="/blog">
            All articles <span aria-hidden="true">→</span>
          </a>
        </header>
        <div className="insights__grid">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
