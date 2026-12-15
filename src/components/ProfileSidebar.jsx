const friends = [
  { name: "Quốc Bảo", initials: "QB", tone: "blue" },
  { name: "Hoài Nam", initials: "HN", tone: "green" },
  { name: "Thu Hà", initials: "TH", tone: "rose" },
  { name: "Gia Huy", initials: "GH", tone: "purple" },
  { name: "Lan Chi", initials: "LC", tone: "orange" },
  { name: "Minh Khang", initials: "MK", tone: "teal" },
];

function ProfileSidebar() {
  return (
    <>
      <section className="side-card" id="about">
        <h2>Giới thiệu</h2>
        <p className="bio">Đang học React và lưu lại những điều thú vị mỗi ngày ✨</p>
        <ul className="profile-facts">
          <li><span aria-hidden="true">⌂</span> Sống tại Thành phố Hồ Chí Minh</li>
          <li><span aria-hidden="true">▣</span> Học tại Lớp Ứng dụng Web</li>
          <li><span aria-hidden="true">♡</span> Thích công nghệ và cà phê</li>
        </ul>
      </section>

      <section className="side-card" id="friends">
        <div className="side-card-heading">
          <div>
            <h2>Bạn bè</h2>
            <p>128 người bạn</p>
          </div>
          <a href="#friends" aria-label="Xem tất cả bạn bè">Xem tất cả</a>
        </div>
        <div className="friends-grid">
          {friends.map(friend => (
            <div className="friend" key={friend.initials}>
              <span className={`friend-avatar tone-${friend.tone}`}>
                {friend.initials}
              </span>
              <span>{friend.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="side-card" id="photos">
        <div className="side-card-heading">
          <h2>Ảnh</h2>
          <a href="#photos" aria-label="Xem tất cả ảnh">Xem tất cả</a>
        </div>
        <div className="photo-grid" aria-label="Ảnh kỷ niệm">
          <span className="photo-tile photo-one" />
          <span className="photo-tile photo-two" />
          <span className="photo-tile photo-three" />
          <span className="photo-tile photo-four" />
          <span className="photo-tile photo-five" />
          <span className="photo-tile photo-six" />
        </div>
      </section>
    </>
  );
}

export default ProfileSidebar;
