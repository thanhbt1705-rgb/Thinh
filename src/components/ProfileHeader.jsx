function ProfileHeader({ showFeed, onToggleFeed }) {
  return (
    <section className="profile-card" aria-label="Thông tin cá nhân">
      <div className="cover-photo" aria-label="Ảnh bìa trang cá nhân">
        <div className="cover-shape cover-shape-one" />
        <div className="cover-shape cover-shape-two" />
        <span className="cover-caption">Mỗi ngày là một điều đáng nhớ</span>
      </div>

      <div className="profile-identity">
        <div className="profile-avatar" aria-label="Ảnh đại diện Nguyễn Minh Anh">
          MA
        </div>
        <div className="profile-details">
          <h1>Nguyễn Minh Anh</h1>
          <p>128 bạn bè · Sinh viên ngành Ứng dụng Web</p>
        </div>
        <button
          className="secondary-button profile-feed-toggle"
          onClick={onToggleFeed}
          aria-expanded={showFeed}
          aria-controls="posts"
        >
          {showFeed ? "Ẩn bài viết" : "Hiện bài viết"}
        </button>
      </div>

      <nav className="profile-nav" aria-label="Điều hướng trang cá nhân">
        <a className="active" href="#posts">Bài viết</a>
        <a href="#about">Giới thiệu</a>
        <a href="#friends">Bạn bè</a>
        <a href="#photos">Ảnh</a>
      </nav>
    </section>
  );
}

export default ProfileHeader;
