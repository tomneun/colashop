
import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Shield } from 'lucide-react';

interface PaymentPageProps {
  totalAmount: number;
  selectedCrypto: string;
  currentCrypto: {
    code: string;
    name: string;
    multiplier: number;
    address: string;
  };
  handlePaymentConfirm: () => void;
  setShowPayment: (show: boolean) => void;
}

const PaymentPage = ({
  totalAmount,
  selectedCrypto,
  currentCrypto,
  handlePaymentConfirm,
  setShowPayment
}: PaymentPageProps) => {
  const generateQRCode = (address: string, amount: number, crypto: string) => {
    const qrText = `${crypto.toLowerCase()}:${address}?amount=${amount.toFixed(8)}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrText)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900/20">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="vintage-card p-8 rounded-lg cigar-border leather-texture text-center">
            <h2 className="text-2xl font-bold text-white mb-6">Zahlung erforderlich</h2>
            
            <div className="bg-gray-800 p-6 rounded-lg mb-6">
              <h3 className="text-lg font-bold text-white mb-4">
                Senden Sie {totalAmount.toFixed(8)} {selectedCrypto}
              </h3>
              
              <div className="flex justify-center mb-4">
                <img
                  src={generateQRCode(currentCrypto.address, totalAmount, selectedCrypto)}
                  alt="QR Code"
                  className="border border-gray-600 rounded"
                />
              </div>
              
              <div className="space-y-3">
                <div>
                  <Label className="text-gray-300">Wallet-Adresse:</Label>
                  <div className="bg-gray-900 p-3 rounded border border-gray-600">
                    <code className="text-green-400 text-sm break-all">
                      {currentCrypto.address}
                    </code>
                  </div>
                </div>
                
                <div>
                  <Label className="text-gray-300">Betrag:</Label>
                  <div className="bg-gray-900 p-3 rounded border border-gray-600">
                    <code className="text-green-400 text-lg font-bold">
                      {totalAmount.toFixed(8)} {selectedCrypto}
                    </code>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-gray-400 text-sm">
                Scannen Sie den QR-Code oder kopieren Sie die Wallet-Adresse, 
                um die Zahlung von Ihrer {currentCrypto.name}-Wallet zu senden.
              </p>
              
              <Button
                onClick={handlePaymentConfirm}
                className="w-full mafia-glow bg-gradient-to-r from-green-800 to-green-600 hover:from-green-900 hover:to-green-700 text-white font-bold py-3"
              >
                <Shield className="h-4 w-4 mr-2" />
                PAID - Zahlung bestätigen
              </Button>
              
              <Button
                onClick={() => setShowPayment(false)}
                variant="outline"
                className="w-full cigar-border text-gray-300"
              >
                Zurück zum Checkout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
