const express2 = require('express');
const router = express2.Router();
const postController = require('../controllers/postController');

router.get('/', postController.getAllPosts);
router.get('/create', postController.getCreate);
router.post('/create', postController.createPost);
router.get('/post/:id', postController.getDetail);
router.get('/edit/:id', postController.getEdit);
router.post('/edit/:id', postController.updatePost);
router.get('/delete/:id', postController.deletePost);

module.exports = router;