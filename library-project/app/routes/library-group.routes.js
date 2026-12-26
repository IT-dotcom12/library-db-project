module.exports = app => {
  const libraryGroup = require("../controllers/library-group.controller.js");

  var router = require("express").Router();

  router.post("/", libraryGroup.create);
  router.get("/", libraryGroup.findAll);
  router.get("/:id", libraryGroup.findOne);
  router.put("/:id", libraryGroup.update);
  router.delete("/:id", libraryGroup.delete);

  app.use('/api/libraryGroup', router);
};