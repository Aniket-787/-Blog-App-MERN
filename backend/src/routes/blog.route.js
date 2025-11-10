const express = require('express');
const authMiddleware = require('../middleware/auth.middlware');
const blogController = require('../controllers/blog.controller')
const multer = require('multer')
const route = express.Router();
const upload = multer({ storage: multer.memoryStorage() });
route.post('/create',authMiddleware,upload.single('thumbnail'),blogController.blogCreateController)

route.put("/edit/:id", authMiddleware, upload.single("thumbnail"),blogController.blogEditController)
route.delete('/delete/:id',authMiddleware,blogController.blogDeleteController);

route.get('/Blogs',authMiddleware,blogController.getBlogsController)

route.get('/treasure',blogController.getAllBlogs)

route.get('/coin/:id',authMiddleware,blogController.getSingleBlog)

route.get('/search',blogController.searchBlogController)

module.exports = route;