module.exports = (sequelize, Sequelize) => {
  const Fine = sequelize.define("fine", {
    issueId: {
      type: Sequelize.INTEGER
    }
  });

  return Fine;
};