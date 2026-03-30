exports.seed = function (knex) {
  // Deletes ALL existing entries
  return knex("category")
    .truncate()
    .then(function () {
      // Inserts seed entries
      return knex("category").insert([
        { name: "Filming Equipments" },
        { name: "Music Equipments" },
        { name: "Computer Equipments" },
      ]);
    });
};
