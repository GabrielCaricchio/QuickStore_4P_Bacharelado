export type Role = 'ROLE_USER' | 'ROLE_ADMIN';

export type ProductCategory = 
  | 'ELETRONICOS'
  | 'SMARTPHONES'
  | 'INFORMATICA'
  | 'GAMES'
  | 'CASA_MOVEIS'
  | 'MODA'
  | 'OUTROS';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stockQuantity: number;
  category: ProductCategory;
  imageUrl: string;
  createdAt: string;
}

export interface Favorite {
  id: number;
  product: Product;
  createdAt: string;
}

export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  unitPrice: number;
  productImageUrl: string;
  quantity: number;
  subtotal: number;
}

export interface Cart {
  id: number;
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}
