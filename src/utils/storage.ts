import type { CartItem, Order } from '../types';

const CART_STORAGE_KEY = 'web3pay_cart';
const ORDERS_STORAGE_KEY = 'web3pay_orders';

export const storage = {
    // Cart operations
    getCart(): CartItem[] {
        const cart = localStorage.getItem(CART_STORAGE_KEY);
        return cart ? JSON.parse(cart) : [];
    },

    saveCart(cart: CartItem[]): void {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    },

    clearCart(): void {
        localStorage.removeItem(CART_STORAGE_KEY);
    },

    // Order operations
    getOrders(): Order[] {
        const orders = localStorage.getItem(ORDERS_STORAGE_KEY);
        return orders ? JSON.parse(orders) : [];
    },

    saveOrder(order: Order): void {
        const orders = this.getOrders();
        orders.push(order);
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    },

    updateOrder(orderId: string, updates: Partial<Order>): void {
        const orders = this.getOrders();
        const index = orders.findIndex(o => o.orderId === orderId);
        if (index !== -1) {
            orders[index] = { ...orders[index], ...updates };
            localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
        }
    },

    getOrder(orderId: string): Order | undefined {
        const orders = this.getOrders();
        return orders.find(o => o.orderId === orderId);
    }
};
