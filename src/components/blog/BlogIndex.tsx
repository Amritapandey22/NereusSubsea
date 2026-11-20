import { TOPICS, formatDate, getPosts, topicOf } from "@/content/blog";
import PostCard from "./PostCard";

// BLOG INDEX: the newest article as a wide feature, then every other article as a card. The topic buttons filter the
// cards and "Show more" reveals them a page at a time (scripts/pages/service.js); without JavaScript all are listed.
export default async function BlogIndex() {
  const [latest, ...rest] = await getPosts();
  return (
    <section data-dive="" className="svc-sec hexfield svc-sec--why blog" aria-labelledby="blogTitle" data-blog="">
      <div className="wrap">
        <a className="blog-feature" href={`/blog/${latest.slug}`} data-topic={topicOf(latest)}>
          <figure className="blog-feature__media">
            {latest.image && (
              <img
                src={latest.image.src}
                alt={latest.image.alt}
                width={latest.image.width}
                height={latest.image.height}
                decoding="async"
              />
            )}
          </figure>
          <div className="blog-feature__body">
            <p className="post__meta">
              <span>Latest · {topicOf(latest)}</span>
              <time dateTime={latest.date}>{formatDate(latest.date)}</time>
            </p>
            <h2>{latest.title}</h2>
            <p className="blog-feature__excerpt">{latest.excerpt}</p>
            <span className="btn btn--small">
              Read article <span aria-hidden="true">→</span>
            </span>
          </div>
        </a>

        <header className="blog__head">
          <h2 id="blogTitle" data-split="">
            All articles
          </h2>
          <div className="blog__filters" role="group" aria-label="Filter articles by topic">
            <button className="blog__filter is-on" type="button" data-filter="" aria-pressed="true">
              All
            </button>
            {TOPICS.map((topic) => (
              <button key={topic} className="blog__filter" type="button" data-filter={topic} aria-pressed="false">
                {topic}
              </button>
            ))}
          </div>
        </header>

        <div className="insights__grid blog__grid" id="blogGrid">
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <p className="blog__more">
          <button className="btn btn--ghost" id="blogMore" type="button" hidden>
            Show more articles
          </button>
        </p>
      </div>
    </section>
  );
}
