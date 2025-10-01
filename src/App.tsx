
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { LanguageProvider } from "./context/LanguageContext";
import { ProductProvider } from "./context/ProductContext";
import { VideoLibraryProvider } from "./context/VideoLibraryContext";
import { BannerProvider } from "./context/BannerContext";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CheckoutPage from "./components/CheckoutPage";
import ThankYou from "./pages/ThankYou";
import NotFound from "./pages/NotFound";
import ProductDetail from "./pages/ProductDetail";
import SessionMessenger from "./components/SessionMessenger";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <BannerProvider>
          <VideoLibraryProvider>
            <ProductProvider>
              <CartProvider>
                <Toaster />
                <Sonner />
                <BrowserRouter>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/thank-you" element={<ThankYou />} />
                    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                  <SessionMessenger />
                </BrowserRouter>
              </CartProvider>
            </ProductProvider>
          </VideoLibraryProvider>
        </BannerProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
