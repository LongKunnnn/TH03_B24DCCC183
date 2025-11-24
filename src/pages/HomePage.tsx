import React, { useState, useMemo } from 'react';
import { useProducts } from '../state/ProductContext';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import { Link } from 'react-router-dom';
import { Category } from '../types/Product';

const PRODUCTS_PER_PAGE = 6;
const categories: (Category | 'Tất cả')[] = ['Tất cả', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const HomePage: React.FC = () => {
  const { state } = useProducts();
  const [searchText, setSearchText] = useState('');
  const [filterCategory, setFilterCategory] = useState<Category | 'Tất cả'>('Tất cả');
  const [minPrice, setMinPrice] = useState<number | ''>(0);
  const [maxPrice, setMaxPrice] = useState<number | ''>(100000000); // Giá trị lớn mặc định
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    let result = state.products;

    // 1. Tìm kiếm theo tên
    if (searchText) {
      result = result.filter(p =>
        p.ten.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // 2. Lọc theo danh mục
    if (filterCategory !== 'Tất cả') {
      result = result.filter(p => p.danhMuc === filterCategory);
    }

    // 3. Lọc theo khoảng giá
    const min = minPrice === '' ? 0 : Number(minPrice);
    const max = maxPrice === '' ? Infinity : Number(maxPrice);
    result = result.filter(p => p.gia >= min && p.gia <= max);
    
    // Đặt lại trang về 1 khi lọc/tìm kiếm thay đổi
    setCurrentPage(1); 

    return result;
  }, [state.products, searchText, filterCategory, minPrice, maxPrice]);

  // Phân trang
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="home-page">
      <header className="page-header">
        <h2>Danh Sách Sản Phẩm ({state.products.length} tổng)</h2>
        <Link to="/add" className="btn-add">
          + Thêm Sản Phẩm Mới
        </Link>
      </header>
      
      {/* 💥 Thanh Tìm Kiếm & Lọc */}
      <div className="filter-bar">
        {/* Tìm kiếm */}
        <input
          type="text"
          placeholder="Tìm kiếm theo tên sản phẩm..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="search-input"
        />

        {/* Lọc theo danh mục */}
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value as Category | 'Tất cả')}
          className="filter-select"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        
        {/* Lọc theo khoảng giá */}
        <div className="price-filter">
          <input
            type="number"
            placeholder="Giá Min"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            min="0"
          />
          <input
            type="number"
            placeholder="Giá Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            min="0"
          />
        </div>
      </div>
      
      {/* 💥 Danh sách sản phẩm */}
      <div className="product-list">
        {currentProducts.length > 0 ? (
          currentProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="no-results">Không tìm thấy sản phẩm nào phù hợp.</p>
        )}
      </div>

      {/* 💥 Phân trang */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        totalItems={totalItems}
      />
    </div>
  );
};

export default HomePage;