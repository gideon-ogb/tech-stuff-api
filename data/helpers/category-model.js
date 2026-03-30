const db = require("../db-config");

module.exports = {
  find,
  findById,
  add,
  update,
  remove,
};

function find() {
  return db("category");
}

function findById(id) {
  return db("category").where({ id }).first();
}

function add(categoryData) {
  return db("category")
    .insert(categoryData, "id")
    .then(([id]) => {
      return db("category").where({ id }).first();
    });
}

function update(updatedData, id) {
  return db("category")
    .update(updatedData)
    .where({ id })
    .then((updated) => {
      console.log({ updated });
      return db("category").where({ id });
    });
}

function remove(id) {
  return db("category").del().where({ id });
}
