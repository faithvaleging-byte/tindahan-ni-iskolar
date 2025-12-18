import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import "./CreatePost.css";

export default function CreatePost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [contact, setContact] = useState("");
  const [images, setImages] = useState([]);

  console.log("PAGE LOADED: CreatePost");
  console.log("STATE:", { title, price, images });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?.role === "admin") {
      alert("Admins cannot create posts.");
      navigate("/admin");
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("contact", contact);

      for (let file of images) {
        formData.append("images", file);
      }

      const res = await api.post("/posts", formData);

      console.log("✅ SERVER RESPONSE:", res);
      alert("Post created successfully!");

      navigate("/my-posts");
    } catch (err) {
      console.error("🔥 CREATE POST ERROR:", err);
      alert(err.message || "Failed to create post");
    }
  };

  return (
    <div className="create-container">
      <div className="create-card">
        <h2>Create Post</h2>

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <input
            type="text"
            placeholder="Item title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Contact Number"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
          />

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setImages(e.target.files)}
          />

          <button type="submit">Post Item</button>
        </form>
      </div>
    </div>
  );
}
