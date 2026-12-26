const ab = require("../models");
const LibraryGroup = db.libraryGroup;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if(!req.body.title) {
        res.status(400).send ({
            message: "Content can not be empty"
        });
        return;
    }

    const librarygroup = {
        name: req.body.title,
        description: req.body.description,
        baseLibraryGroup: req.body.baseLibraryGroup
    };

    LibraryGroup.create(libraryGroup)
      .then(data => {
        res.send(data);
      })
      .catch(err => {
        res.status(500).send({
          message:
            err.message || "Some error occurred while creating the LibraryGroup."
        });
      });
};

exports.findAll = (req, res) => {
    const name = req.query.name;
    var condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;
    
    libraryGroup.findAll({where: condition})
     .then(data => {
       res.send(data); 
     })
     .catch(err => {
        res.status(500).send({
          message:
            err.message || "Some error occurred while retrieving Library group."
        });
     });
};

exports.findOne = (req, res) => {
  const id = req.params.id;
  
  LibraryGroup.findByPk(id)
   .then(data => {
     if(data) {
        res.send(data);
    }else{
        res.status(404).send({
         message: `Cannot find LibraryGroup with id=${id}.` 
        });
    }
   })
   .catch(err => {
     res.status(500).send({
       message: "Error retrieving LibraryGroup with id=" + id
    });
   });
};

exports.update = (req, res) => {
  const id = req.params.id;
  
  LibraryGroup.update(req.body, {
    where: { id: id}
  })
   .then(num => {
     if(num == 1){
        res.send({
           message: "LibraryGroup was updated successfully." 
        });
     }else{
        res.send({
          message: `Cannot update LibraryGroup with id=${id}. Maybe LibraryGroup was not found or req.body is empty!`
        });
     }
   })
   .catch(err => {
     res.status(500).send({
        message: "Error updating LibraryGroup with id=" + id
    });
   });
};

exports.delete = (req, res) => {
  const id = req.params.id;
  
  LibraryGroup.destroy({
    where: { id: id}
  })
   .then(num => {
     if(num == 1){
        res.send({
           message: "LibraryGroup was deleted successfully!" 
        });
    }else{
        res.send({
            message: `Cannot delete LibraryGroup with id=${id}. Maybe LibraryGroup was not found!`
        });
    }
   })
   .catch(err => {
     res.status(500).send({
       message: "Could not delete LibraryGroup with id=" + id 
     });
   });
};

exports.deleteAll = (req, res) => {

};