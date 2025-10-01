
import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, RefreshCw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface CaptchaProps {
  onVerified: () => void;
}

const Captcha = ({ onVerified }: CaptchaProps) => {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [captchaText, setCaptchaText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [error, setError] = useState('');

  const generateCaptcha = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setCaptchaText(result);
    drawCaptcha(result);
  };

  const drawCaptcha = (text: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add noise
    for (let i = 0; i < 100; i++) {
      ctx.fillStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.1)`;
      ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 2, 2);
    }

    // Draw text
    ctx.font = '30px Arial';
    ctx.fillStyle = '#00ff9f';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Add rotation and distortion
    const x = canvas.width / 2;
    const y = canvas.height / 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((Math.random() - 0.5) * 0.3);
    ctx.fillText(text, 0, 0);
    ctx.restore();

    // Add lines
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = '#ff6b35';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }
  };

  const verifyCaptcha = () => {
    if (userInput.toUpperCase() === captchaText.toUpperCase()) {
      onVerified();
    } else {
      setError(t('captcha.error'));
      setUserInput('');
      generateCaptcha();
    }
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-gray-800/90 border-orange-500/30 shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Shield className="h-12 w-12 text-green-400" />
          </div>
          <CardTitle className="text-2xl font-bold text-green-400 font-['Orbitron']">
            {t('captcha.title')}
          </CardTitle>
          <p className="text-gray-300">{t('captcha.subtitle')}</p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="bg-black/50 p-4 rounded-lg border border-orange-500/20">
            <canvas
              ref={canvasRef}
              width={250}
              height={80}
              className="w-full border border-gray-600 rounded"
            />
          </div>
          
          <div className="space-y-4">
            <Input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder={t('captcha.placeholder')}
              className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              onKeyPress={(e) => e.key === 'Enter' && verifyCaptcha()}
            />
            
            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}
            
            <div className="flex gap-2">
              <Button
                onClick={generateCaptcha}
                variant="outline"
                className="flex-1 border-orange-500 text-orange-400 hover:bg-orange-500/20"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                {t('captcha.new')}
              </Button>
              
              <Button
                onClick={verifyCaptcha}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                disabled={!userInput.trim()}
              >
                {t('captcha.verify')}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Captcha;
