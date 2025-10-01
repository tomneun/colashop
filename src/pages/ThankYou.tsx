
import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle, Home, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ThankYou = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900/20">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="vintage-card p-8 rounded-lg cigar-border leather-texture">
            <div className="flex justify-center mb-6">
              <CheckCircle className="h-20 w-20 text-green-500" />
            </div>
            
            <h1 className="text-4xl font-bold text-white mb-4 family-script">
              Vielen Dank!
            </h1>
            
            <h2 className="text-2xl font-bold blood-red mb-6">
              Ihre Bestellung wurde erfolgreich aufgegeben
            </h2>
            
            <div className="bg-green-900/20 border border-green-600/30 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-center mb-4">
                <Package className="h-6 w-6 text-green-400 mr-2" />
                <span className="text-green-400 font-semibold">Bestellbestätigung</span>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                Ihre Bestellung wird bearbeitet und Sie erhalten in Kürze eine Bestätigungs-E-Mail 
                mit allen Details zur Lieferung und den nächsten Schritten.
              </p>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-400">
                Bei Fragen können Sie sich jederzeit an unser Team wenden.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate('/')}
                  className="mafia-glow bg-gradient-to-r from-red-800 to-red-600 hover:from-red-900 hover:to-red-700"
                >
                  <Home className="h-4 w-4 mr-2" />
                  Zurück zur Famiglia
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
