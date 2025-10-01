
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900/20">
      <Navbar onAdminClick={() => {}} />
      
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/d3db33cd-9708-4da4-8985-0b5eeb70b22e.png" 
            alt="Snoepwinkel Rotterdam" 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-black/75"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-white text-center">
              CONTACT
            </h1>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-black/50 p-6 rounded-lg border border-orange-500/30">
                <h2 className="text-2xl font-bold text-orange-400 mb-6">Neem Contact Op</h2>
                
                <form className="space-y-4">
                  <Input
                    type="text"
                    placeholder="Naam"
                    className="bg-gray-800 border-orange-500/30 text-white placeholder-gray-400"
                  />
                  
                  <Input
                    type="email"
                    placeholder="Email"
                    className="bg-gray-800 border-orange-500/30 text-white placeholder-gray-400"
                  />
                  
                  <Input
                    type="text"
                    placeholder="Onderwerp"
                    className="bg-gray-800 border-orange-500/30 text-white placeholder-gray-400"
                  />
                  
                  <Textarea
                    placeholder="Bericht"
                    className="bg-gray-800 border-orange-500/30 text-white placeholder-gray-400 min-h-[120px]"
                  />
                  
                  <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold">
                    VERSTUUR BERICHT
                  </Button>
                </form>
              </div>
              
              <div className="bg-black/50 p-6 rounded-lg border border-orange-500/30">
                <h2 className="text-2xl font-bold text-orange-400 mb-6">Informatie</h2>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Locatie</h3>
                    <p className="text-gray-300">Rotterdam, Nederland</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Openingstijden</h3>
                    <p className="text-gray-300">24/7 Online beschikbaar</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Response Tijd</h3>
                    <p className="text-gray-300">Binnen 24 uur</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Discrete Service</h3>
                    <p className="text-gray-300">Volledige privacy gegarandeerd</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Contact;
