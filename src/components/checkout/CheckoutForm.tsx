
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Lock, MapPin, QrCode, Shield } from 'lucide-react';

interface CheckoutFormProps {
  selectedCrypto: string;
  setSelectedCrypto: (crypto: string) => void;
  formData: {
    email: string;
    cryptoAddress: string;
    deliveryAddress: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isProcessing: boolean;
  cryptoOptions: Array<{
    code: string;
    name: string;
    multiplier: number;
    address: string;
  }>;
  totalAmount: number;
}

const CheckoutForm = ({
  selectedCrypto,
  setSelectedCrypto,
  formData,
  handleInputChange,
  handleSubmit,
  isProcessing,
  cryptoOptions,
  totalAmount
}: CheckoutFormProps) => {
  const currentCrypto = cryptoOptions.find(c => c.code === selectedCrypto)!;

  return (
    <div className="vintage-card p-6 rounded-lg cigar-border leather-texture">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center">
        <Lock className="h-5 w-5 mr-2 text-gold-accent" />
        Payment Details
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="cryptocurrency" className="text-gray-300">Kryptowährung wählen</Label>
          <select
            value={selectedCrypto}
            onChange={(e) => setSelectedCrypto(e.target.value)}
            className="w-full vintage-card cigar-border text-white bg-black/50 rounded-md px-3 py-2"
          >
            {cryptoOptions.map((crypto) => (
              <option key={crypto.code} value={crypto.code}>
                {crypto.name} ({crypto.code})
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="email" className="text-gray-300">Contact Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="vintage-card cigar-border text-white bg-black/50"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <Label htmlFor="cryptoAddress" className="text-gray-300">
            Ihre {currentCrypto.name} Adresse
          </Label>
          <Input
            id="cryptoAddress"
            name="cryptoAddress"
            type="text"
            value={formData.cryptoAddress}
            onChange={handleInputChange}
            required
            className="vintage-card cigar-border text-white bg-black/50"
            placeholder={`Ihre ${currentCrypto.name} Wallet-Adresse`}
          />
          <p className="text-gray-400 text-sm mt-1">
            Hier erhalten Sie eventuelle Rückzahlungen
          </p>
        </div>

        <div>
          <Label htmlFor="deliveryAddress" className="text-gray-300 flex items-center">
            <MapPin className="h-4 w-4 mr-2" />
            Lieferadresse
          </Label>
          <Textarea
            id="deliveryAddress"
            name="deliveryAddress"
            value={formData.deliveryAddress}
            onChange={handleInputChange}
            required
            rows={10}
            className="vintage-card cigar-border text-white bg-black/50 resize-none"
            placeholder="Bitte geben Sie Ihre vollständige Lieferadresse ein:&#10;&#10;Name:&#10;Straße und Hausnummer:&#10;Postleitzahl und Stadt:&#10;Land:&#10;&#10;Zusätzliche Hinweise:"
          />
          <p className="text-gray-400 text-sm mt-2">
            Bitte geben Sie Ihre vollständige Adresse für die sichere Lieferung an.
          </p>
        </div>

        <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4">
          <p className="text-yellow-400 text-sm">
            <Shield className="h-4 w-4 inline mr-2" />
            Nach dem Klick werden Ihnen die Zahlungsdetails angezeigt. Sie erhalten eine Bestätigung per E-Mail.
          </p>
        </div>

        <Button
          type="submit"
          disabled={isProcessing}
          className="w-full mafia-glow bg-gradient-to-r from-red-800 to-red-600 hover:from-red-900 hover:to-red-700 text-white font-bold py-3"
        >
          <QrCode className="h-4 w-4 mr-2" />
          ZUR ZAHLUNG - {totalAmount.toFixed(8)} {selectedCrypto}
        </Button>
      </form>
    </div>
  );
};

export default CheckoutForm;
