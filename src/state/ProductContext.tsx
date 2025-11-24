import React, { createContext, useReducer, useContext, ReactNode, useMemo } from 'react';
import { initialProducts } from '../data/initialProducts';
import { Product } from '../types/Product';
import { ProductState, ProductActionType, ProductAction } from './types';
import { productReducer } from './productReducer';

// 1. Định nghĩa Context Type
interface ProductContextType {
  state: ProductState;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
}

// 2. Tạo Context
const ProductContext = createContext<ProductContextType | undefined>(undefined);

// 3. Provider Component
export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const initialState: ProductState = { products: initialProducts };
  const [state, dispatch] = useReducer(productReducer, initialState);

  // Helper functions (bao bọc dispatch)
  const productActions = useMemo(() => ({
    addProduct: (product: Omit<Product, 'id'>) => {
      // Tự động tạo ID đơn giản
      const newId = state.products.length > 0 ? Math.max(...state.products.map(p => p.id)) + 1 : 1;
      const newProduct: Product = { ...product, id: newId };
      dispatch({ type: ProductActionType.ADD_PRODUCT, payload: newProduct });
    },
    updateProduct: (product: Product) => {
      dispatch({ type: ProductActionType.UPDATE_PRODUCT, payload: product });
    },
    deleteProduct: (id: number) => {
      // Xác nhận trước khi xóa (có thể thêm logic này vào component gọi)
      if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) {
        dispatch({ type: ProductActionType.DELETE_PRODUCT, payload: id });
      }
    },
  }), [state.products]); // Re-create only if products list changes for maxId calculation

  const contextValue = useMemo(() => ({
    state,
    ...productActions,
  }), [state, productActions]);

  return (
    <ProductContext.Provider value={contextValue}>
      {children}
    </ProductContext.Provider>
  );
};

// 4. Custom Hook để sử dụng Context
export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};