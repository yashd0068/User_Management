const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const contactController = require("../controller/userController");

router.post("/", verifyToken, contactController.createContact);
router.get("/", verifyToken, contactController.getAllContacts);
router.put("/:id", verifyToken, contactController.updateContact);
router.get("/:id", verifyToken, contactController.getContactById); 
//router.put("/:id", verifyToken, contactController.updateContact);  

router.delete("/:id", verifyToken, contactController.deleteContact);



module.exports = router;
