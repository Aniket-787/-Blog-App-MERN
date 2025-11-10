const jwt = require('jsonwebtoken')
const userModel = require('../models/user.model')
async function authMiddleware(req,res,next){
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"login first to access!"
        })
    };

    try {
        const decoded = await jwt.verify(token,process.env.JWT_SECRET);
        console.log(decoded)
        const user = await userModel.findOne({_id:decoded.id})
        console.log(user)
        req.user = user;
        next()
    } catch (error) {
        return res.status(401).json({
                  message:'Invalid token, please login again'
              })
    }
}


module.exports = authMiddleware;