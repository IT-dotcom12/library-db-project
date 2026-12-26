module.exports = (sequelize, Sequelize) => {
  const BookCopy = sequelize.define("bookcopy", {
    inventoryNumber: {
      type: Sequelize.INTEGER
    },
    bookId: {
      type: Sequelize.INTEGER
    }
  });

  return BookCopy;
};