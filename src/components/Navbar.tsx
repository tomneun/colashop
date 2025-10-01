
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Menu, X, Shield, Cpu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import CartDrawer from './CartDrawer';
import LanguageSelector from './LanguageSelector';

interface NavbarProps {
  onAdminClick: () => void;
}

const Navbar = ({ onAdminClick }: NavbarProps) => {
  const { cart } = useCart();
  const { t } = useLanguage();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAdminButton, setShowAdminButton] = useState(false);
  const [keysPressed, setKeysPressed] = useState<Set<string>>(new Set());

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      setKeysPressed(prev => new Set(prev).add(event.key.toLowerCase()));
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      setKeysPressed(prev => {
        const newSet = new Set(prev);
        newSet.delete(event.key.toLowerCase());
        return newSet;
      });
    };
    const handleVisibilityChange = () => {
      setKeysPressed(new Set());
    };
    const checkAdminKeys = () => {
      const hasQ = keysPressed.has('q');
      const hasU = keysPressed.has('ü');
      if (hasQ && hasU) {
        setShowAdminButton(true);
      }
    };
    checkAdminKeys();
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [keysPressed]);

  return (
    <>
      <nav className="bg-black/90 backdrop-blur-md border-b border-cyan-400/30 relative z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <Cpu className="h-8 w-8 text-cyan-400" />
              <div className="flex flex-col">
                <h1 className="text-xl font-bold text-cyan-400 cyber-glow font-mono">BOTLAND</h1>
                <p className="text-xs text-cyan-300 font-mono">DRAINER, BOTS AND LANDING PAGES</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <a href="#products" className="text-cyan-300 hover:text-cyan-400 transition-colors font-mono">
                {t('nav.catalog')}
              </a>
              
              <LanguageSelector />
              
              {showAdminButton && (
                <Button
                  onClick={onAdminClick}
                  variant="ghost"
                  size="sm"
                  className="text-red-400 hover:text-red-300 font-mono"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  {t('nav.admin')}
                </Button>
              )}

              <Button
                onClick={() => setIsCartOpen(true)}
                variant="outline"
                size="sm"
                className="relative cyber-button-outline"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                {t('nav.cart')}
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-cyan-400 text-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                variant="ghost"
                size="sm"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5 text-cyan-300" />
                ) : (
                  <Menu className="h-5 w-5 text-cyan-300" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-cyan-400/30 py-4">
              <div className="flex flex-col space-y-4">
                <a href="#products" className="text-cyan-300 hover:text-cyan-400 font-mono">
                  {t('nav.catalog')}
                </a>
                
                <LanguageSelector />
                
                {showAdminButton && (
                  <Button
                    onClick={onAdminClick}
                    variant="ghost"
                    size="sm"
                    className="text-red-400 hover:text-red-300 justify-start font-mono"
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    {t('nav.admin')}
                  </Button>
                )}

                <Button
                  onClick={() => setIsCartOpen(true)}
                  variant="outline"
                  size="sm"
                  className="relative cyber-button-outline justify-start"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  {t('nav.cart')} ({totalItems})
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;
