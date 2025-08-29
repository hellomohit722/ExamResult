const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectDB = require('./db/Connect');
const path = require('path');
require('dotenv').config();

connectDB();

const app = express();

const port = process.env.PORT || 3000;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie());

app.use('/user', userRoutes);
app.use('/', HomeRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
