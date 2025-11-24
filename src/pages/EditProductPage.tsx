import React from 'react';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../state/ProductContext';
import { useParams, useNavigate } from 'react-router-dom';
import { Product } from '../types/Product';

const EditProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, updateProduct } = useProducts();

  const productId = Number(id);
  const productToEdit = state.products.find(p => p.id === productId);

  if (!productToEdit) {
    return <p>Sản phẩm không tồn tại. <button onClick={() => navigate('/')}>Quay về Trang chủ</button></p>;
  }

  const handleUpdateProduct = (productData: Omit<Product, 'id'> | Product) => {
    // ProductForm trả về Product khi chỉnh sửa (vì nó có initialData)
    updateProduct(productData as Product); 
  };

  return (
    <div className="page-content">
      <ProductForm initialData={productToEdit} onSubmit={handleUpdateProduct} />
    </div>
  );
};

export default EditProductPage;