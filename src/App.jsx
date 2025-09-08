import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Products from "./pages/Products";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Redirect root "/" to /products */}
          <Route path="/" element={<Navigate to="/products" />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </Layout>
    </Router>
  );
}
