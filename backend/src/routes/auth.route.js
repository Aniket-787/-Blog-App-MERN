const express = require('express');
const authController = require('../controllers/auth.controller')
const authMiddleware = require('../middleware/auth.middlware')
const route = express.Router();

// route.get('/health',(req,res)=>{
//     res.status(200).json({
//         message:"I am health, carry on!"
//     });
// })

route.post('/register',authController.registerController);
route.post('/login',authController.loginController)
route.get('/logout',authController.logoutController)

module.exports = route;