import type { Product } from '../types';

export const products: Product[] = [
    {
        id: 'prod_001',
        name: 'Wireless Headphones Pro',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and superior sound quality.',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        category: 'Electronics',
        stock: 50
    },
    {
        id: 'prod_002',
        name: 'Smart Watch Ultra',
        description: 'Advanced fitness tracking, heart rate monitoring, and smartphone notifications in a sleek design.',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        category: 'Electronics',
        stock: 30
    },
    {
        id: 'prod_003',
        name: 'Laptop Stand Aluminum',
        description: 'Ergonomic laptop stand with adjustable height and angle for comfortable working.',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
        category: 'Electronics',
        stock: 100
    },
    {
        id: 'prod_004',
        name: 'Mechanical Keyboard RGB',
        description: 'Professional mechanical keyboard with customizable RGB lighting and tactile switches.',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
        category: 'Electronics',
        stock: 45
    },
    {
        id: 'prod_005',
        name: 'Premium Cotton T-Shirt',
        description: 'Soft, breathable 100% organic cotton t-shirt available in multiple colors.',
        price: 4.00,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
        category: 'Clothing',
        stock: 200
    },
    {
        id: 'prod_006',
        name: 'Denim Jacket Classic',
        description: 'Timeless denim jacket with a modern fit, perfect for any casual occasion.',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
        category: 'Clothing',
        stock: 75
    },
    {
        id: 'prod_007',
        name: 'JavaScript: The Definitive Guide',
        description: 'Comprehensive guide to JavaScript programming, covering ES6+ features and best practices.',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
        category: 'Books',
        stock: 120
    },
    {
        id: 'prod_008',
        name: 'Wireless Mouse Ergonomic',
        description: 'Comfortable ergonomic mouse with precision tracking and long battery life.',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
        category: 'Electronics',
        stock: 150
    },
    {
        id: 'prod_009',
        name: 'Running Shoes Pro',
        description: 'Lightweight running shoes with advanced cushioning and breathable mesh upper.',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
        category: 'Clothing',
        stock: 60
    },
    {
        id: 'prod_010',
        name: 'Portable SSD 1TB',
        description: 'Ultra-fast portable SSD with USB-C connectivity and rugged design.',
        price: 179.99,
        image: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=500',
        category: 'Electronics',
        stock: 80
    }
];

export const categories = ['All', 'Electronics', 'Clothing', 'Books'];
