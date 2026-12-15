import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike }) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section className="feed" id="news-feed" aria-label="Bài viết trên trang cá nhân">
      <div className="feed-heading">
        <h2>Bài viết ({posts.length})</h2>
      </div>
      {posts.map(post => (
        <PostCard key={post.id} post={post} onLike={onLike} />
      ))}
    </section>
  );
}

export default NewsFeed;
