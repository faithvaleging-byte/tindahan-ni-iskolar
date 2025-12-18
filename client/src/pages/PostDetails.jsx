import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";
import "./PostDetails.css";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    loadPost();
  }, []);

  const loadPost = async () => {
    try {
      const data = await api.get(`/posts/${id}`);
      setPost(data);
    } catch (err) {
      alert("Failed to load post");
    }
  };

  if (!post) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div className="details-container">
      <img
        src={`http://localhost:5000/${post.images?.[0]}`}
        alt={post.title}
        className="details-img"
      />

      <h2>{post.title}</h2>
      <p><b>Price:</b> ₱{post.price}</p>
      <p><b>Description:</b> {post.description}</p>
      <p><b>Category:</b> {post.category}</p>
      <p><b>Seller:</b> {post.owner?.name}</p>
      <p><b>Contact:</b> {post.contact}</p>
    </div>
  );
}
