import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import './index.css';
import MainLayout from "./layouts/MainLayout";
import ProductDetail from "./components/ProductDetail";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="*" element={<h1 className="m-5 place-self-center text-center"><b>404</b><br></br><br></br>Seite nicht gefunden</h1>} />
      </Route>
    </Routes>
  );
}

export default App;
