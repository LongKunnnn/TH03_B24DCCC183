import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductDetail from './pages/ProductDetail';
import AddProductPage from './pages/AddProductPage';
import EditProductPage from './pages/EditProductPage';
import './App.css'; // Thêm file CSS để format

const Header: React.FC = () => (
  <header className="main-header">
    <nav className="nav-bar">
      <Link to="/" className="nav-title">
        Product Manager (React/TS/Context)
      </Link>
      <div className="nav-links">
        <Link to="/" className="nav-link">Trang Chủ</Link>
        <Link to="/add" className="nav-link">Thêm SP</Link>
      </div>
    </nav>
  </header>
);

const App: React.FC = () => {
  return (
    <Router>
      <Header />
      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/add" element={<AddProductPage />} />
          <Route path="/edit/:id" element={<EditProductPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;