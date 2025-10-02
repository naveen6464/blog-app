const express = require('express');
const mongoose = require('mongoose');
const redis = require('redis');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/blog', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Redis client
const redisClient = redis.createClient();
redisClient.connect().catch(console.error);

// Blog Post Schema
const postSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: String,
  createdAt: { type: Date, default: Date.now },
});
postSchema.index({ createdAt: -1 }); // Query optimization
const Post = mongoose.model('Post', postSchema);

// Helper: Cache middleware
async function cache(req, res, next) {
  const key = req.originalUrl;
  const cached = await redisClient.get(key);
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  res.sendResponse = res.json;
  res.json = (body) => {
    redisClient.setEx(key, 60, JSON.stringify(body)); // Cache for 60s
    res.sendResponse(body);
  };
  next();
}

// Get all posts (cached)
app.get('/posts', cache, async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 }).lean();
  res.json(posts);
});

// Get single post (cached)
app.get('/posts/:id', cache, async (req, res) => {
  const post = await Post.findById(req.params.id).lean();
  if (!post) return res.status(404).json({ error: 'Not found' });
  res.json(post);
});

// Create post
app.post('/posts', async (req, res) => {
  const post = new Post(req.body);
  await post.save();
  res.status(201).json(post);
});

// Update post
app.put('/posts/:id', async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean();
  if (!post) return res.status(404).json({ error: 'Not found' });
  res.json(post);
});

// Delete post
app.delete('/posts/:id', async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
