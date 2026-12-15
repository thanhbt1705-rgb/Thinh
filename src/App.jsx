import { useEffect, useState } from "react";
import Header from "./components/Header";
import ProfileHeader from "./components/ProfileHeader";
import ProfileSidebar from "./components/ProfileSidebar";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);

  console.log("Render App");

  function handleLike(id) {
    setPosts(prev =>
      prev.map(post =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  }

  useEffect(() => {
    document.title = `Nguyễn Minh Anh | Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    <>
      <Header />
      <main className="profile-page">
        <ProfileHeader
          showFeed={showFeed}
          onToggleFeed={() => setShowFeed(prev => !prev)}
        />
        <div className="profile-layout">
          <aside className="profile-sidebar">
            <ProfileSidebar />
          </aside>
          <section className="profile-timeline" id="posts">
            {showFeed ? (
              <NewsFeed posts={posts} onLike={handleLike} />
            ) : (
              <div className="empty-feed">
                <h2>Bài viết đang được ẩn</h2>
                <p>Chọn “Hiện bài viết” trên trang cá nhân để xem lại.</p>
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
