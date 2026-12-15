function PostCard({ post, onLike }) {
  console.log("Render PostCard:", post.id);
  const initials = post.author
    .split(" ")
    .slice(-2)
    .map(part => part[0])
    .join("");

  return (
    <article className="post-card">
      <div className="post-header">
        <span className="post-avatar" aria-hidden="true">{initials}</span>
        <div className="post-meta">
          <strong>{post.author}</strong>
          <span><time>{post.time}</time> · Bạn bè</span>
        </div>
        <span className="more-button" aria-hidden="true">···</span>
      </div>
      <p className="post-content">{post.content}</p>
      <div className="post-actions">
        <span className="like-count"><span aria-hidden="true">👍</span> {post.likes}</span>
        <button
          className="like-button"
          onClick={() => onLike(post.id)}
          aria-label={`Thích bài viết của ${post.author}`}
        >
          <span aria-hidden="true">♡</span> Thích
        </button>
      </div>
    </article>
  );
}

export default PostCard;
