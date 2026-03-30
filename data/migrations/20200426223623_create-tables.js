exports.up = function (knex) {
  return knex.schema
    .createTable("category", (table) => {
      table.increments();
      table.string("name", 255).unique().notNullable();
    })
    .createTable("user_type", (table) => {
      table.increments();
      table.string("name", 255).unique().notNullable();
    })
    .createTable("user", (table) => {
      table.increments();
      table.string("username", 255).unique().notNullable();
      table.text("password").notNullable();
      table.string("full_name");
      table.string("phone_number");
      table.string("email");
      table.string("street_address");
      table.string("apt_unit");
      table.string("city");
      table.string("state");
      table.integer("zip", 5);
      table.integer("user_type_id").unsigned().notNullable();
      table
        .foreign("user_type_id")
        .references("id")
        .inTable("user_type")
        .onUpdate("CASCADE")
        .onDelete("SET NULL");
    })
    .createTable("item", (table) => {
      table.increments();
      table.string("name", 255).notNullable().index();
      table.text("description");
      table.integer("daily_price").notNullable();
      table.boolean("availability").defaultTo(false);
      table.integer("user_id").unsigned().notNullable();
      table.integer("category_id").unsigned().notNullable();
      table
        .foreign("user_id")
        .references("id")
        .inTable("user")
        .onUpdate("CASCADE")
        .onDelete("CASCADE");
      table
        .foreign("category_id")
        .references("id")
        .inTable("category")
        .onUpdate("CASCADE")
        .onDelete("NO ACTION");
    })
    .createTable("rental_request", (table) => {
      table.increments();
      table.string("message");
      table.datetime("created_at").defaultTo(knex.fn.now());
      table.integer("rental_term").notNullable();
      table.datetime("start_date").notNullable();
      table.boolean("approved").defaultTo(false);
      table.integer("user_id").unsigned().notNullable();
      table.integer("item_id").unsigned().notNullable();
      table
        .foreign("user_id")
        .references("id")
        .inTable("user")
        .onUpdate("CASCADE")
        .onDelete("CASCADE");
      table
        .foreign("item_id")
        .references("id")
        .inTable("item")
        .onUpdate("CASCADE")
        .onDelete("CASCADE");
    });
};

exports.down = function (knex) {
  return knex.schema
    .dropTableIfExists("rental_request")
    .dropTableIfExists("item")
    .dropTableIfExists("user")
    .dropTableIfExists("user_type")
    .dropTableIfExists("category");
};
