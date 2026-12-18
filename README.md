# Foods REST API & Dashboard (Node.js + Express + MongoDB)

A full-stack CRUD REST API for managing food menu items (e.g., Pizza, Veg Burger, Cold Coffee) built with **Node.js**, **Express.js**, and **MongoDB**, complete with a minimal frontend dashboard and Postman test collection.

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | /api/foods | Fetch all food items |
| GET | /api/foods/:id | Fetch a single item by ID |
| POST | /api/foods | Create a new food item |
| PUT | /api/foods/:id | Update an existing food item |
| DELETE | /api/foods/:id | Delete a food item |

## Local Setup
1. Run npm install
2. Copy .env.example to .env and verify your MongoDB URI
3. Run npm run dev
