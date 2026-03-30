exports.seed = function (knex) {
  // Deletes ALL existing entries
  return knex("rental_request")
    .truncate()
    .then(function () {
      // Inserts seed entries
      return knex("rental_request").insert([
        {
          user_id: 3,
          item_id: 1,
          rental_term: 6,
          start_date: new Date().toLocaleDateString(),
          approved: 0,
        },
        {
          user_id: 3,
          item_id: 2,
          rental_term: 3,
          start_date: new Date().toLocaleDateString(),
          approved: 0,
        },
      ]);
    });
};
