const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  suggest
} = require('../controllers/postController');

// GET /api/posts
router.get('/', getPosts);
// GET /api/posts/:id
router.get('/:id', getPost);
// Protected routes
router.post('/', auth, createPost);
router.put('/:id', auth, updatePost);
router.delete('/:id', auth, deletePost);
// AI suggestion - requires auth
router.post('/suggest', auth, suggest);

module.exports = router;
