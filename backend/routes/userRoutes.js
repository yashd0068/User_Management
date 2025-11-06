const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");
const verifyToken = require("../middleware/authMiddleware");  // 


// REGISTER
router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);
//router.post("/:id", verifyToken, contactController.updateContact);


module.exports = router;
