
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Star, Filter, Eye, Cpu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { Product } from '../types/Product';

interface ProductGridProps {
  products: Product[];
}

const ProductGrid = ({ products }: ProductGridProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const { addToCart } = useCart();
  const { t } = useLanguage();

  const filteredProducts = products
    .filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (categoryFilter === 'all' || product.category === categoryFilter)
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <section id="products" className="py-16 px-4 relative overflow-hidden">
      {/* Dystopian background */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/f3f1f7eb-0eed-436f-8e9c-87c13626971a.png" 
          alt="Robot Wasteland" 
          className="w-full h-full object-cover opacity-40" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black/90"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold text-cyan-400 cyber-glow mb-4 font-mono">
            AI CATALOG
          </h2>
          <div className="text-cyan-300 font-mono text-sm animate-pulse">
            [ SCANNING AVAILABLE PRODUCTS... ]
          </div>
        </div>

        {/* Cyber Filters */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Input
                type="text"
                placeholder={t('search.placeholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="cyber-input"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-40 cyber-select">
                <Filter className="h-4 w-4 mr-2 text-cyan-400" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="cyber-dropdown">
                {categories.map(category => (
                  <SelectItem key={category} value={category} className="text-cyan-300">
                    {category === 'all' ? t('filter.allCategories') : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40 cyber-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="cyber-dropdown">
                <SelectItem value="name" className="text-cyan-300">{t('sort.name')}</SelectItem>
                <SelectItem value="price-low" className="text-cyan-300">{t('sort.priceLow')}</SelectItem>
                <SelectItem value="price-high" className="text-cyan-300">{t('sort.priceHigh')}</SelectItem>
                <SelectItem value="rating" className="text-cyan-300">{t('sort.rating')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Cyber Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <Card key={product.id} className="cyber-card cyber-card-hover group">
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 filter contrast-125"
                  />
                  <Badge className="absolute top-2 right-2 cyber-badge">
                    {product.category}
                  </Badge>
                  <div className="absolute top-2 left-2 bg-black/90 px-2 py-1 rounded border border-cyan-400/50">
                    <Cpu className="h-3 w-3 text-cyan-400 inline mr-1" />
                    <span className="text-xs text-cyan-400 font-mono">AI-VERIFIED</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </CardHeader>
              
              <CardContent className="p-6 py-4">
                <CardTitle className="text-lg mb-2 text-cyan-400 cyber-product-title font-mono">
                  {product.name}
                </CardTitle>
                <p className="text-gray-300 text-sm mb-4 font-mono">{product.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-cyan-400 text-cyan-400 mr-1" />
                    <span className="text-sm font-medium text-cyan-400 font-mono">{product.rating}</span>
                    <span className="text-gray-400 text-sm ml-1 font-mono">({product.reviews})</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-cyan-400 cyber-price font-mono">
                      {product.price} BTC
                    </div>
                    <div className="text-xs text-gray-400 font-mono">
                      ≈ ${(product.price * 45000).toLocaleString()}
                    </div>
                  </div>
                </div>
              </CardContent>
              
              <CardFooter className="p-6 pt-0 space-y-2">
                <Link to={`/product/${product.id}`} className="w-full">
                  <Button variant="outline" className="w-full cyber-button-outline font-mono">
                    <Eye className="h-4 w-4 mr-2" />
                    ANALYZE
                  </Button>
                </Link>
                <Button
                  onClick={() => addToCart(product)}
                  className="w-full cyber-button cyber-button-glow font-mono"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  ACQUIRE
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-cyan-400 text-lg font-mono animate-pulse">
              [ NO PRODUCTS MATCH SEARCH CRITERIA ]
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
