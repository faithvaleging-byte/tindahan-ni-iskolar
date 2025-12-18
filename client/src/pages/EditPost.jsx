import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../services/api";
import "./EditPost.css";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [contact, setContact] = useState("");
  const [images, setImages] = useState([]);
  const [currentImages, setCurrentImages] = useState([]);

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const post = await api.get(`/posts/${id}`);
      setTitle(post.title);
      setDescription(post.description);
      setPrice(post.price);
      setCategory(post.category);
      setContact(post.contact);
      setCurrentImages(post.images || []);
    } catch {
      alert("Failed to load post");
    }
  };

  const handleUpdate = async (e) => {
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

      await api.put(`/posts/${id}`, formData);

      alert("✅ Post updated successfully!");
      navigate("/my-posts");
    } catch {
      alert("Update failed");
    }
  };

  return (
    <div className="edit-container">
      <div className="edit-card">
        <h2>Edit Post</h2>

        <form onSubmit={handleUpdate} encType="multipart/form-data">
          <input
            type="text"
            placeholder="Item Title"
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
            placeholder="Contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
          />
          {currentImages.length > 0 && (
            <img
              src={`http://localhost:5000/${currentImages[0].replace(/\\/g, "/")}`}
              alt="preview"
              style={{
                width: "100%",
                borderRadius: "10px",
                marginBottom: "12px",
              }}
            />
          )}

          <input
            type="file"
            multiple
            onChange={(e) => setImages(e.target.files)}
          />

          <button type="submit">Save Changes</button>
        </form>
      </div>
    </div>
  );
}
