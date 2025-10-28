import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface CartItem {
  _id: string;
  productId: Product;
  quantity: number;
}

export interface CartResponse {
  items: CartItem[];
  total: string;
}

export interface CheckoutData {
  name: string;
  email: string;
}

export interface Receipt {
  name: string;
  email: string;
  total: string;
  timestamp: string;
  items: {
    name: string;
    quantity: number;
    price: number;
  }[];
}

export const api = {
  getProducts: async (): Promise<Product[]> => {
    const response = await axios.get(`${API_URL}/products`);
    return response.data;
  },

  getCart: async (): Promise<CartResponse> => {
    const response = await axios.get(`${API_URL}/cart`);
    return response.data;
  },

  addToCart: async (productId: string, quantity: number = 1): Promise<CartItem> => {
    const response = await axios.post(`${API_URL}/cart`, { productId, quantity });
    return response.data;
  },

  updateCartItem: async (id: string, quantity: number): Promise<CartItem> => {
    const response = await axios.patch(`${API_URL}/cart/${id}`, { quantity });
    return response.data;
  },

  removeFromCart: async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/cart/${id}`);
  },

  checkout: async (data: CheckoutData): Promise<Receipt> => {
    const response = await axios.post(`${API_URL}/checkout`, data);
    return response.data;
  },
};
