# FakeStore



A React-based e-commerce storefront built as a frontend technical assessment. It pulls data from the [Fake Store API](https://fakestoreapi.com) and covers product browsing, filtering, cart management, and user authentication.

<img width="1462" height="753" alt="Screenshot 2026-03-18 at 6 52 51 AM" src="https://github.com/user-attachments/assets/784d9387-9b7f-49b4-a8a7-74a60743ec62" />

**Live demo →** [https://frontend-technical-assessment-zeta.vercel.app/](https://frontend-technical-assessment-zeta.vercel.app/)
---

## Features

- **Product listing** with sorting (price asc/desc, category), category filtering, and pagination (10 items per page)
- **Product details** page with full info, star ratings, and back navigation
- **Create product** form with validation — POSTs to the Fake Store API
- **Shopping cart** with quantity controls, item removal, and order summary
- **Authentication** via `/auth/login` — protected routes for cart and product creation, user info persisted in localStorage
- Responsive layout with a mobile hamburger menu
- Loading, error, and empty states throughout

## Tech Stack

| Tool                       | Purpose             |
| -------------------------- | ------------------- |
| React 19 + TypeScript      | UI framework        |
| React Router v7            | Client-side routing |
| React Context + useReducer | State management    |
| styled-components          | Styling             |
| Axios                      | HTTP client         |

## Getting Started

```bash
# install dependencies
npm install

# start the dev server (opens on http://localhost:3000)
npm start
```

### Other scripts

| Command         | What it does                           |
| --------------- | -------------------------------------- |
| `npm run build` | Creates a production build in `build/` |
| `npm test`      | Runs the test suite in watch mode      |

## Project Structure

```
src/
├── components/
│   ├── auth/          # ProtectedRoute
│   ├── layout/        # Header, Layout
│   ├── product/       # ProductCard, ProductFilters
│   └── ui/            # LoadingSpinner, ErrorMessage, EmptyState, Pagination
├── context/           # AuthContext, CartContext, ProductContext
├── pages/             # ProductListPage, ProductDetailsPage, CreateProductPage, LoginPage, CartPage
├── services/          # Axios API client
├── styles/            # Theme tokens, global styles
└── types/             # TypeScript interfaces (Product, Auth)
```

## Auth

The Fake Store API provides a handful of test users. You can log in with:

| Username   | Password |
| ---------- | -------- |
| `mor_2314` | `83r5^_` |

After logging in, the token and user info are saved to localStorage so you stay signed in across refreshes.

