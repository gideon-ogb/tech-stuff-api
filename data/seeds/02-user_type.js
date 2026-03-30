exports.seed = function (knex) {
  // Deletes ALL existing entries
  return knex("user_type")
    .truncate()
    .then(function () {
      // Inserts seed entries
      return knex("user_type").insert([{ name: "renter" }, { name: "owner" }]);
    });
};
