# Tech Stuff API Endpoints

## User Actions

| Method | Endpoint                                  | Returns                                                         | Parameters                                                                                                     |
| ------ | ----------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| POST   | `/api/protected/my-rentals`               | `201` object containing newly created rental request            | Authorization token in the header, rental data object: `{ "message", "rental_term", "start_date", "item_id" }` |
| GET    | `/api/protected/my-items`                 | `200` array of items that is posted by logged in user           | Authorization token in the header                                                                              |
| GET    | `/api/protected/my-rentals`               | `200` array of items that is rented/requested by logged in user | Authorization token in the header                                                                              |
| GET    | `/api/protected/rental-requests/:item_id` | `200` array of rental requests for the specified `item_id`      | Authorization token in the header                                                                              |

## Items

| Method | Endpoint         | Returns                                         | Parameters                                                                                                                                           |
| ------ | ---------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET    | `/api/items`     | `200` with array of items with user information | -                                                                                                                                                    |
| GET    | `/api/items/:id` | `200` with object of specified item             | -                                                                                                                                                    |
| POST   | `/api/items`     | `201` with the created item object              | Authorization token in the header, `name`, `daily_price`, `availability`, `user_id`, `category_id` (required), `image_url`, `description` (optional) |
| PATCH  | `/api/items/:id` | `200` with the updated item object              | Authorization token in the header, same fields as POST request, all optional                                                                         |
| DELETE | `/api/items/:id` | `204` with no content                           | Authorization token in the header                                                                                                                    |

## Authentication

| Method | Endpoint        | Returns                                  | Parameters                                                                                                                               |
| ------ | --------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| POST   | `/api/register` | `201` with the registered user object    | `username`, `password` (required), `full_name`, `phone_number`, `email`, `stress_address`, `apt_unit`, `city`, `state`, `zip` (optional) |
| POST   | `/api/login`    | `200` with a welcome message and a token | `username` and `password` (required)                                                                                                     |

## Category

| Method | Endpoint              | Returns                                   | Parameters                                           |
| ------ | --------------------- | ----------------------------------------- | ---------------------------------------------------- |
| GET    | `/api/categories`     | `200` with array of categories            | -                                                    |
| GET    | `/api/categories/:id` | `200` with object of specified category   | -                                                    |
| POST   | `/api/categories`     | `201` with object of newly added category | Authorization token in the header, `name` (required) |
| PATCH  | `/api/categories/:id` | `200` with object of updated category     | Authorization token in the header, `name` (required) |
| DELETE | `/api/categories/:id` | `204` with no content                     | Authorization token in the header                    |
