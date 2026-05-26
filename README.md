# Zara Clone Shopping Mall

A responsive e-commerce shopping mall built with React, inspired by Zara's website.

## Live Demo

https://splendorous-conkies-59af4b.netlify.app/

## Features

- **Product Listing**: Browse all products with search functionality
- **Product Detail Page**: View product details with size selection and add to cart
- **Search**: Filter products by keyword in real-time
- **Login / Authentication**: Form-based login with private route protection
- **Private Route**: Redirect unauthenticated users to login page
- **Responsive Design**: Mobile, tablet, and desktop support

## Tech Stack

- **React 18**: UI library
- **React Router**: Client-side routing and navigation
- **Bootstrap 5**: Responsive styling and components
- **JSON Server (my-json-server)**: Mock REST API for product data
- **Vite**: Build tool and development server

## Project Structure

```
src/
├── component/
│   ├── Navbar.jsx              # Top navigation bar with search
│   └── ProductCard.jsx         # Reusable product card component
├── Page/
│   ├── Login.jsx               # Login page with form
│   ├── ProductAll.jsx          # Product listing with search
│   └── ProductDetail.jsx       # Product detail with size & cart
├── route/
│   └── PrivateRoute.jsx        # Auth-based route protection
└── App.jsx
```

## Key Implementation Highlights

### Private Route
- Unauthenticated users are redirected to the login page
- Authentication state managed via React props

### Product Search
- Real-time search using URL query parameters (`useSearchParams`)
- API filtering with `?q=` query string

### Product Detail
- Dynamic routing with `useParams` to fetch individual product data
- Size dropdown and add to cart button