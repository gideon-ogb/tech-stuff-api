const db = require("../db-config");

module.exports = {
  getMyItems,
  getMyRentals,
  addRental,
  getRentalRequests,
};

function getMyItems(user_id) {
  return db("item").where({ user_id });
}

function getMyRentals(user_id) {
  return db("item")
    .join("rental_request", "item.id", "rental_request.item_id")
    .join("user", "item.user_id", "user.id")
    .select(
      "item.*",
      "rental_request.message",
      "rental_request.created_at",
      "rental_request.rental_term",
      "rental_request.start_date",
      "rental_request.approved",
      "username as owner_username",
      "full_name as owner_name",
      "phone_number as owner_phone_number",
      "email as owner_email"
    )
    .where("rental_request.user_id", user_id);
}

function addRental(rental_request) {
  return db("rental_request")
    .insert(rental_request, "id")
    .then(([id]) => {
      return db("rental_request").where({ id }).first();
    });
}

function getRentalRequests(item_id) {
  return db("item")
    .join("rental_request", "item.id", "rental_request.item_id")
    .join("user", "rental_request.user_id", "user.id")
    .select(
      "item.*",
      "rental_request.message",
      "rental_request.created_at",
      "rental_request.rental_term",
      "rental_request.start_date",
      "rental_request.approved",
      "username as renter_username",
      "full_name as renter_name",
      "phone_number as renter_phone_number",
      "email as renter_email"
    )
    .where("rental_request.item_id", item_id);
}
