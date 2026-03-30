exports.up = function (knex) {
  return knex.schema
    .table("user", (table) => {
      table.dropForeign("user_type_id");
      table.dropColumn("user_type_id");
    })
    .table("item", (table) => {
      table.string("image_url");
    })
    .dropTableIfExists("user_type");
};

exports.down = function (knex) {
  return knex.schema
    .createTable("user_type", (table) => {
      table.increments();
      table.string("name", 255).unique().notNullable();
    })
    .table("item", (table) => {
      table.dropColumn("image_url");
    })
    .table("user", (table) => {
      table.integer("user_type_id").unsigned();
      table
        .foreign("user_type_id")
        .references("id")
        .inTable("user_type")
        .onUpdate("CASCADE")
        .onDelete("SET NULL");
    });
};
