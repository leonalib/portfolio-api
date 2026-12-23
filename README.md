# Assignment 2: Personal Portfolio Management System

Name: Yerkinbek Aisha

Group: SE-2513

## Objective

The goal is to make a backend app with Node.js and Express.js. The app saves and manages portfolio profiles. It uses the MVC structure.

## How to run

```
npm install
npm start
```

The server works on http://localhost:3000

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profiles | Get all profiles |
| GET | /api/profiles/:id | Get one profile |
| POST | /api/profiles | Create a profile |
| PUT | /api/profiles/:id | Update a profile |
| DELETE | /api/profiles/:id | Delete a profile |

Example body for POST and PUT:

```json
{
  "name": "Bob White",
  "email": "bob@example.com",
  "title": "Backend Developer",
  "bio": "I work with Node.js."
}
```

## Steps

### 1. Create a Node.js project

I created the project with `npm init -y` and installed Express with `npm install express`.

![Project](screenshots/01-project.png)

### 2. Create an Express server

The server is in `app.js`. It uses port 3000 and `express.json()` to read JSON.

![Server](screenshots/02-server.png)

### 3. MVC architecture

- `models/profileModel.js` keeps the profiles in an array and changes them.
- `controllers/profileController.js` gets the request and sends the response.
- `routes/profileRoutes.js` connects endpoints with controller functions.

The data is in memory, so it resets when the server restarts.

![MVC](screenshots/03-mvc.png)

### 4. Modular routing

All profile routes are in `routes/profileRoutes.js`. I used `express.Router()`.

![Routes](screenshots/04-routes.png)

### 5. Profile management

Each profile has id, name, email, title and bio. The id is created by the app.

GET all profiles (200)

![GET all](screenshots/05-get-all.png)

GET one profile (200)

![GET one](screenshots/06-get-one.png)

POST a new profile (201)

![POST](screenshots/07-post.png)

PUT a profile (200)

![PUT](screenshots/08-put.png)

DELETE a profile (200)

![DELETE](screenshots/09-delete.png)

### 6. Middleware and error handling

`middleware/validateProfile.js` checks the fields before POST and PUT. The error handler is in `app.js`. All errors are in JSON.

- 400: wrong data
- 404: profile or route not found
- 500: server error

POST with missing fields (400)

![400 fields](screenshots/10-missing-fields.png)

POST with broken JSON (400)

![400 JSON](screenshots/11-broken-json.png)

Profile not found (404)

![404 profile](screenshots/12-profile-not-found.png)

Unknown route (404)

![404 route](screenshots/13-route-not-found.png)

### 7. Testing in Postman

I tested all endpoints with valid and invalid requests. The screenshots are in steps 5 and 6.

## Summary

First I made the server, then the model, controller and routes. After that I added validation and error handling. In the end I tested everything in Postman. In this work I learned how to split an Express app into parts and how middleware works.
