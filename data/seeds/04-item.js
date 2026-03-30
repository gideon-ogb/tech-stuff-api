exports.seed = function (knex) {
  // Deletes ALL existing entries
  return knex("item")
    .truncate()
    .then(function () {
      // Inserts seed entries
      return knex("item").insert([
        {
          name: "140mm Camera Lens",
          description: "Nikon brand",
          daily_price: 70,
          availability: 1,
          user_id: 1,
          category_id: 1,
        },
        {
          name: "Concert speakers",
          description: "Popular brand",
          daily_price: 500,
          availability: 1,
          user_id: 2,
          category_id: 2,
        },
      ]);
    });
};
