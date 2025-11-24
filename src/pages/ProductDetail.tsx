import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProducts } from '../state/ProductContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, deleteProduct } = useProducts();

  const productId = Number(id);
  const product = state.products.find(p => p.id === productId);

  if (!product) {
    return <p>Sản phẩm không tồn tại. <button onClick={() => navigate('/')}>Quay về Trang chủ</button></p>;
  }

  const handleDelete = () => {
    deleteProduct(product.id);
    navigate('/');
  };

  return (
    <div className="product-detail">
      <h2>{product.ten}</h2>
      <p>**Mã sản phẩm (ID):** {product.id}</p>
      <p>**Danh mục:** {product.danhMuc}</p>
      <p>**Giá:** {product.gia.toLocaleString('vi-VN')} VNĐ</p>
      <p>**Số lượng trong kho:** {product.soLuong}</p>
      <p>**Mô tả:** {product.moTa}</p>

      <div className="detail-actions">
        <Link to={`/edit/${product.id}`} className="btn-edit">Chỉnh Sửa</Link>
        <button onClick={handleDelete} className="btn-delete">Xóa Sản Phẩm</button>
        <button onClick={() => navigate('/')} className="btn-secondary">Quay về DS</button>
      </div>
    </div>
  );
};

export default ProductDetail;