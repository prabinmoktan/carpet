import { ReactNode } from "react";


// types/product-form.ts
export interface ProductFormValues {
  
  sku: ReactNode;
  finalPrice?: number ;
  isLatest: boolean;
  _id?: string;
  title: string;
  category: string;
  price: number;
  images: string[] | string | File[] ;
  description: string;
  specs: {
    size: string;
    material: string;
    country: string;
  };
  stock: number;
  onSale?: boolean |undefined ;
  sale?: {
    startsAt?: string;
    endsAt?: string;
    discountPercent?: number;
   
  } 
  
}
export interface Pagination {
  total: number;
  skip: number;
  page: number;
  pages: number;
  minPrice?: number;
  maxPrice?: number;
  sort?: "price_asc" | "price_desc";

}
export interface GetProductsParams {
  page?: number;
  limit?: number;
  minPrice?: number;
  maxPrice?: number;
  sort?: "price_asc" | "price_desc";
}
export interface GetProductsResponse {
  success: boolean;
  message: string;
  pagination: Pagination;
  response: ProductFormValues[]; // This is what your backend actually returns

}

export interface LoginPageTypes {
  email: string;
  password: string;
}

export interface RegsiterTypes {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}




// Order Types
export interface IOrderItem {
  productId: string;
  titleSnapshot: string;
  imageSnapshot: string;
  priceSnapshot: number;
  finalPriceSnapshot: number;
  discountPercent: number;
  discountAmount: number;
  quantity: number;
  subTotal: number;
}

export interface IShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface IPayment {
  method: "cash_on_delivery" | "stripe" | "card" | "paypal";
  status: "pending" | "paid" | "failed" | "refunded";
  transactionId: string;
  paidAt?: Date | string;
}

export interface IStatusHistory {
  status: string;
  changedAt: Date | string;
  note?: string;
}

export interface IOrder {
  _id: string;
  userId?: string;
  orderNumber: string;
  items: IOrderItem[];
  shippingAddress: IShippingAddress;
  payment: IPayment;
  pricing: {
    subtotal: number;
    shippingCharge: number;
    discount: number;
    tax: number;
    total: number;
  };
  status:
    | "pending"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled"
    | "refunded";
  statusHistory: IStatusHistory[];
  notes?: string;
  deliveredAt?: Date | string;
  cancelledAt?: Date | string;
  cancelReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface GetOrdersParams {
  page?: number;
  limit?: number;
  status?: string;
  q?: string;
  sort?: string;
}

export interface GetOrdersResponse {
  success: boolean;
  message: string;
  orders: IOrder[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  counts: Record<string, number>;
}

export interface UpdateOrderStatusPayload {
  status: IOrder["status"];
  note?: string;
}

// Customer Types
export interface ICustomer {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "admin" | "moderator" | "user";
  ordersCount: number;
  totalSpent: number;
  lastOrderAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface GetCustomersParams {
  page?: number;
  limit?: number;
  q?: string;
  sort?: string;
}

export interface GetCustomersResponse {
  success: boolean;
  message: string;
  customers: ICustomer[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

// ✅ Define response types matching your backend

