export interface ProductImage {
  path: string;
  is_cover: boolean;
  position: number;
}

export interface CreateProductRequest {
  store_id: number;
  name: string;
  description: string;
  price: number;
  sku?: string;
  barcode?: string;
  is_online: boolean;
  stock_qty: number;
  categories: number[];
  images?: ProductImage[];
}

export interface Product {
  id: number;
  store_id: number;
  name: string;
  description: string;
  price: number;
  sku?: string;
  barcode?: string;
  is_online: boolean;
  stock_qty: number;
  sold_qty?: number;
  categories: number[];
  images?: ProductImage[];
  created_at?: string;
  updated_at?: string;
}

export interface CreateProductResponse {
  product: Product;
}