import React, { useState, useEffect } from 'react';
import { Product, Category } from '../types/Product';
import { useNavigate } from 'react-router-dom';

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (productData: Omit<Product, 'id'> | Product) => void;
}

const categories: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const ProductForm: React.FC<ProductFormProps> = ({ initialData, onSubmit }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Omit<Product, 'id'> | Product>(
    initialData || { ten: '', danhMuc: categories[0], gia: 0, soLuong: 0, moTa: '' }
  );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: (name === 'gia' || name === 'soLuong') ? Number(value) : value,
    }));
    // Xóa lỗi ngay khi người dùng gõ
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.ten || formData.ten.length < 3) {
      newErrors.ten = 'Tên sản phẩm bắt buộc và tối thiểu 3 ký tự.';
    }
    if (formData.gia <= 0) {
      newErrors.gia = 'Giá bắt buộc và phải là số dương.';
    }
    if (formData.soLuong <= 0 || !Number.isInteger(formData.soLuong)) {
      newErrors.soLuong = 'Số lượng bắt buộc và phải là số nguyên dương.';
    }
    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục.';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      navigate('/');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h3>{initialData ? 'Cập nhật Sản phẩm' : 'Thêm Sản phẩm Mới'}</h3>
      
      {/* Tên sản phẩm */}
      <div className="form-group">
        <label>Tên sản phẩm:</label>
        <input type="text" name="ten" value={formData.ten} onChange={handleChange} />
        {errors.ten && <p className="error">{errors.ten}</p>}
      </div>

      {/* Danh mục */}
      <div className="form-group">
        <label>Danh mục:</label>
        <select name="danhMuc" value={formData.danhMuc} onChange={handleChange}>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        {errors.danhMuc && <p className="error">{errors.danhMuc}</p>}
      </div>

      {/* Giá */}
      <div className="form-group">
        <label>Giá (VNĐ):</label>
        <input type="number" name="gia" value={formData.gia} onChange={handleChange} min="1" step="any" />
        {errors.gia && <p className="error">{errors.gia}</p>}
      </div>

      {/* Số lượng */}
      <div className="form-group">
        <label>Số lượng:</label>
        <input type="number" name="soLuong" value={formData.soLuong} onChange={handleChange} min="1" step="1" />
        {errors.soLuong && <p className="error">{errors.soLuong}</p>}
      </div>

      {/* Mô tả */}
      <div className="form-group">
        <label>Mô tả:</label>
        <textarea name="moTa" value={formData.moTa} onChange={handleChange} rows={3}></textarea>
      </div>

      <button type="submit" className="btn-primary">
        {initialData ? 'Lưu Thay Đổi' : 'Thêm Sản Phẩm'}
      </button>
      <button type="button" onClick={() => navigate('/')} className="btn-secondary">Hủy</button>
    </form>
  );
};

export default ProductForm;