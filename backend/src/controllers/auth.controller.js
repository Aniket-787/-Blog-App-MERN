const userModel = require('../models/user.model')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');



async function registerController(req,res){
    const {username,email,password} = req.body;

    const isexist = await userModel.findOne({
        email
    })

    if(isexist){
        return res.status(409).json({
            message:"User already exist!"
        })
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const user = await userModel.create({
        username,
        email,
        password:hashedPassword
    });

    const token = await jwt.sign({id:user._id},process.env.JWT_SECRET);
    res.cookie('token',token)

    res.status(200).json({
        message:"User Registered successfully!"
    })
};

async function loginController(req,res){
    const {email,password} = req.body;

    const user = await userModel.findOne({
        email
    })
    if(!user){
        return res.status(401).json({
            message:"User not found!"
        })
    };

    const isValid = await bcrypt.compare(password,user.password);
    if(!isValid){
        return res.status(401).json({
            message:"Unauthorized!"
        })
    }

    const token = await jwt.sign({id:user._id},process.env.JWT_SECRET);
    res.cookie('token',token);


    res.status(200).json({
        message:"User login Successfully!",
        user
    })
};

 async function logoutController(req, res){
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false, 
  });
  res.status(200).json({ message: "Logged out successfully" });
};


module.exports = {registerController,loginController,logoutController}