import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { storage } from '../utils/storage';
import type { Order } from '../types';

export function OrderConfirmation() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const orderId = searchParams.get('orderId');
    const [order, setOrder] = useState<Order | null>(null);
    const [countdown, setCountdown] = useState(5);

    useEffect(() => {
        if (!orderId) {
            navigate('/');
            return;
        }

        // Get order from storage
        const foundOrder = storage.getOrder(orderId);
        if (!foundOrder) {
            navigate('/');
            return;
        }

        setOrder(foundOrder);

        // Start countdown to redirect to orders page
        const interval = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    navigate('/admin/orders');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [orderId, navigate]);

    if (!order) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <div className="animate-spin h-12 w-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading order...</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            {/* Success Header */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
                    <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
                <p className="text-lg text-gray-600">Thank you for your purchase</p>
            </div>

            {/* Order Details Card */}
            <div className="card mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Order Details</h2>

                <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                        <span className="text-gray-600">Order ID:</span>
                        <span className="font-semibold font-mono text-sm">{order.orderId}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800">
                            {order.status === 'confirmed' ? '✓ Confirmed' : order.status}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Payment Method:</span>
                        <span className="font-semibold capitalize">{order.paymentMethod}</span>
                    </div>
                    {order.transactionHash && (
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Transaction:</span>
                            <a
                                href={`https://sepolia.etherscan.io/tx/${order.transactionHash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-700 font-mono text-sm"
                            >
                                {order.transactionHash.slice(0, 6)}...{order.transactionHash.slice(-4)} →
                            </a>
                        </div>
                    )}
                </div>

                {/* Items */}
                <div className="border-t pt-4">
                    <h3 className="font-semibold mb-3">Items</h3>
                    <div className="space-y-2">
                        {order.items.map(item => (
                            <div key={item.id} className="flex justify-between text-sm">
                                <span className="text-gray-700">
                                    {item.name} × {item.quantity}
                                </span>
                                <span className="font-semibold">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Totals */}
                <div className="border-t mt-4 pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal:</span>
                        <span>${order.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Tax:</span>
                        <span>${order.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-primary">${order.totalAmount.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            {/* Customer Info */}
            <div className="card mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Customer Information</h2>
                <div className="space-y-2 text-sm">
                    <div>
                        <span className="text-gray-600">Name:</span>
                        <p className="font-semibold">{order.customer.name}</p>
                    </div>
                    <div>
                        <span className="text-gray-600">Email:</span>
                        <p className="font-semibold">{order.customer.email}</p>
                    </div>
                    {order.customer.phone && (
                        <div>
                            <span className="text-gray-600">Phone:</span>
                            <p className="font-semibold">{order.customer.phone}</p>
                        </div>
                    )}
                    <div>
                        <span className="text-gray-600">Shipping Address:</span>
                        <p className="font-semibold">
                            {order.customer.address.street}<br />
                            {order.customer.address.city}, {order.customer.address.state} {order.customer.address.zip}
                        </p>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
                <button
                    onClick={() => navigate('/admin/orders')}
                    className="btn-primary w-full"
                >
                    View All Orders
                </button>
                <button
                    onClick={() => navigate('/products')}
                    className="btn-secondary w-full"
                >
                    Continue Shopping
                </button>
            </div>

            {/* Auto-redirect notice */}
            <p className="text-center text-sm text-gray-500 mt-6">
                <svg className="inline-block animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Redirecting to orders page in {countdown} seconds...
            </p>
        </div>
    );
}
export default OrderConfirmation;
