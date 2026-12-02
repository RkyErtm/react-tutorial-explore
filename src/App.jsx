import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./components/RouterDomProject/pages/Home";
import About from "./components/RouterDomProject/pages/About";
import Products from "./components/RouterDomProject/pages/Products";
import Contact from "./components/RouterDomProject/pages/Contact";
import NotFound from "./components/RouterDomProject/pages/NotFound";
import Header from "./components/RouterDomProject/components/Header";
import EmployeeAbout from "./components/RouterDomProject/pages/EmployeeAbout";
import CompanyAbout from "./components/RouterDomProject/pages/CompanyAbout";
import ProductDetails from "./components/RouterDomProject/pages/ProductDetails";

function App() {

  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} >
          <Route path="employee" element={<EmployeeAbout />} />
          <Route path="company" element={<CompanyAbout /> } />
        </Route>
        <Route path="/products" element={<Products />} />
        <Route path="/product-details/:id" element={<ProductDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
