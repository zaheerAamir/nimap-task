import { Routes, Route, Link } from "react-router-dom";
import Categories from "./pages/Categories";
import EditCategory from "./pages/EditCategory";
import Products from "./pages/Products";

function App() {
  return (
    <div>
      <Link to="/categories" className="btn">
        View Categories
      </Link>
      <Link to="/products" className="btn">
        View Products
      </Link>

      <Routes>
        <Route path="/categories" element={<Categories />} />
        <Route path="/edit-category" element={<EditCategory />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </div>
  );
}

export default App;
