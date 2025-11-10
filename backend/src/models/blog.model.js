const mongoose = require('mongoose');


const blogSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    content:{
        type:String,
        required:true,
    },
    tags:{
        type:[String],
        default:[],
    },
    thumbnail:{
        type:String,
        default:"",
    },
    author: {
      type: String, 
      required: true,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    comments: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        text: {
          type: String,
          required: true,
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
        
      },
    ],
},{timestamps:true});

blogSchema.path("likes").default(() => []);
blogSchema.path("comments").default(() => []);

const blogModel = mongoose.model('blog',blogSchema);

module.exports = blogModel;