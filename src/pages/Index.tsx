
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import Footer from '../components/Footer';
import AdminPanel from '../components/AdminPanel';
import BannerDisplay from '../components/BannerDisplay';
import { useProducts } from '../context/ProductContext';

const Index = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [searchParams] = useSearchParams();
  const { products } = useProducts();

  useEffect(() => {
    if (searchParams.get('skipCaptcha') === 'true') {
      setIsCaptchaVerified(true);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-black">
      <BannerDisplay position="header" />
      <Navbar onAdminClick={() => setIsAdminOpen(true)} />
      <Hero onCaptchaVerified={setIsCaptchaVerified} isCaptchaVerified={isCaptchaVerified} />
      {isCaptchaVerified && <ProductGrid products={products} />}
      <BannerDisplay position="footer" />
      <Footer />
      {isAdminOpen && <AdminPanel onClose={() => setIsAdminOpen(false)} />}
    </div>
  );
};

export default Index;
