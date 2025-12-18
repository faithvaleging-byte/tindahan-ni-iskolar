import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import "./MyPosts.css";

export default function MyPosts() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  const loadMyPosts = async () => {
    try {
      const data = await api.get("/posts/me/mine"); 
      setPosts(data);
    } catch (err) {
      console.error("LOAD MY POSTS ERROR:", err.message);
      alert("Failed to load posts");
    }
  };

  const deletePost = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await api.del(`/posts/${id}`);
      alert("Post deleted successfully");
      loadMyPosts();
    } catch {
      alert("Delete failed");
    }
  };

  const markAsSold = async (id) => {
    try {
      await api.post(`/posts/${id}/sold`);
      alert("Marked as sold");
      loadMyPosts();
    } catch {
      alert("Failed to mark as sold");
    }
  };

  useEffect(() => {
    loadMyPosts();
  }, []);

  return (
    <div className="my-posts-container">
      <h2 className="my-title">My Posts</h2>

      {posts.length === 0 && <p>You have no posts yet.</p>}

      <div className="my-posts-grid">
        {posts.map((post) => (
          <div key={post._id} className="my-post-card">
            {post.images?.length > 0 && (
              <img
                src={`http://localhost:5000/${post.images[0].replace(/\\/g, "/")}`}
                alt={post.title}
              />
            )}

            <h3>{post.title}</h3>
            <p>₱{post.price}</p>
            <p>{post.description}</p>
            <p>Status: {post.status}</p>

            <div className="my-buttons">
              <button onClick={() => navigate(`/edit/${post._id}`)}>
                ✏ Edit
              </button>

              {post.status !== "sold" && (
                <button onClick={() => markAsSold(post._id)}>
                  ✅ Mark as Sold
                </button>
              )}

              <button
                onClick={() => deletePost(post._id)}
                className="delete-btn"
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
