# ruukie.store

A small e-commerce app built with React + Vite to practice the fundamentals: Redux Toolkit, React Router and MUI.

Products come from the [FakeStore API](https://fakestoreapi.com). The design follows the [Roobinium Wear](https://dribbble.com/shots/27858549-Roobinium-Wear-Fashion-Ecommerce-Website-Product-Experience) concept on Dribbble.

| Light theme | Dark theme |
|---|---|
| ![Home page, light theme](home.png) | ![Home page, dark theme](home-dark.png) |

| Product detail | Basket drawer |
|---|---|
| ![Product detail](detail-page.png) | ![Basket drawer](drawer.png) |

## Features

- Product list with live search by title or category
- Product detail page with a quantity selector
- Basket in a side drawer: change quantity, remove items, see the subtotal
- Basket saved in `localStorage`, so it survives a page refresh
- Global loading backdrop and alert messages
- Light and dark theme

## What I Practiced

| Topic | Where | How it is used |
|---|---|---|
| **Redux Toolkit** | [`src/redux`](src/redux/) | Three slices: `product`, `basket`, `app`. `createAsyncThunk` fetches products and `extraReducers` handles `pending` / `fulfilled` / `rejected`. |
| **React Router** | [`RouterConfig.jsx`](src/config/RouterConfig.jsx) | `Routes` + `Route` for the home page and `/product-detail/:id`. |
| **useParams / useNavigate** | [`ProductDetail.jsx`](src/components/ProductDetail.jsx), [`Product.jsx`](src/components/Product.jsx) | Read the product `id` from the URL. Go to the detail page from a card, and go back with `navigate(-1)`. |
| **MUI Backdrop** | [`Loading.jsx`](src/components/Loading.jsx) | Covers the page while products load, opened by `loading` in the store. |
| **MUI Drawer** | [`BasketDrawer.jsx`](src/components/BasketDrawer.jsx) | Basket panel that opens from the header icon. |
| **MUI Snackbar + Alert** | [`Alert.jsx`](src/components/Alert.jsx) | One global alert, shown from any page with `dispatch(showAlert(...))`. |
| **MUI Badge, Container** | [`Header.jsx`](src/components/Header.jsx), [`PageContainer.jsx`](src/container/PageContainer.jsx) | Basket item count and page width. |

Nested routes with `<Outlet />` were practiced in an earlier version of this repo. See commit [`b382de1`](https://github.com/RkyErtm/react-tutorial-explore/tree/b382de1).

## Key Patterns

**Global UI from Redux.** `Loading` and `Alert` are rendered once in `App.jsx` and read their state from the store, so any component can trigger them.

```jsx
dispatch(showAlert({ message: 'Added to basket' }));
dispatch(showAlert({ message: 'Removed from basket', severity: 'error' }));
```

**Derived state for search.** The filtered list is calculated on each render, not stored in a separate state.

```jsx
const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
);
```

**Dynamic route.** The URL `id` is a string, so it is converted before comparing.

```jsx
<Route path="/product-detail/:id" element={<ProductDetail />} />

const { id } = useParams();
if (selectedProduct.id !== parseInt(id)) return null;
```

## Project Structure

```
src/
├── components/   Header, ProductList, Product, ProductDetail, BasketDrawer, Loading, Alert
├── config/       RouterConfig
├── container/    PageContainer
├── css/          One CSS file per component
├── pages/        Home
├── redux/        store + productSlice, basketSlice, appSlice
└── index.css     Global colors, fonts and the dark theme
```

## Tech Stack

React 19, Vite, Redux Toolkit, React Router 7, MUI, Axios, React Icons, plain CSS with CSS variables.

## Getting Started

```bash
git clone https://github.com/RkyErtm/react-tutorial-explore.git
cd react-tutorial-explore
npm install
npm run dev
```

The earlier practice projects (currency converter, todo list, DummyJSON product list, router pages) are in the git history. See commit [`1046ea2`](https://github.com/RkyErtm/react-tutorial-explore/tree/1046ea2).
