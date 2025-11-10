const blogModel = require('../models/blog.model');
const userModel = require('../models/user.model');
const uploadImage = require('../service/storage.service')
const { v4: uuidv4 } = require('uuid');


async function blogCreateController(req,res){
    const {title,content,tags} = req.body;
    console.log(title,content,tags)
    const thumbnail = req.file;
 
    const result = await uploadImage(thumbnail.buffer,`${uuidv4()}`);
    const user = await userModel.findOne({
        _id:req.user.id
    })

    const tagsArray = tags
  .split(" ")
  .map(tag => tag.trim())
  .filter(tag => tag !== "");
    
    const blog = await blogModel.create({
        title:title,
        content:content,
        tags:tagsArray,
        author: user.username,
        thumbnail: result.url   
    });

    res.status(201).json({
        message:"Blog created successfully",
        blog
});
    
}


 async function blogEditController(req, res) {
  try {
    const { title, content, tags } = req.body;
    const blogId = req.params.id;

    // 🔹 Step 1: Find blog first
    const blog = await blogModel.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // 🔹 Step 2: Authorization check
    if (blog.author.toString() !== req.user.username.toString()) {
      return res.status(403).json({ message: "Not authorized to edit this blog" });
    }

    // 🔹 Step 3: Update only provided fields
    if (title) blog.title = title;
    if (content) blog.content = content;
    if (tags) blog.tags = tags.split(",").map((t) => t.trim());
    if (req.file) blog.thumbnail = req.file.pathOrUrl || req.file.location;

    await blog.save();

    res.status(200).json({
      message: "Blog updated successfully",
      blog,
    });
  } catch (error) {
    console.error("Error updating blog:", error);
    res.status(500).json({
      message: "Error updating blog",
      error: error.message,
    });
  }
}


async function blogDeleteController(req,res){
    const{id} = req.params 

     const blogId = req.params.id;

    const blog = await blogModel.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to edit this blog" });
    }

    try {
        const blog = await blogModel.deleteOne({
        _id:id
        })

        res.status(200).json({
          message:"Blog deleted!"
    })
    } catch (error) {
        res.status(409).json({
            message:"Oops, we encounter an issue!",
        })
        console.log(error)
    }
}

async function getBlogsController(req,res){
    const {email} = req.user;
    const user = await userModel.findOne({email:email})
    
    try {
         const blogs = await blogModel.find({author:user.username})
         
    res.status(200).json({
        message:"All your Blogs Loaded!",
        blogs
    })
    } catch (error) {
        res.status(409).json({
            message:"Oops, issue loading blogs! "
        })
        console.log(error)
    }

}

async function getAllBlogs(req,res){
    try {

         const blogs = await blogModel.find({})

         res.status(200).json({
            message:"Hey, Your daily sip of knowledge is ready!",
            blogs
         })
        
    } catch (error) {
        res.status(409).json({
            message:"Issue Occured during Loading!"
        })
        console.log(error)
    }
}

async function getSingleBlog(req,res){
    const {id} = req.params;

    try {

        const blog = await blogModel.findOne({
            _id:id
        });

        res.status(200).json({
            message:"Blog Ready to read!.",
            blog
        })
        
    } catch (error) {
        res.status(409).json({
            message:"Issue Occured during Loading!"
        })
        console.log(error)
    }
} 

async function searchBlogController(req, res) {
  try {
    const { tag } = req.query;
    if (!tag) {
      return res.status(400).json({ message: "Tag is required" });
    }

    const blogs = await blogModel.find({
      tags: { $regex: tag, $options: "i" },
    });

    if (blogs.length === 0) {
      return res.status(404).json({ message: "No result found!" });
    }

    res.status(200).json({
      message: "Search completed!",
      blogs,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error while searching!",
      error: error.message,
    });
  }
}


module.exports = {blogCreateController,blogEditController,blogDeleteController,getBlogsController,getAllBlogs,getSingleBlog,searchBlogController}