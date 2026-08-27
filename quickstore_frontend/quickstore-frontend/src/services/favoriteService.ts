import { api } from './api';
import type { ApiResponse, Favorite } from '../types';

export const favoriteService = {
  async getFavorites(): Promise<Favorite[]> {
    const response = await api.get<ApiResponse<Favorite[]>>('/favorites');
    return response.data.data;
  },

  async addFavorite(productId: number): Promise<Favorite> {
    const response = await api.post<ApiResponse<Favorite>>(`/favorites/${productId}`);
    return response.data.data;
  },

  async removeFavorite(productId: number): Promise<void> {
    await api.delete<ApiResponse<void>>(`/favorites/${productId}`);
  },

  async checkFavorite(productId: number): Promise<boolean> {
    const response = await api.get<ApiResponse<boolean>>(`/favorites/check/${productId}`);
    return response.data.data;
  },
};
