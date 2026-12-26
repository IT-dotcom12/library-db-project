module.exports = (sequelize, Sequelize) => {
  const Reader = sequelize.define("reader", {
    fullName: {
      type: Sequelize.STRING
    }
  });

  return Reader;
};