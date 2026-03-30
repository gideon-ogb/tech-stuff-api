const db = require("../db-config");
const knex = require("knex");

module.exports = {
  find,
  findById,
  add,
  update,
  remove,
};

function find() {
  return db("item")
    .join("user", "user.id", "item.user_id")
    .select(
      "item.id as id",
      "name",
      "description",
      "daily_price",
      "availability",
      "image_url",
      "full_name as owner",
      "user.id as owner_user_id",
      "city as owner_city",
      "state as owner_state"
    );
}

function findById(id) {
  return db("item")
    .join("user", "user.id", "item.user_id")
    .select(
      "item.id as id",
      "name",
      "description",
      "daily_price",
      "availability",
      "image_url",
      "full_name as owner",
      "user.id as owner_user_id",
      "city as owner_city",
      "state as owner_state"
    )
    .where("item.id", id)
    .first();
}

function add(itemData) {
  return db("item")
    .insert(itemData, "id")
    .then(([id]) => {
      return db("item").where({ id }).first();
    });
}

function update(updatedData, id) {
  return db("item")
    .update(updatedData)
    .where({ id })
    .then((updated) => {
      if (updated === 1) return db("item").where({ id }).first();
    });
}

function remove(id) {
  return db("item").del().where({ id });
}
