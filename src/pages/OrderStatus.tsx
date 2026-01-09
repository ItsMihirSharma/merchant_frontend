import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { storage } from '../utils/storage';
import type { Order } from '../types';
import { CheckCircle, XCircle, Clock, ExternalLink } from 'lucide-react';

export default function OrderStatus() {
    const [searchParams] = useSearchParams();
    const orderId = searchParams.get('orderId');
    const [order, setOrder] = useState<Order | null>(null);

    useEffect(() => {
        if (orderId) {
            const foundOrder = storage.getOrder(orderId);
            setOrder(foundOrder || null);

            // Auto-refresh every 10 seconds
            const interval = setInterval(() => {
                const updatedOrder = storage.getOrder(orderId);
                setOrder(updatedOrder || null);
            }, 10000);

            return () => clearInterval(interval);
        }
    }, [orderId]);

    if (!orderId) {
        return (
            <div className="max-w-2xl mx-auto text-center py-16">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">No Order ID Provided</h2>
                <Link to="/products" className="btn-primary inline-block">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="max-w-2xl mx-auto text-center py-16">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Order Not Found</h2>
                <p className="text-gray-600 mb-8">Order ID: {orderId}</p>
                <Link to="/products" className="btn-primary inline-block">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    const getStatusIcon = () => {
        switch (order.status) {
            case 'confirmed':
                return <CheckCircle className="w-16 h-16 text-green-500" />;
            case 'failed':
                return <XCircle className="w-16 h-16 text-red-500" />;
            default:
                return <Clock className="w-16 h-16 text-yellow-500 animate-pulse" />;
        }
    };

    const getStatusText = () => {
        switch (order.status) {
            case 'confirmed':
                return 'Payment Confirmed';
            case 'failed':
                return 'Payment Failed';
            default:
                return 'Payment Pending';
        }
    };

    const getStatusColor = () => {
        switch (order.status) {
            case 'confirmed':
                return 'text-green-600';
            case 'failed':
                return 'text-red-600';
            default:
                return 'text-yellow-600';
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                    {getStatusIcon()}
                </div>
                <h1 className={`text-3xl font-bold mb-2 ${getStatusColor()}`}>
                    {getStatusText()}
                </h1>
                <p className="text-gray-600">Order ID: {order.orderId}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Order Details */}
                <div className="card">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Order Details</h2>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Order Date:</span>
                            <span className="font-semibold">
                                {new Date(order.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Payment Method:</span>
                            <span className="font-semibold capitalize">{order.paymentMethod}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Status:</span>
                            <span className={`font-semibold capitalize ${getStatusColor()}`}>
                                {order.status}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Customer Information */}
                <div className="card">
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
                        <div>
                            <span className="text-gray-600">Address:</span>
                            <p className="font-semibold">
                                {order.customer.address.street}<br />
                                {order.customer.address.city}, {order.customer.address.state} {order.customer.address.zip}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transaction Details */}
            {order.transactionHash && (
                <div className="card mb-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Transaction Details</h2>
                    <div className="space-y-2 text-sm">
                        <div>
                            <span className="text-gray-600">Transaction Hash:</span>
                            <div className="flex items-center gap-2 mt-1">
                                <code className="flex-1 bg-gray-100 px-3 py-2 rounded text-xs break-all">
                                    {order.transactionHash}
                                </code>
                                <a
                                    href={`https://sepolia.etherscan.io/tx/${order.transactionHash}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:text-primary/80 transition-colors"
                                >
                                    <ExternalLink className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                        {order.blockNumber && (
                            <div className="flex justify-between">
                                <span className="text-gray-600">Block Number:</span>
                                <span className="font-semibold">{order.blockNumber}</span>
                            </div>
                        )}
                        {order.confirmations !== undefined && (
                            <div className="flex justify-between">
                                <span className="text-gray-600">Confirmations:</span>
                                <span className="font-semibold">{order.confirmations}/12</span>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Order Items */}
            <div className="card mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Order Items</h2>
                <div className="space-y-3">
                    {order.items.map((item) => (
                        <div key={item.id} className="flex gap-4 pb-3 border-b last:border-b-0">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-16 h-16 object-cover rounded"
                            />
                            <div className="flex-1">
                                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                                <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="border-t mt-4 pt-4 space-y-2">
                    <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>${order.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span>Tax</span>
                        <span>${order.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-gray-900">
                        <span>Total</span>
                        <span>${order.totalAmount.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            <div className="text-center">
                <Link to="/products" className="btn-primary inline-block">
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
}
