module.exports = (sequelize, Sequelize) => {
  const IssueList = sequelize.define("issuelist", {
    copyId: {
      type: Sequelize.INTEGER
    },
    issueId: {
      type: Sequelize.INTEGER
    }
  });

  return IssueList;
};