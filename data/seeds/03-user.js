exports.seed = function (knex) {
  // Deletes ALL existing entries
  return knex("user")
    .truncate()
    .then(function () {
      // Inserts seed entries
      return knex("user").insert([
        {
          username: "johndoe",
          password: "123",
          full_name: "John Doe",
          phone_number: "555-666-4433",
          email: "johndoe@gmail.com",
          street_address: "2332 Beverly Glen Blvd.",
          apt_unit: "5",
          city: "Los Angeles",
          state: "CA",
          zip: 90064,
          user_type_id: 2,
        },
        {
          username: "janedoe",
          password: "123",
          full_name: "Jane Doe",
          phone_number: "444-555-8877",
          email: "janedoe@gmail.com",
          street_address: "1174 Santee St.",
          apt_unit: "6",
          city: "Los Angeles",
          state: "CA",
          zip: 90004,
          user_type_id: 2,
        },
        {
          username: "jake",
          password: "123",
          full_name: "Jake Paul",
          phone_number: "666-555-4433",
          email: "jake@gmail.com",
          street_address: "8 Fairlawn Ct.",
          apt_unit: "",
          city: "San Francisco",
          state: "CA",
          zip: 94200,
          user_type_id: 1,
        },
      ]);
    });
};
