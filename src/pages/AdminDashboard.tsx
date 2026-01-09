import { useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import type { Order } from '../types';
import { Search, Download, ExternalLink } from 'lucide-react';

export default function AdminDashboard() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        loadOrders();
        // Refresh every 10 seconds
        const interval = setInterval(loadOrders, 10000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        filterOrders();
    }, [orders, statusFilter, searchQuery]);

    const loadOrders = () => {
        const allOrders = storage.getOrders();
        setOrders(allOrders);
    };

    const filterOrders = () => {
        let filtered = orders;

        // Filter by status
        if (statusFilter !== 'all') {
            filtered = filtered.filter(order => order.status === statusFilter);
        }

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(order =>
                order.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                order.customer.email.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        setFilteredOrders(filtered);
    };

    const getStatusBadge = (status: string) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            confirmed: 'bg-green-100 text-green-800',
            failed: 'bg-red-100 text-red-800'
        };
        return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
    };

    const exportToCSV = () => {
        const headers = ['Order ID', 'Customer', 'Email', 'Amount', 'Status', 'Date', 'TX Hash'];
        const rows = filteredOrders.map(order => [
            order.orderId,
            order.customer.name,
            order.customer.email,
            order.totalAmount.toFixed(2),
            order.status,
            new Date(order.createdAt).toLocaleDateString(),
            order.transactionHash || 'N/A'
        ]);

        const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `orders_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Order Management</h1>
                <button onClick={exportToCSV} className="btn-primary flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Export CSV
                </button>
            </div>

            {/* Filters */}
            <div className="card mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by Order ID, customer name, or email..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="input pl-10"
                        />
                    </div>
                    <div className="flex gap-2">
                        {['all', 'pending', 'confirmed', 'failed'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${statusFilter === status
                                        ? 'bg-primary text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Orders Table */}
            <div className="card overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left py-3 px-4 font-semibold text-gray-700">Order ID</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-700">Customer</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                            <th className="text-left py-3 px-4 font-semibold text-gray-700">TX Hash</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-8 text-gray-500">
                                    No orders found
                                </td>
                            </tr>
                        ) : (
                            filteredOrders.map((order) => (
                                <tr key={order.orderId} className="border-b hover:bg-gray-50 transition-colors">
                                    <td className="py-3 px-4">
                                        <code className="text-sm bg-gray-100 px-2 py-1 rounded">
                                            {order.orderId}
                                        </code>
                                    </td>
                                    <td className="py-3 px-4">
                                        <div>
                                            <p className="font-semibold text-gray-900">{order.customer.name}</p>
                                            <p className="text-sm text-gray-600">{order.customer.email}</p>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className="font-bold text-primary">
                                            ${order.totalAmount.toFixed(2)}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusBadge(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-600">
                                        {new Date(order.createdAt).toLocaleDateString()}<br />
                                        <span className="text-xs">{new Date(order.createdAt).toLocaleTimeString()}</span>
                                    </td>
                                    <td className="py-3 px-4">
                                        {order.transactionHash ? (
                                            <a
                                                href={`https://sepolia.etherscan.io/tx/${order.transactionHash}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1 text-primary hover:text-primary/80 transition-colors text-sm"
                                            >
                                                <code className="text-xs">{order.transactionHash.substring(0, 10)}...</code>
                                                <ExternalLink className="w-3 h-3" />
                                            </a>
                                        ) : (
                                            <span className="text-gray-400 text-sm">Pending</span>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                <div className="card">
                    <p className="text-gray-600 text-sm">Total Orders</p>
                    <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
                </div>
                <div className="card">
                    <p className="text-gray-600 text-sm">Confirmed</p>
                    <p className="text-2xl font-bold text-green-600">
                        {orders.filter(o => o.status === 'confirmed').length}
                    </p>
                </div>
                <div className="card">
                    <p className="text-gray-600 text-sm">Pending</p>
                    <p className="text-2xl font-bold text-yellow-600">
                        {orders.filter(o => o.status === 'pending').length}
                    </p>
                </div>
                <div className="card">
                    <p className="text-gray-600 text-sm">Total Revenue</p>
                    <p className="text-2xl font-bold text-primary">
                        ${orders.filter(o => o.status === 'confirmed').reduce((sum, o) => sum + o.totalAmount, 0).toFixed(2)}
                    </p>
                </div>
            </div>
        </div>
    );
}
