# React Tutorial Explore

A React + Vite project where I practice core React topics, one small project at a time.

![Home page](home.png)

| Nested routes (About) | Product list (DummyJSON API) |
|---|---|
| ![Nested router](react-nested-router.png) | ![Product list](Dummy-Product.png) |

## Projects

| Project | What it shows | Folder |
|---|---|---|
| **Product List** | Fetching from the DummyJSON API, debounced search, favorites filter | [`DummyProductProject`](src/components/DummyProductProject/) |
| **Redux Counter & Users** | Redux Toolkit slices, `useSelector`, `useDispatch`, `createAsyncThunk` | [`src/redux`](src/redux/) |
| **Router Pages** | Header menu, 404 page, nested routes under About, product detail pages with `useParams` / `useNavigate` | [`RouterDomProject`](src/components/RouterDomProject/) |
| Currency converter, Todo list | Earlier practice projects | [`src/components`](src/components/) |

## Key Concepts

**Redux Toolkit**
- `createSlice` defines state, reducers and actions in one place.
- `configureStore` takes each slice's `reducer`, not the slice object.
- `createAsyncThunk` handles API calls; `extraReducers` catches its `pending` / `fulfilled` / `rejected` states.

**React Router**
- `BrowserRouter` wraps the app, `Routes` + `Route` map URLs to components, `path="*"` catches unknown URLs.
- `NavLink` highlights the active page without reloading.
- Nested routes: child `Route`s go inside a parent `Route`, and the parent renders them with `<Outlet />`.

```jsx
<Route path="/about" element={<About />}>
  <Route path="employee" element={<EmployeeAbout />} />  {/* /about/employee */}
  <Route path="company" element={<CompanyAbout />} />    {/* /about/company */}
</Route>
```

- Dynamic routes: `:id` in the path is read with `useParams()`. `useNavigate()` changes the page from code, such as a button click or `navigate(-1)` to go back.

```jsx
<Route path="/product-details/:id" element={<ProductDetails />} />

const { id } = useParams()                         // "/product-details/2" → id = "2" (string)
navigate(`/product-details/${product.id}`)         // from the product card
```

## Tech Stack

React 19, Vite, Redux Toolkit, React Router 7, Axios, React Icons, plain CSS.

## Getting Started

```bash
git clone https://github.com/RkyErtm/react-tutorial-explore.git
cd react-tutorial-explore
npm install
echo "VITE_DUMMY_URL=https://dummyjson.com" > .env
npm run dev
```

`App.jsx` currently renders the Router pages. To see another project, render its main component in `App.jsx`.
