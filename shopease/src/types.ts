export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in Indian Rupees (₹)
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  stock: number;
  sellerId: string;
  featured?: boolean;
  specs?: { [key: string]: string };
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userRating: number;
  comment: string;
  date: string;
  reply?: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minPurchase?: number;
  isActive: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'seller';
  avatar?: string;
  phone?: string;
  savedAddress?: {
    fullName: string;
    addressLine: string;
    city: string;
    state: string;
    postalCode: string;
    phone: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  shippingAddress: {
    fullName: string;
    addressLine: string;
    city: string;
    state: string;
    postalCode: string;
    phone: string;
  };
  paymentMethod: 'card' | 'upi' | 'cod';
  status: 'Pending' | 'Shipped' | 'Delivered';
  date: string;
  trackingNumber?: string;
}

export interface SupportMessage {
  id: string;
  userId: string;
  sender: 'user' | 'system' | 'seller';
  message: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'order' | 'promo' | 'system' | 'support';
}
