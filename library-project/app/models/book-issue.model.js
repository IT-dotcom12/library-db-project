module.exports = (sequelize, Sequelize) => {
  const BookIssue = sequelize.define("bookissue", {
    readerId: {
      type: Sequelize.INTEGER
    },
    copyId: {
      type: Sequelize.INTEGER
    }
  });

  return BookIssue;
};