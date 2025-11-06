const { Sequelize, DataTypes } = require("sequelize");


const sequelize = new Sequelize("contact_app", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

sequelize
  .authenticate()
  .then(() => console.log("MySQL connected successfully!"))
  .catch((err) => console.error("Error connecting to MySQL:", err));

const userModel = require("../model/User")(sequelize, DataTypes);

// userModel.sync()

module.exports = sequelize;
