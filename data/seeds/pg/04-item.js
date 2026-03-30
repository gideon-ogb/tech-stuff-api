exports.seed = function (knex) {
  // Deletes ALL existing entries
  return knex("item")
    .del()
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
          image_url:
            "https://image.shutterstock.com/image-photo/camera-260nw-610909205.jpg",
        },
        {
          name: "Concert speakers",
          description: "Popular brand",
          daily_price: 500,
          availability: 1,
          user_id: 2,
          category_id: 2,
          image_url:
            "https://images-sc1.netdna-ssl.com/D/PA-Speaker-Pairs-HASSAPack12-detailed-image-1.jpg",
        },
      ]);
    });
};
