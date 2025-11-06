module.exports = (sequelize, DataTypes) => {
  const Contact = sequelize.define("Contact", {
    contact_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    contact: DataTypes.STRING,
    address: DataTypes.STRING,
    user_id: DataTypes.INTEGER // foreign key                                             
  });

  return Contact;
};
