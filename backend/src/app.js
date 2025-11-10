const express = require('express');
const connectDB = require('./DB/db')
const authRoute = require('./routes/auth.route')
const blogRoute = require('./routes/blog.route')
const cookieParser = require('cookie-parser');
const cors = require("cors");
connectDB()
const app = express()
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(cookieParser())
app.use(express.json())

app.use(express.urlencoded({ extended: true }));
app.use('/api/auth',authRoute);
app.use('/api/blog',blogRoute);

module.exports = app;