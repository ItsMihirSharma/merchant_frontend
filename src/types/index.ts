export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    stock: number;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface Customer {
    name: string;
    email: string;
    phone?: string;
    address: {
        street: string;
        city: string;
        state: string;
        zip: string;
    };
}

export interface Order {
    orderId: string;
    items: CartItem[];
    customer: Customer;
    totalAmount: number;
    subtotal: number;
    tax: number;
    status: 'pending' | 'confirmed' | 'failed';
    paymentMethod: 'crypto' | 'fiat';
    transactionHash?: string;
    blockNumber?: number;
    confirmations?: number;
    createdAt: Date;
}

export interface PaymentWindowData {
    orderId: string;
    amount: number;
    currency: string;
    merchantId: string;
    returnUrl: string;
    items: CartItem[];
}

export interface PaymentResult {
    type: 'PAYMENT_SUCCESS' | 'PAYMENT_ERROR' | 'PAYMENT_CANCELLED';
    orderId: string;
    txHash?: string;
    paymentId?: string;
    error?: string;
}
