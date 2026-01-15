# Supplier Management System

A full-stack supplier management system built with vanilla HTML/CSS/JS frontend, Node.js backend, and MongoDB database.

## Features

- **User Authentication**: JWT-based login and registration
- **Supplier Management**: Full CRUD operations for suppliers
- **Contact Management**: Manage contacts linked to suppliers
- **Product Catalog**: Manage products linked to suppliers
- **Dashboard**: Overview of suppliers, contacts, and products

## Tech Stack

### Frontend
- Vanilla HTML, CSS, and JavaScript
- Fetch API for HTTP requests
- LocalStorage for token management

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

## Project Structure

```
supplier-management/
├── frontend/          # Frontend application
│   ├── index.html     # Login/Register page
│   ├── dashboard.html # Main dashboard
│   ├── pages/         # Application pages
│   └── assets/        # CSS, JS, and images
├── backend/           # Backend API
│   ├── config/        # Configuration files
│   ├── models/        # Database models
│   ├── routes/        # API routes
│   ├── controllers/   # Route controllers
│   ├── middleware/    # Express middleware
│   └── utils/         # Utility functions
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or connection string)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/supplier-management
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRE=7d
```

4. Start the server:
```bash
node server.js
```

The backend API will be running on `http://localhost:3000`

### Frontend Setup

1. The frontend is static HTML/CSS/JS, so you can serve it using any static file server.

2. For development, you can use a simple HTTP server. If you have Python installed:
```bash
cd frontend
python -m http.server 8080
```

Or using Node.js http-server:
```bash
npm install -g http-server
cd frontend
http-server -p 8080
```

3. Open your browser and navigate to `http://localhost:8080`

**Note**: Make sure to update the `API_BASE_URL` in `frontend/assets/js/config.js` if your backend is running on a different port.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify token

### Suppliers
- `GET /api/suppliers` - Get all suppliers
- `GET /api/suppliers/:id` - Get single supplier
- `POST /api/suppliers` - Create supplier
- `PUT /api/suppliers/:id` - Update supplier
- `DELETE /api/suppliers/:id` - Delete supplier

### Contacts
- `GET /api/suppliers/:supplierId/contacts` - Get contacts for a supplier
- `GET /api/contacts/:id` - Get single contact
- `POST /api/suppliers/:supplierId/contacts` - Create contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

### Products
- `GET /api/suppliers/:supplierId/products` - Get products for a supplier
- `GET /api/products/:id` - Get single product
- `POST /api/suppliers/:supplierId/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## Usage

1. Start MongoDB
2. Start the backend server
3. Serve the frontend files
4. Open the application in your browser
5. Register a new account or login
6. Start managing your suppliers, contacts, and products!

## Security Notes

- Change the `JWT_SECRET` in production
- Use environment variables for sensitive configuration
- Implement HTTPS in production
- Consider adding rate limiting for API endpoints
- Add input sanitization for production use

## License

ISC

