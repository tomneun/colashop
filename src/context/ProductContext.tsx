import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '../types/Product';

interface ProductContextType {
  products: Product[];
  updateProducts: (products: Product[]) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

// Default products data
const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Cocaine - High Grade',
    price: 0.05,
    image: '/lovable-uploads/c9bcd939-3a70-45ad-af96-bfd8e05b5dae.png',
    description: 'Top-tier quality imported from South America',
    category: 'Premium',
    rating: 4.9,
    reviews: 347,
    videoUrl: '',
    detailedDescription: 'Our premium cocaine is sourced directly from the finest producers in South America. Each batch undergoes rigorous quality testing to ensure maximum purity and potency. Perfect for discerning customers who demand nothing but the best.',
    specifications: [
      'Purity: 95-98%',
      'Origin: Colombia',
      'Processing: Triple-washed',
      'Packaging: Vacuum-sealed',
      'Weight: Available in 1g, 3.5g, 7g, 14g, 28g'
    ]
  },
  {
    id: '2',
    name: 'White Powder - Special Batch',
    price: 0.095,
    image: '/lovable-uploads/6a508ec5-9743-4b5c-8fdb-a35c49a0eacf.png',
    description: 'Fresh batch from trusted suppliers, perfect consistency',
    category: 'Standard',
    rating: 4.8,
    reviews: 456,
    videoUrl: '',
    detailedDescription: 'Standard quality white powder with consistent texture and reliable effects. Perfect for regular users looking for dependable quality.',
    specifications: ['85% Purity', 'Consistent Quality', 'Fresh Batch', 'Standard Grade']
  },
  {
    id: '3',
    name: 'Energy Pills - Fast Acting',
    price: 0.045,
    image: '/lovable-uploads/320acc57-b0fb-4550-ad90-b43b2e2476ba.png',
    description: 'Concentrated energy supplements, premium quality capsules',
    category: 'Pills',
    rating: 4.7,
    reviews: 189,
    videoUrl: '',
    detailedDescription: 'Fast-acting energy pills designed for immediate effects. Each capsule contains precisely measured doses for consistent results.',
    specifications: ['Fast Acting', 'Measured Doses', 'Quality Capsules', 'Immediate Effects']
  },
  {
    id: '4',
    name: 'Rock Cocaine - Uncut',
    price: 0.150,
    image: '/lovable-uploads/29f9ad48-c31e-45d6-978a-09d3b325a5de.png',
    description: 'Direct from source, unprocessed premium grade material',
    category: 'Premium',
    rating: 4.9,
    reviews: 567,
    videoUrl: '',
    detailedDescription: 'Uncut rock cocaine directly from the source. This premium material maintains its natural crystal structure for maximum potency.',
    specifications: ['Uncut Quality', 'Natural Crystal', 'Direct Source', 'Maximum Potency']
  },
  {
    id: '5',
    name: 'Crystal Clear - Laboratory Grade',
    price: 0.180,
    image: '/lovable-uploads/f02e097e-e75f-4a6a-8bc4-8f79a1f4c9be.png',
    description: 'Highest purity available, perfect crystalline structure',
    category: 'Premium',
    rating: 5.0,
    reviews: 123,
    videoUrl: '',
    detailedDescription: 'Our highest grade product with perfect crystalline structure. Laboratory-grade purity ensures the best possible experience.',
    specifications: ['99% Purity', 'Perfect Crystals', 'Laboratory Grade', 'Premium Quality']
  },
  {
    id: '6',
    name: 'Bulk Package - Wholesale',
    price: 0.200,
    image: '/lovable-uploads/e6c30fd7-aac3-4fc9-9946-44fd6337b9d2.png',
    description: 'Wholesale quantities, perfect for redistribution',
    category: 'Bulk',
    rating: 4.8,
    reviews: 345,
    videoUrl: '',
    detailedDescription: 'Bulk packages designed for wholesale distribution. Each package contains multiple units with consistent quality throughout.',
    specifications: ['Bulk Quantity', 'Wholesale Price', 'Consistent Quality', 'Distribution Ready']
  }
];

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);

  // Load products from localStorage on mount, fallback to defaults
  useEffect(() => {
    const storedProducts = localStorage.getItem('lovable_products');
    if (storedProducts) {
      try {
        const parsedProducts = JSON.parse(storedProducts);
        setProducts(parsedProducts);
        console.log('Loaded products from localStorage:', parsedProducts.length, 'products');
      } catch (error) {
        console.error('Error parsing stored products:', error);
        setProducts(defaultProducts);
      }
    } else {
      console.log('No stored products found, using defaults');
      setProducts(defaultProducts);
    }
  }, []);

  const updateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    // Persist to localStorage
    localStorage.setItem('lovable_products', JSON.stringify(newProducts));
    console.log('Products updated and saved to localStorage:', newProducts.length, 'products');
  };

  return (
    <ProductContext.Provider value={{ products, updateProducts }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
