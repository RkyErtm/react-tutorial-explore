import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
createRoot(document.getElementById("root")).render(
    // React router dom v6 ile birlikte BrowserRouter ile App componentini sarmalayarak kullanıyoruz. Bu sayede App componenti içerisindeki Route'lar çalışacaktır.
    <BrowserRouter>
        <App />
    </BrowserRouter>


);
