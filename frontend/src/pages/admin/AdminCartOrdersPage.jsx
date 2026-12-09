import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useShop } from '../../context/ShopContext';
import { Search, ShoppingBag, Truck, CheckCircle2, AlertCircle } from 'lucide-react';

export const AdminCartOrdersPage = () => {
  const { orders, updateOrderStatus } = useShop();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');

  const filteredOrders = useMemo(() => {
    return orders.filter(ord => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchId = ord.id?.toLowerCase().includes(q);
        const matchName = ord.recipient?.toLowerCase().includes(q);
        const matchAddr = ord.destinationAddress?.toLowerCase().includes(q);
        if (!matchId && !matchName && !matchAddr) return false;
      }
      if (statusFilter !== 'All Statuses' && ord.status !== statusFilter) {
        return false;
      }
      return true;
    });
  }, [orders, searchQuery, statusFilter]);

  return (
    <AdminLayout breadcrumbs={['Electro Card', 'Cart (Order Management)']}>
      
      {/* Title & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Cart (Order Management)
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            All Customer Orders ({filteredOrders.length})
          </p>
        </div>

        {orders.length === 0 && (
          <div className="bg-slate-50 border border-slate-300 text-slate-700 text-xs px-3 py-1.5 rounded font-medium self-start sm:self-auto">
            Order stream live
          </div>
        )}
      </div>

      {/* Filter Bar (Wireframe 3) */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm font-bold text-slate-800">
          All Customer Orders ({orders.length})
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Order ID, Name, Post..."
              className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 bg-white border border-slate-300 rounded text-xs text-slate-700 focus:outline-none"
          >
            <option value="All Statuses">All Statuses</option>
            <option value="Processing">Processing</option>
            <option value="Dispatched">Dispatched</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
      </div>

      {/* Orders List / Empty State (Wireframe 3) */}
      <div className="mt-4 bg-white border border-slate-200 rounded-lg p-6 min-h-[350px] shadow-xs flex flex-col justify-center">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-base font-bold text-slate-900 mb-1">
              No customer orders found
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Orders submitted by customers via checkout will show up here automatically.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                  <th className="py-2.5 px-3">Order ID</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Customer / Recipient</th>
                  <th className="py-2.5 px-3">Destination Address</th>
                  <th className="py-2.5 px-3">Payment Mode</th>
                  <th className="py-2.5 px-3 text-right">Total (Rs.)</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-center">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-3 font-mono font-bold text-slate-900">
                      #{ord.id}
                    </td>
                    <td className="py-3 px-3 text-slate-500">
                      {ord.date}
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-800">
                      {ord.recipient}
                    </td>
                    <td className="py-3 px-3 text-slate-600 max-w-xs truncate" title={ord.destinationAddress}>
                      {ord.destinationAddress}
                    </td>
                    <td className="py-3 px-3 text-slate-600">
                      {ord.paymentMode}
                    </td>
                    <td className="py-3 px-3 text-right font-black text-slate-900">
                      Rs. {ord.orderTotal?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold border ${
                        ord.status === 'Processing'
                          ? 'bg-amber-50 border-amber-200 text-amber-800'
                          : ord.status === 'Dispatched'
                            ? 'bg-blue-50 border-blue-200 text-blue-800'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      }`}>
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <select
                        value={ord.status}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                        className="px-2 py-1 bg-slate-50 border border-slate-200 rounded text-[11px] font-medium"
                      >
                        <option value="Processing">Processing</option>
                        <option value="Dispatched">Dispatched</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </AdminLayout>
  );
};
