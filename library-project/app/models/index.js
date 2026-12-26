const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD
, {
host: dbConfig.HOST,
dialect: dbConfig.dialect,
port: dbConfig.port,
operatorsAliases: false,
pool: {
max: dbConfig.pool.max,
min: dbConfig.pool.min,
acquire: dbConfig.pool.acquire,
idle: dbConfig.pool.idle
}
});
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.tutorials = require("./tutorial.model.js")(sequelize, Sequelize)
db.libraryGroup= require("./library-group.model.js")(sequelize, Sequelize)
db.bookIssue = require("./book-issue.model.js")(sequelize, Sequelize);

db.book = require("./book.model.js")(sequelize, Sequelize);
db.issueList = require("./issue-list.model.js")(sequelize, Sequelize);
db.reader = require("./reader.model.js")(sequelize, Sequelize);
db.bookCopy = require("./book-copy.model.js")(sequelize, Sequelize);
db.fine = require("./fine.model.js")(sequelize, Sequelize);
require('./references.model.js')(db)

module.exports = db;