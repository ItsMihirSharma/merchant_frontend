import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { generateOrderId, calculateTax, calculateTotal } from '../utils/orderGenerator';
import { openPaymentWindow, simulatePaymentSuccess } from '../utils/paymentCommunication';
import { storage } from '../utils/storage';
import type { Customer, Order } from '../types';
import { Loader2 } from 'lucide-react';

export default function Checkout() {
    const { cart, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [customer, setCustomer] = useState<Customer>({
        name: '',
        email: '',
        phone: '',
        address: {
            street: '',
            city: '',
            state: '',
            zip: ''
        }
    });

    const subtotal = getCartTotal();
    const tax = calculateTax(subtotal);
    const total = calculateTotal(subtotal, tax);

    const handleInputChange = (field: string, value: string) => {
        if (field.startsWith('address.')) {
            const addressField = field.split('.')[1];
            setCustomer(prev => ({
                ...prev,
                address: { ...prev.address, [addressField]: value }
            }));
        } else {
            setCustomer(prev => ({ ...prev, [field]: value }));
        }
    };

    const handlePayment = async () => {
        // Validate form
        if (!customer.name || !customer.email || !customer.address.street || !customer.address.city) {
            alert('Please fill in all required fields');
            return;
        }

        setLoading(true);

        try {
            const orderId = generateOrderId();

            // Create order
            const order: Order = {
                orderId,
                items: cart,
                customer,
                totalAmount: total,
                subtotal,
                tax,
                status: 'pending',
                paymentMethod: 'crypto',
                createdAt: new Date()
            };

            // Save order to localStorage
            storage.saveOrder(order);

            // Open payment window
            const result = await openPaymentWindow({
                orderId,
                amount: total,
                currency: 'USD',
                merchantId: import.meta.env.VITE_MERCHANT_ID || 'mch_demo_12345',
                returnUrl: window.location.origin + '/order-status',
                items: cart
            });

            // Update order with payment details
            storage.updateOrder(orderId, {
                status: 'confirmed',
                transactionHash: result.txHash,
            });

            // Clear cart
            clearCart();

            // Redirect to order confirmation page
            navigate(`/order-confirmation?orderId=${orderId}`);

        } catch (error) {
            console.error('Payment error:', error);
            alert(error instanceof Error ? error.message : 'Payment failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleTestPayment = () => {
        const orderId = generateOrderId();

        const order: Order = {
            orderId,
            items: cart,
            customer,
            totalAmount: total,
            subtotal,
            tax,
            status: 'pending',
            paymentMethod: 'crypto',
            createdAt: new Date()
        };

        storage.saveOrder(order);

        // Simulate payment after 2 seconds
        setTimeout(() => {
            simulatePaymentSuccess(orderId);
            storage.updateOrder(orderId, {
                status: 'confirmed',
                transactionHash: '0x' + Math.random().toString(16).substring(2, 66)
            });
            clearCart();
            navigate(`/order-status?orderId=${orderId}`);
        }, 2000);
    };

    if (cart.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Customer Information Form */}
                <div className="lg:col-span-2">
                    <div className="card">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Customer Information</h2>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Full Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={customer.name}
                                    onChange={(e) => handleInputChange('name', e.target.value)}
                                    className="input"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    value={customer.email}
                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                    className="input"
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Phone (Optional)
                                </label>
                                <input
                                    type="tel"
                                    value={customer.phone}
                                    onChange={(e) => handleInputChange('phone', e.target.value)}
                                    className="input"
                                    placeholder="+1 (555) 123-4567"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Street Address <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={customer.address.street}
                                    onChange={(e) => handleInputChange('address.street', e.target.value)}
                                    className="input"
                                    placeholder="123 Main St"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        City <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={customer.address.city}
                                        onChange={(e) => handleInputChange('address.city', e.target.value)}
                                        className="input"
                                        placeholder="New York"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        State <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={customer.address.state}
                                        onChange={(e) => handleInputChange('address.state', e.target.value)}
                                        className="input"
                                        placeholder="NY"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    ZIP Code <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={customer.address.zip}
                                    onChange={(e) => handleInputChange('address.zip', e.target.value)}
                                    className="input"
                                    placeholder="10001"
                                    required
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="card sticky top-4">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

                        <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
                            {cart.map((item) => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span className="text-gray-600">
                                        {item.name} x {item.quantity}
                                    </span>
                                    <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t pt-4 space-y-2 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax (10%)</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold text-gray-900">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            onClick={handlePayment}
                            disabled={loading}
                            className="btn-primary w-full mb-3 flex items-center justify-center"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                'Pay with Crypto'
                            )}
                        </button>

                        <button
                            onClick={handleTestPayment}
                            className="btn-secondary w-full text-sm"
                        >
                            Test Payment (Demo)
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
