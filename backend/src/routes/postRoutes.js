const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const verifyToken = require('../middlewares/authMiddleware');

router.post('/', verifyToken, async (req, res) => {
  const { title, body } = req.body;
  const { id: userId, role } = req.user;
  if (!['admin','editor'].includes(role)) return res.status(403).json({ message: 'Forbidden' });
  const post = await Post.create({ title, body, authorId: userId });
  res.status(201).json(post);
});

router.put('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;
  const { id: userId, role } = req.user;
  const post = await Post.findById(id);
  if (!post) return res.status(404).json({ message: 'Not found' });

  if (role === 'editor' && post.authorId.toString() !== userId) {
    return res.status(403).json({ message: 'Editors can only edit their own posts' });
  }
  post.title = req.body.title ?? post.title;
  post.body = req.body.body ?? post.body;
  await post.save();
  res.json(post);
});

router.delete('/:id', verifyToken, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admins only' });
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

router.get('/', verifyToken, async (req, res) => {
  const posts = await Post.find().populate('authorId','username role');
  res.json(posts);
});

module.exports = router;
