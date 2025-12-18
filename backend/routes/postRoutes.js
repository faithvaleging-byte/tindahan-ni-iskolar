const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

const {
  createPost,
  getApprovedPosts,
  getPostById,
  searchPosts,
  getMyPosts,
  updatePost,
  deletePost,
  markAsSold,
} = require("../controllers/postController");

router.get("/", getApprovedPosts);

router.get("/search", searchPosts);

router.get("/me/mine", auth, getMyPosts);

router.post("/", auth, upload.array("images", 5), createPost);

router.put("/:id", auth, updatePost);

router.delete("/:id", auth, deletePost);

router.post("/:id/sold", auth, markAsSold);

router.get("/:id", getPostById);

module.exports = router;
