import React from 'react';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../state/ProductContext';
import { Product } from '../types/Product';

const AddProductPage: React.FC = () => {
  const { addProduct } = useProducts();

  const handleAddProduct = (productData: Omit<Product, 'id'> | Product) => {
    // Ép kiểu vì ProductForm trả về Omit<Product, 'id'> khi thêm mới
    addProduct(productData as Omit<Product, 'id'>);
  };

  return (
    <div className="page-content">
      <ProductForm onSubmit={handleAddProduct} />
    </div>
  );
};

export default AddProductPage;