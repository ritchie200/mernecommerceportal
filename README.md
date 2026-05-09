# MERN E-commerce Portal

This is a MERN stack e-commerce MVP built as a portfolio project. It has the pieces I would expect in a small real store: account auth, product browsing, cart, checkout, orders, and an admin area for managing products and order status.

## Why I Built It

I wanted a project that shows more than a basic CRUD demo. The goal was to connect normal customer flows with admin workflows, keep the API structure readable, and leave the repo in a state that another developer could run locally without guessing where things live.

## Features

- Customer registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Product listing, search, filters, and sorting
- Product detail pages
- Cart state stored on the client
- Checkout flow with pay-on-delivery style order placement
- User order history
- Admin dashboard summary
- Admin product create, update, and delete
- Admin order status updates
- Customer and admin role checks
- Central Express error handling
- API input validation with `express-validator`
- MongoDB models with Mongoose
- Product seed script

## Tech Stack

- MongoDB and Mongoose
- Express.js
- React with Vite
- Node.js
- React Router
- Axios
- Context API
- JWT
- bcrypt

## Folder Structure

```text
.
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── seed
│   │   ├── utils
│   │   └── validation
│   └── package.json
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── pages
│   │   ├── services
│   │   └── styles
│   └── package.json
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Run Locally

Use Node.js `20.19.0` or newer.

Install dependencies from the repo root:

```bash
npm install
```

Create a local `.env` file for the backend. Do not commit it.

```bash
cd backend
touch .env
```

Add your own local values:

```text
MONGO_URI=<your MongoDB connection string>
JWT_SECRET=<your JWT secret>
PORT=5000
CLIENT_URL=http://localhost:5173
```

Seed sample products:

```bash
npm run seed
```

Start the API and React app together from the repo root:

```bash
npm run dev
```

The React app runs at `http://localhost:5173` and the API defaults to `http://localhost:5000/api`.

## Environment Variables

The committed `.env.example` file only contains commented placeholders:

```text
# MONGO_URI=your_mongodb_connection_string_here
# JWT_SECRET=replace_with_your_secret
# PORT=5000
# CLIENT_URL=your_frontend_dev_url_here
# VITE_API_URL=your_backend_api_url_here
```

For the frontend, `VITE_API_URL` is optional during local development because the app defaults to `http://localhost:5000/api`.

## Screenshots

Screenshots can be added here after running the app locally.

- Product listing
- Product detail
- Cart and checkout
- Admin dashboard
- Admin product management

## What I Would Improve Next

- Add automated API tests with an isolated test database
- Add pagination for larger product catalogs
- Add order detail pages
- Add image upload support for admin products
- Add better inventory handling around cancelled orders
- Add audit history for admin status changes
- Improve accessibility testing with keyboard-only passes

## Known Limitations

- There is no real payment integration by design.
- Admin users are not created through the public registration form. For local testing, create a user and set `role` to `admin` directly in MongoDB.
- Product images use remote URLs.
- Stock is reduced when an order is placed, but cancelled orders do not automatically restore inventory yet.

## Manual Testing Notes

- Register a new customer account and confirm login persists after refresh.
- Seed products, search by product name, filter by category, and sort by price.
- Add multiple products to the cart and update quantities.
- Place an order from checkout and confirm it appears in order history.
- Change a user's role to `admin` in MongoDB, log back in, and open `/admin`.
- Create, edit, and delete a product from the admin products page.
- Place a customer order, then update its status from the admin orders page.

## Support

If you find this project useful, please consider starring the repository.  
It helps support the project and shows employers/other developers that the work is useful.

You are free to fork the project for learning purposes. Please keep the license and attribution intact.
