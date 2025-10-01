
import React from 'react';
import { X, Plus, Minus, Trash2, CreditCard, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cart.length === 0) return;
    onClose();
    navigate('/checkout');
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg bg-black border-cyan-400/30 backdrop-blur-md">
        <SheetHeader className="pb-4">
          <SheetTitle className="text-2xl font-bold text-cyan-400 cyber-glow font-mono">
            <Cpu className="inline h-6 w-6 mr-2" />
            SECURE CART
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {cart.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-cyan-400/10 rounded-full flex items-center justify-center border border-cyan-400/30">
                  <CreditCard className="h-8 w-8 text-cyan-400" />
                </div>
                <p className="text-cyan-300 font-mono">CART IS EMPTY</p>
                <p className="text-gray-500 text-sm font-mono mt-2">[ NO ITEMS DETECTED ]</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4 pb-4">
                {cart.map(item => (
                  <div key={item.id} className="cyber-card p-4">
                    <div className="flex items-start space-x-4">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-16 h-16 object-cover rounded border border-cyan-400/30" 
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-sm truncate text-cyan-400 font-mono">{item.name}</h3>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-cyan-400 font-bold font-mono">{item.price} BTC</span>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="h-8 w-8 p-0 cyber-button-outline"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm text-cyan-400 font-mono">{item.quantity}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="h-8 w-8 p-0 cyber-button-outline"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => removeFromCart(item.id)}
                              className="h-8 w-8 p-0 ml-2 bg-red-900/50 border-red-500/50 hover:bg-red-900/70"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-cyan-400/30 pt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-cyan-400 font-mono">TOTAL:</span>
                  <div className="text-right">
                    <div className="text-xl font-bold text-cyan-400 font-mono">
                      {getTotalPrice().toFixed(6)} BTC
                    </div>
                    <div className="text-sm text-gray-400 font-mono">
                      ≈ ${(getTotalPrice() * 45000).toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button 
                    className="w-full cyber-button cyber-button-glow" 
                    onClick={handleCheckout} 
                    disabled={cart.length === 0}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    PROCEED TO SECURE CHECKOUT
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full cyber-button-outline" 
                    onClick={clearCart} 
                    disabled={cart.length === 0}
                  >
                    CLEAR CART
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
