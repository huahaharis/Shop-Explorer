# 🛒 Shop Explorer

A small ecommerce browser built using the **Platzi Fake Store API**, featuring:

- Product listing
- Product detail view
- Shopping cart with optimistic updates
- Cart persistence using localStorage
- Full test coverage using **Vitest + React Testing Library**

---

## 🚀 Tech Stack

| Category | Tech |
|----------|------|
| Frontend Framework | React 19 + TypeScript |
| Bundler | Vite |
| State/Data fetching | TanStack Query (React Query) |
| Routing | React Router v6 |
| UI Library | Ant Design |
| Testing | Vitest + React Testing Library + JSDOM |

---

## 📦 Features

### ✅ Product List
- Fetch products from API
- Search by product title
- Filter by category
- Pagination

### ✅ Product Detail Page
- Display title, category, description, images, price
- Supports optimistic **Add to Cart**
- Rollback on failure

### ✅ Cart
- Add / remove items
- Increment / decrement quantity
- Calculates subtotal and total automatically
- Persists using `localStorage`

### ✅ Full Test Coverage
| Area | What is tested |
|------|----------------|
| Cart | optimistic update, rollback, increment/decrement, remove, persist |
| Product List | empty state |
| Product Detail Page | loading and error states |

---

## 🛠️ Getting Started

### 1️⃣ Clone project

```
git clone https://github.com/<your-username>/shop-explorer.git
cd shop-explorer
```

### 2️⃣ Install dependencies

```
pnpm install
# OR: npm install / yarn install
```

### 3️⃣ Create `.env`

```
VITE_API_URL=https://api.escuelajs.co/api/v1
```

### 4️⃣ Start development server

```
pnpm dev
```

Access app at:

👉 http://localhost:5173

---

## 🧪 Testing

Run all tests:

```
pnpm test
```

Watch mode:

```
pnpm test --watch
```

Test with UI dashboard:

```
pnpm test --ui
```

Generate coverage:

```
pnpm test --coverage
```

Coverage report:

```
/coverage/index.html
```

---

## 📂 Project Structure

```
src/
 ├── api/             → API client functions (fetchProducts, fetchProduct)
 ├── cart/            → Cart Provider (context + localStorage persistence)
 ├── components/      → UI components (ProductCard, SearchBar, etc.)
 ├── pages/           → Route pages (ProductsPage, ProductDetailPage, CartPage)
 ├── tests/           → Test setup and reusable utilities
 ├── lib/             → QueryClient setup
 └── main.tsx         → App entry point (providers mounted here)
```

---

## 🧠 Key Decisions

- **TanStack Query** keeps UI in sync with server and handles optimistic mutations.
- **Cart state** is stored in Context + `localStorage` for persistence.
- **Vite** for blazing fast dev experience with TypeScript.

---

## 🌐 API Used

Platzi Fake Store API  
https://api.escuelajs.co/api/v1/

---

## 👤 Author

**Muhammad Harris**  
Frontend Engineer — React / TypeScript / Testing

If you like this project, support it by giving a ⭐ in the repo!  
👉 `github.com/<your-username>/shop-explorer`
