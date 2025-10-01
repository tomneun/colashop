
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Package, Eye, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface Order {
  id: string;
  customerEmail: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  cryptocurrency: string;
  customerAddress: string;
  deliveryAddress: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
}

interface OrderManagementProps {
  onClose: () => void;
}

const OrderManagement = ({ onClose }: OrderManagementProps) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    // Load orders from localStorage
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status });
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-600';
      case 'confirmed': return 'bg-blue-600';
      case 'shipped': return 'bg-orange-600';
      case 'delivered': return 'bg-green-600';
      default: return 'bg-gray-600';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'confirmed': return <CheckCircle className="h-4 w-4" />;
      case 'shipped': return <Package className="h-4 w-4" />;
      case 'delivered': return <CheckCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white">Bestellverwaltung</h3>
        <Button onClick={onClose} variant="ghost" size="sm" className="text-gray-400">
          Zurück zu Produkten
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders List */}
        <div className="space-y-4">
          <h4 className="font-medium text-white">Bestellungen ({orders.length})</h4>
          
          {orders.length === 0 ? (
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6 text-center text-gray-400">
                Noch keine Bestellungen vorhanden
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {orders.map((order) => (
                <Card 
                  key={order.id} 
                  className={`bg-gray-800 border-gray-700 cursor-pointer transition-colors ${
                    selectedOrder?.id === order.id ? 'ring-2 ring-orange-500' : ''
                  }`}
                  onClick={() => setSelectedOrder(order)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-white">#{order.id.slice(-8)}</p>
                        <p className="text-sm text-gray-400">{order.customerEmail}</p>
                        <p className="text-green-400 font-bold">
                          {order.totalAmount.toFixed(6)} {order.cryptocurrency}
                        </p>
                      </div>
                      <Badge className={`${getStatusColor(order.status)} text-white`}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1 capitalize">{order.status}</span>
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Order Details */}
        <div>
          {selectedOrder ? (
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Eye className="h-5 w-5 mr-2" />
                  Bestellung #{selectedOrder.id.slice(-8)}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Status
                  </label>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value as Order['status'])}
                    className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-3 py-2"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>

                <div>
                  <h5 className="font-medium text-white mb-2">Kunde</h5>
                  <p className="text-gray-300">{selectedOrder.customerEmail}</p>
                </div>

                <div>
                  <h5 className="font-medium text-white mb-2">Lieferadresse</h5>
                  <p className="text-gray-300 whitespace-pre-line">{selectedOrder.deliveryAddress}</p>
                </div>

                <div>
                  <h5 className="font-medium text-white mb-2">Artikel</h5>
                  <div className="space-y-2">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-300">{item.name} x{item.quantity}</span>
                        <span className="text-green-400">{(item.price * item.quantity).toFixed(6)} {selectedOrder.cryptocurrency}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-600 pt-4">
                  <div className="flex justify-between font-bold">
                    <span className="text-white">Gesamt:</span>
                    <span className="text-green-400">
                      {selectedOrder.totalAmount.toFixed(6)} {selectedOrder.cryptocurrency}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Bestellt am: {new Date(selectedOrder.createdAt).toLocaleString('de-DE')}
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6 text-center text-gray-400">
                Wählen Sie eine Bestellung aus, um Details anzuzeigen
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderManagement;
