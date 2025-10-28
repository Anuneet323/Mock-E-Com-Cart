# Vibe Commerce - E-commerce Shopping Cart

Full-stack e-commerce application built with React, Node.js/Express, and MongoDB for Vibe Commerce technical screening.

## Features

- Product grid displaying 10 tech products with images
- Add to cart functionality with real-time updates
- Shopping cart with quantity management
- Remove items from cart
- Checkout flow with customer information
- Mock receipt generation with order details and timestamp
- Persistent cart storage in MongoDB
- Responsive design with TailwindCSS

## Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite for build tooling
- TailwindCSS for styling
- Axios for API calls
- Context API for state management
- Lucide React for icons

**Backend:**
- Node.js with Express
- MongoDB with Mongoose ODM
- CORS enabled
- RESTful API design

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js              # MongoDB connection
│   │   ├── models/
│   │   │   ├── Product.js         # Product model
│   │   │   └── CartItem.js        # Cart item model
│   │   ├── routes/
│   │   │   ├── products.js        # Product routes
│   │   │   ├── cart.js            # Cart routes
│   │   │   └── checkout.js        # Checkout routes
│   │   ├── server.js              # Express server
│   │   └── seed.js                # Database seed script
│   ├── package.json
│   └── .env                       # Environment variables
│
├── src/
│   ├── components/
│   │   ├── Navbar.tsx             # Navigation bar
│   │   ├── ProductCard.tsx        # Product card component
│   │   ├── ProductsPage.tsx       # Products grid page
│   │   ├── CartPage.tsx           # Shopping cart page
│   │   └── CheckoutModal.tsx      # Checkout modal with receipt
│   ├── contexts/
│   │   └── CartContext.tsx        # Cart state management
│   ├── services/
│   │   └── api.ts                 # API client
│   ├── App.tsx                    # Main app component
│   └── main.tsx                   # App entry point
│
└── package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account (free tier works)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure MongoDB:
   - Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a new cluster
   - Click "Connect" and get your connection string
   - Update `backend/.env` with your MongoDB connection string:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/vibecommerce?retryWrites=true&w=majority
   PORT=5000
   ```

4. Seed the database with mock products:
   ```bash
   npm run seed
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

   Server will run on http://localhost:5000

### Frontend Setup

1. From the project root, install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

   App will run on http://localhost:5173

## API Endpoints

### Products
- `GET /api/products` - Get all products

### Cart
- `GET /api/cart` - Get cart items with total
- `POST /api/cart` - Add item to cart
  ```json
  { "productId": "string", "quantity": number }
  ```
- `PATCH /api/cart/:id` - Update item quantity
  ```json
  { "quantity": number }
  ```
- `DELETE /api/cart/:id` - Remove item from cart

### Checkout
- `POST /api/checkout` - Process checkout and get receipt
  ```json
  { "name": "string", "email": "string" }
  ```

## Usage

1. **Browse Products**: View the product grid on the home page
2. **Add to Cart**: Click "Add" button on any product
3. **View Cart**: Click the "Cart" button in the navbar to see your items
4. **Update Quantity**: Use +/- buttons to adjust quantities
5. **Remove Items**: Click the trash icon to remove items
6. **Checkout**: Click "Proceed to Checkout" and fill in your details
7. **Receipt**: View your order confirmation with all details

## Development Notes

- Cart state is persisted in MongoDB
- Frontend communicates with backend via REST API
- Error handling implemented for API failures
- Loading states for better UX
- Responsive design for mobile and desktop

## Building for Production

Frontend:
```bash
npm run build
```

Backend is production-ready and can be deployed to services like:
- Heroku
- Railway
- Render
- DigitalOcean

## Future Enhancements

- User authentication
- Order history
- Product search and filtering
- Payment gateway integration
- Product reviews and ratings
- Wishlist functionality
