require("dotenv").config();
const express = require("express");
const cors = require("cors");
require("./config/db");

const userRoutes = require("./routes/userRoutes");
const contactRoutes = require("./routes/contactRoutes");

const { verifyToken } = require("./middleware/authMiddleware"); // middleware import

const app = express(); // create instance of express

app.use(cors()); // its emable CORS gloally ( .use()-> add middleware to express)
app.use(express.json());


app.use("/api/auth", userRoutes); // public routes (register, login) 
app.use("/api/contacts", contactRoutes); // protected routes


app.get("/", (req, res) => {
  res.send("API is running...");
});

//  Start server 
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
