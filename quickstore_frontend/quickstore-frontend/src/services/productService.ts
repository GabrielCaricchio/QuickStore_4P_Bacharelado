import { api } from './api';
import type { ApiResponse, Product, ProductCategory } from '../types';

export const productService = {
  async getProducts(search?: string, category?: ProductCategory | ''): Promise<Product[]> {
    const params: Record<string, string> = {};
    if (search && search.trim()) {
      params.search = search.trim();
    }
    if (category) {
      params.category = category;
    }

    const response = await api.get<ApiResponse<Product[]>>('/products', { params });
    return response.data.data;
  },

  async getProductById(id: number): Promise<Product> {
    const response = await api.get<ApiResponse<Product>>(`/products/${id}`);
    return response.data.data;
  },

  async getCategories(): Promise<string[]> {
    const response = await api.get<ApiResponse<string[]>>('/products/categories');
    return response.data.data;
  },
};
