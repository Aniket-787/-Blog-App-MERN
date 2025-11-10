const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    username:{
        required:true,
        type:String
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Please enter a valid email address"]
    },
    password:{
        type:String,
        required:true,
    },
},{timestamps:true});


const userModel = mongoose.model('User',userSchema);

module.exports = userModel;