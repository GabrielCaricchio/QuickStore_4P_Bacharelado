import { api } from './api';
import type { ApiResponse, Cart } from '../types';

export const cartService = {
  async getCart(): Promise<Cart> {
    const response = await api.get<ApiResponse<Cart>>('/cart');
    return response.data.data;
  },

  async addItem(productId: number, quantity: number = 1): Promise<Cart> {
    const response = await api.post<ApiResponse<Cart>>('/cart/items', { productId, quantity });
    return response.data.data;
  },

  async updateQuantity(itemId: number, quantity: number): Promise<Cart> {
    const response = await api.put<ApiResponse<Cart>>(`/cart/items/${itemId}`, null, {
      params: { quantity }
    });
    return response.data.data;
  },

  async removeItem(itemId: number): Promise<Cart> {
    const response = await api.delete<ApiResponse<Cart>>(`/cart/items/${itemId}`);
    return response.data.data;
  },

  async clearCart(): Promise<Cart> {
    const response = await api.delete<ApiResponse<Cart>>('/cart');
    return response.data.data;
  },
};
