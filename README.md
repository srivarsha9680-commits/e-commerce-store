# E-Commerce Website

A full-stack e-commerce platform built with React (frontend) and Node.js/Express (backend).

## Project Structure

```
e-commerce website/
├── frontend/                 # React + Vite application
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components (Home, Cart, Checkout)
│   │   ├── context/         # React context for state management
│   │   ├── api/             # API client functions
│   │   ├── App.jsx          # Main app component
│   │   └── main.jsx         # Entry point
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
└── backend/                  # Node.js + Express API
    ├── routes/              # API routes
    ├── controllers/         # Route handlers
    ├── models/              # Data models
    ├── server.js            # Express server
    ├── package.json
    └── .env
```

## Features

- **Product Catalog**: Browse and view product listings with images and descriptions
- **Shopping Cart**: Add/remove items, update quantities with persistent storage
- **Checkout**: Secure checkout form with customer and payment information
- **Order Processing**: Backend order management and validation
- **Responsive Design**: Mobile-friendly interface
- **State Management**: React Context API for cart management
- **RESTful API**: Express backend with modular route structure

## Tech Stack

### Frontend
- React 18.2
- Vite (build tool)
- React Router (navigation)
- Axios (HTTP client)
- CSS3

### Backend
- Node.js
- Express.js
- UUID (unique identifiers)
- CORS (cross-origin support)

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

For development with hot reload:
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

## API Endpoints

### Products
- `GET /products` - Get all products
- `GET /products/:id` - Get a specific product

### Orders
- `POST /orders` - Create a new order
- `GET /orders/:id` - Get order status

## Features in Detail

### Product Card Component
- Displays product image, name, description, and price
- Add to cart functionality with automatic quantity management

### Shopping Cart
- Persistent storage using localStorage
- Quantity adjustment
- Item removal
- Real-time total calculation

### Checkout Page
- Customer information form
- Payment information collection
- Order summary with tax calculation
- Payment processing simulation

## Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- User authentication and profiles
- Wishlist functionality
- Product reviews and ratings
- Payment gateway integration (Stripe, PayPal)
- Order tracking
- Admin dashboard
- Search and filtering
- Product categories

## Development Guidelines

- Use React hooks for state management
- Implement RESTful API patterns in Express
- Follow component-based architecture
- Maintain separation between frontend and backend
- Keep components modular and reusable

## License

MIT License
