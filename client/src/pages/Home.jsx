import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import "./Home.css";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  console.log("Home page rendered");
  console.log("Current search value:", search);

  const loadPosts = async () => {
    console.log("➡️ Loading all approved posts...");

    try {
      const data = await api.get("/posts");
      console.log("✅ Posts API response:", data);

      const finalPosts = Array.isArray(data) ? data : data.posts || [];
      setPosts(finalPosts);

      console.log("Posts stored in state:", finalPosts);
    } catch (err) {
      console.error("❌ Failed to load posts:", err);
      setPosts([]);
    }
  };

  const searchPosts = async () => {
    console.log("Search button clicked");
    console.log("Search query:", search);

    if (!search.trim()) {
      console.warn("Empty search → loading all posts");
      return loadPosts();
    }

    try {
      const data = await api.get(`/posts/search?q=${search}`);
      console.log("✅ Search API response:", data);

      const finalPosts = Array.isArray(data) ? data : data.posts || [];
      setPosts(finalPosts);

      console.log("Search results stored:", finalPosts);
    } catch (err) {
      console.error("❌ Search failed:", err);
      setPosts([]);
    }
  };

  useEffect(() => {
    console.log(" Home useEffect triggered");
    loadPosts();
  }, []);

  return (
    <>
      <section className="hero">
        <h1>Buy & Sell within MSU</h1>
        <p>Safe • Student-Only • Trusted Marketplace</p>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search items..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              console.log("⌨️ Typing search:", e.target.value);
            }}
          />
          <button onClick={searchPosts}>Search</button>
        </div>
      </section>

      <section className="posts-section">
        <h2 className="section-title">Available Items</h2>

        <div className="posts-grid">
          {posts.length === 0 && (
            console.warn("No posts to display") || <p>No posts found.</p>
          )}

          {posts.map((post) => (
            <div key={post._id} className="post-card">
              {post.images?.length > 0 && (
                <img
                  src={`http://localhost:5000/${post.images[0].replace(/\\/g, "/")}`}
                  alt={post.title}
                  onClick={() => {
                    console.log("Clicked post:", post._id);
                    navigate(`/post/${post._id}`);
                  }}
                  style={{ cursor: "pointer" }}
                />
              )}

              <h3>{post.title}</h3>
              <p className="price">₱{post.price}</p>
              <p className="desc">{post.description}</p>
              <p className="category">{post.category}</p>

              <p className="contact">
                Contact: <b>{post.contact}</b>
              </p>

              <span className="status">{post.status}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
