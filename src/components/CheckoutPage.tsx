
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import CheckoutHeader from './checkout/CheckoutHeader';
import OrderSummary from './checkout/OrderSummary';
import CheckoutForm from './checkout/CheckoutForm';
import PaymentPage from './checkout/PaymentPage';
import EmptyCartMessage from './checkout/EmptyCartMessage';

const CheckoutPage = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');
  const [showPayment, setShowPayment] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    cryptoAddress: '',
    deliveryAddress: ''
  });

  const cryptoOptions = [
    { code: 'BTC', name: 'Bitcoin', multiplier: 1, address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa' },
    { code: 'LTC', name: 'Litecoin', multiplier: 0.003, address: 'LTC1QB8C2K7QQJF8VN8G8F8F8F8F8F8F8F8F' },
    { code: 'ETH', name: 'Ethereum', multiplier: 0.027, address: '0x742d35Cc6634C0532925a3b8D7189d7f8C4F8E4C' }
  ];

  const currentCrypto = cryptoOptions.find(c => c.code === selectedCrypto)!;
  const totalAmount = getTotalPrice() * currentCrypto.multiplier;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.deliveryAddress.trim()) {
      alert('Bitte geben Sie Ihre Lieferadresse ein');
      return;
    }

    setShowPayment(true);
  };

  const handlePaymentConfirm = () => {
    // Create order and save to localStorage
    const order = {
      id: Date.now().toString(),
      customerEmail: formData.email,
      items: cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price * currentCrypto.multiplier
      })),
      totalAmount: totalAmount,
      cryptocurrency: selectedCrypto,
      customerAddress: formData.cryptoAddress,
      deliveryAddress: formData.deliveryAddress,
      status: 'pending' as const,
      createdAt: new Date().toISOString()
    };

    // Save order to localStorage
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    existingOrders.push(order);
    localStorage.setItem('orders', JSON.stringify(existingOrders));

    clearCart();
    navigate('/thank-you');
  };

  if (cart.length === 0) {
    return <EmptyCartMessage />;
  }

  if (showPayment) {
    return (
      <PaymentPage
        totalAmount={totalAmount}
        selectedCrypto={selectedCrypto}
        currentCrypto={currentCrypto}
        handlePaymentConfirm={handlePaymentConfirm}
        setShowPayment={setShowPayment}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900/20">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <CheckoutHeader />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <OrderSummary
              cart={cart}
              currentCrypto={currentCrypto}
              totalAmount={totalAmount}
            />

            <CheckoutForm
              selectedCrypto={selectedCrypto}
              setSelectedCrypto={setSelectedCrypto}
              formData={formData}
              handleInputChange={handleInputChange}
              handleSubmit={handleSubmit}
              isProcessing={isProcessing}
              cryptoOptions={cryptoOptions}
              totalAmount={totalAmount}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
