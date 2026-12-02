import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./components/RouterDomProject/Home";
import About from "./components/RouterDomProject/About";
import Products from "./components/RouterDomProject/Products";
import Contact from "./components/RouterDomProject/Contact";
import NotFound from "./components/RouterDomProject/NotFound";
import Header from "./components/RouterDomProject/Header";
import EmployeeAbout from "./components/RouterDomProject/EmployeeAbout";
import CompanyAbout from "./components/RouterDomProject/CompanyAbout";

function App() {

  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} >
          <Route path="employee" element={<EmployeeAbout />} />
          <Route path="company" element={<CompanyAbout />} />
        </Route>
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
