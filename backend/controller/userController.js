const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.JWT_SECRET;

// Initialize models
const User = require("../model/User")(sequelize, DataTypes);
const Contact = require("../model/Contact")(sequelize, DataTypes);


exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
    //  contacts,
      password: hashedPassword
    });

    res.status(201).json({ message: "User registered successfully!", user });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Check password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ message: "Invalid password" });

    // Generate JWT
    const token = jwt.sign(
      { user_id: user.user_id, email: user.email },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful", token });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.createContact = async (req, res) => {
  try {
    const { name, email, contact, address } = req.body;
    const user_id = req.user.user_id; // logged in user id

    const contactData = await Contact.create({
      name,
      email,
      contact,
      address,
      user_id
    });

    res.status(201).json({ message: "Contact added successfully", contact: contactData });

  } catch (error) {
    res.status(500).json({ message: "Error creating contact", error: error.message });
  }
};

exports.getAllContacts = async (req, res) => {
  try {
    const user_id = req.user.user_id;

    const contacts = await Contact.findAll({ where: { user_id } });

    res.json(contacts);

  } catch (error) {
    res.status(500).json({ message: "Error fetching contacts", error: error.message });
  }
};


                         
// exports.updateContact = async (req, res) => {
//   try {
//     const user_id = req.user.user_id;
//     const contact_id = req.params.id;
//     const { name, email, contact, address } = req.body;
//     const contactRecord = await Contact.findOne({ where: { contact_id, user_id } });
//     if (!contactRecord) return res.status(404).json({ message: "Unauthorized or Contact Not Found" });
//     contactRecord.name = name;
//     contactRecord.email = email;
//     contactRecord.contact = contact;
//     contactRecord.address = address;
//     await contactRecord.save();

//     res.json({ message: "Contact updated successfully", contact: contactRecord });  
//   } catch (error) {
//     res.status(500).json({ message: "Error updating contact", error: error.message });
//   } 
// };  

exports.getContactById = async (req, res) => {
  try {
    const user_id = req.user.user_id;
    const contact_id = req.params.id;

    const contact = await Contact.findOne({ where: { contact_id, user_id } });

    if (!contact)
      return res.status(404).json({ message: "Contact not found or unauthorized" });

    res.json(contact);

  } catch (error) {
    res.status(500).json({ message: "Error fetching contact", error: error.message });
  }
};


exports.updateContact = async (req, res) => {
  try {
    const user_id = req.user.user_id; // from token
    const contact_id = req.params.id; // from URL
    const { name, email, contact, address } = req.body;

    // Find the contact belonging to this user
    const contactRecord = await Contact.findOne({ where: { contact_id, user_id } });

    if (!contactRecord)
      return res.status(404).json({ message: "Unauthorized or Contact Not Found" });

    // Update fields
    contactRecord.name = name || contactRecord.name;
    contactRecord.email = email || contactRecord.email;
    contactRecord.contact = contact || contactRecord.contact;
    contactRecord.address = address || contactRecord.address;

    await contactRecord.save();

    res.json({
      message: "Contact updated successfully",
      contact: contactRecord,
    });
  } catch (error) {
    console.error("Error updating contact:", error);
    res.status(500).json({
      message: "Error updating contact",
      error: error.message,
    });
  }
};


exports.deleteContact = async (req, res) => {
  try {
    const user_id = req.user.user_id;
    const contact_id = req.params.id;

    const contact = await Contact.findOne({ where: { contact_id, user_id } });
    if (!contact) return res.status(404).json({ message: "Unauthorized or Contact Not Found" });

    await contact.destroy();
    res.json({ message: "Contact deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: "Error deleting contact", error: error.message });
  }
};
