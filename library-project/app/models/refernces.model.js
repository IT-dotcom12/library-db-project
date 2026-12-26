module.exports = (db) => {

  // Category references
  db.book.belongsTo(db.category, {
    foreignKey: 'categoryId'
  });

  db.category.hasMany(db.book, {
    foreignKey: 'categoryId'
  });

  // Book references
  db.bookCopy.belongsTo(db.book, {
    foreignKey: 'bookId'
  });

  db.book.hasMany(db.bookCopy, {
    foreignKey: 'bookId'
  });

  // Reader references
  db.bookIssue.belongsTo(db.reader, {
    foreignKey: 'readerId'
  });

  db.reader.hasMany(db.bookIssue, {
    foreignKey: 'readerId'
  });

  // BookIssue references
  db.issueList.belongsTo(db.bookIssue, {
    foreignKey: 'issueId'
  });

  db.bookIssue.hasMany(db.issueList, {
    foreignKey: 'issueId'
  });

  // BookCopy references
  db.issueList.belongsTo(db.bookCopy, {
    foreignKey: 'copyId'
  });

  db.bookCopy.hasMany(db.issueList, {
    foreignKey: 'copyId'
  });

  // Fine references
  db.fine.belongsTo(db.bookIssue, {
    foreignKey: 'issueId'
  });

  db.bookIssue.hasMany(db.fine, {
    foreignKey: 'issueId'
  });

};