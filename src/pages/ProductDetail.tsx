
import React from 'react';
import ProductDetailComponent from '../components/ProductDetail';
import Navbar from '../components/Navbar';
import { useProducts } from '../context/ProductContext';

const ProductDetail = () => {
  const { products } = useProducts();

  return (
    <>
      <Navbar onAdminClick={() => {}} />
      <ProductDetailComponent products={products} />
    </>
  );
};

export default ProductDetail;
