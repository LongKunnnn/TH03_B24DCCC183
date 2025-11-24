import React from 'react';
import { Product } from '../types/Product';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="product-card">
      <h4 className="card-title">
        <Link to={`/products/${product.id}`}>{product.ten}</Link>
      </h4>
      <p>
        **Danh mục:** {product.danhMuc}
      </p>
      <p>
        **Giá:** {product.gia.toLocaleString('vi-VN')} VNĐ
      </p>
      <p>
        **SL:** {product.soLuong}
      </p>
      <div className="card-actions">
        <Link to={`/products/${product.id}`} className="btn-detail">Xem Chi Tiết</Link>
        <Link to={`/edit/${product.id}`} className="btn-edit">Sửa</Link>
      </div>
    </div>
  );
};

export default ProductCard;