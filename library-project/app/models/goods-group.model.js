module.exports = (sequelize, Sequelize) => {

  const Category = sequelize.define("category", {
    name: {
      type: Sequelize.STRING
    },
    baseCategory: {
      type: Sequelize.INTEGER
    }
  });

  const Book = sequelize.define("book", {
    name: {
      type: Sequelize.STRING
    },
    inventoryNumber: {
      type: Sequelize.INTEGER
    }
  });

  const Reader = sequelize.define("reader", {
    fullName: {
      type: Sequelize.STRING
    }
  });

  const BookIssue = sequelize.define("bookissue", {
    readerId: {
      type: Sequelize.INTEGER
    },
    copyId: {
      type: Sequelize.INTEGER
    }
  });

  const IssueList = sequelize.define("issuelist", {
    copyId: {
      type: Sequelize.INTEGER
    },
    issueId: {
      type: Sequelize.INTEGER
    }
  });

  const BookCopy = sequelize.define("bookcopy", {
    inventoryNumber: {
      type: Sequelize.INTEGER
    },
    bookId: {
      type: Sequelize.INTEGER
    }
  });

  const Fine = sequelize.define("fine", {
    issueId: {
      type: Sequelize.INTEGER
    }
  });

  return {
    Category,
    Book,
    Reader,
    BookIssue,
    IssueList,
    BookCopy,
    Fine
  };
};