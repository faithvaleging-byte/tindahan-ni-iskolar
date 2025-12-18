const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  try {
    const { title, description, price, category, contact } = req.body;
    const images = req.files ? req.files.map(file => file.path.replace(/\\/g, "/")) : [];

    const post = new Post({
      title,
      description,
      price,
      category,
      contact,
      images,
      owner: req.user._id,
      status: "approved"   
    });

    await post.save();
    res.json({ message: "Post created!", post });
  } catch (err) {
    console.error("CREATE POST ERROR:", err);
    res.status(500).json({ message: "Failed to create post" });
  }
};

exports.getApprovedPosts = async (req, res) => {
  try {
    const posts = await Post.find({ status: "approved" })
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch {
    res.status(500).json({ message: "Failed to load posts" });
  }
};

exports.searchPosts = async (req, res) => {
  try {
    const q = req.query.q || "";

    const posts = await Post.find({
      status: "approved",
      $or: [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } }
      ]
    });

    res.json(posts);
  } catch {
    res.status(500).json({ message: "Search failed" });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("owner", "name email");

    res.json(post);
  } catch {
    res.status(404).json({ message: "Post not found" });
  }
};

exports.getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ owner: req.user._id });
    res.json(posts);
  } catch {
    res.status(500).json({ message: "Failed to load your posts" });
  }
};

exports.updatePost = async (req, res) => {
  try {
    await Post.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Post updated" });
  } catch {
    res.status(500).json({ message: "Failed to update post" });
  }
};

exports.deletePost = async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted" });
  } catch {
    res.status(500).json({ message: "Failed to delete post" });
  }
};

exports.markAsSold = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    post.status = "sold";
    await post.save();

    res.json({ message: "Marked as sold" });
  } catch {
    res.status(500).json({ message: "Failed to mark as sold" });
  }
};
