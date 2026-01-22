export interface OrderItem {
  productId: number;
  nombre: string;
  precio: number;
  cantidad: number;
}

export interface Order {
  items: OrderItem[];
  total: number;
  createdAt?: string;
}
