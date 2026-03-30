module.exports = {
  findByUsername,
  add,
};

const db = require("../db-config.js");

function findByUsername(username) {
  return db("user").where({ username }).first();
}

function add(user) {
  return db("user")
    .insert(user, "id")
    .then(([id]) => {
      // return user by the id
      return db("user").where({ id }).first();
    });
}
