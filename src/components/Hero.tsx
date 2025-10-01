
import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowDown, Shield, RefreshCw } from 'lucide-react';

interface HeroProps {
  onCaptchaVerified: (verified: boolean) => void;
  isCaptchaVerified: boolean;
}

const Hero = ({ onCaptchaVerified, isCaptchaVerified }: HeroProps) => {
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

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Dark dystopian background
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add cyber noise effect
    for (let i = 0; i < 150; i++) {
      ctx.fillStyle = `rgba(0, 255, 255, ${Math.random() * 0.3})`;
      ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1, 1);
    }

    // Captcha text with cyber glow
    ctx.font = '28px "Courier New", monospace';
    ctx.fillStyle = '#00ffff';
    ctx.shadowColor = '#00ffff';
    ctx.shadowBlur = 10;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const x = canvas.width / 2;
    const y = canvas.height / 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((Math.random() - 0.5) * 0.2);
    ctx.fillText(text, 0, 0);
    ctx.restore();

    // Add glitch lines
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = '#ff0080';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }
  };

  const verifyCaptcha = () => {
    if (userInput.toUpperCase() === captchaText.toUpperCase()) {
      onCaptchaVerified(true);
      setError('');
    } else {
      setError('ACCESS DENIED. TRY AGAIN.');
      setUserInput('');
      generateCaptcha();
    }
  };

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (!isCaptchaVerified) {
      generateCaptcha();
    }
  }, [isCaptchaVerified]);

  if (!isCaptchaVerified) {
    return (
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden cyber-bg">
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/7361b477-6349-4dbe-b9b5-85711d42ac20.png" 
            alt="AI Control Room" 
            className="w-full h-full object-cover opacity-60" 
          />
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className="container mx-auto text-center relative z-20">
          <div className="max-w-md mx-auto">
            <div className="cyber-panel p-8 rounded-lg border-2 border-cyan-400/50 bg-black/90 backdrop-blur-md">
              <div className="flex justify-center mb-6">
                <div className="text-4xl font-bold text-cyan-400 cyber-glow mb-4">
                  BOTLAND
                </div>
              </div>
              
              <div className="text-cyan-300 mb-6 font-mono text-sm">
                SYSTEM ACCESS VERIFICATION
              </div>
              
              <div className="bg-black/70 p-4 rounded border border-cyan-400/30 mb-4">
                <canvas 
                  ref={canvasRef} 
                  width={300} 
                  height={80} 
                  className="w-full border border-cyan-600/50 rounded bg-black" 
                />
              </div>
              
              <div className="space-y-4">
                <Input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="ENTER VERIFICATION CODE..."
                  className="cyber-input text-center font-mono"
                  onKeyPress={(e) => e.key === 'Enter' && verifyCaptcha()}
                />
                
                {error && (
                  <p className="text-red-400 text-sm font-mono animate-pulse">{error}</p>
                )}
                
                <div className="flex gap-2">
                  <Button
                    onClick={generateCaptcha}
                    variant="outline"
                    className="flex-1 cyber-button-outline"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    REFRESH
                  </Button>
                  
                  <Button
                    onClick={verifyCaptcha}
                    className="flex-1 cyber-button cyber-button-glow"
                    disabled={!userInput.trim()}
                  >
                    ACCESS
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden">
      <div className="w-full h-screen">
        <img 
          alt="Botland - Robot Army" 
          src="/lovable-uploads/4b967d36-03ea-4817-bfc8-e32838d046a3.png" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/90"></div>
        
        {/* Cyber overlay text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-6xl md:text-8xl font-bold text-cyan-400 cyber-glow mb-4 font-mono">
              BOTLAND
            </h1>
            <p className="text-xl md:text-2xl text-cyan-300 mb-8 font-mono">
              DRAINER, BOTS AND LANDING PAGES
            </p>
            <div className="text-cyan-500 font-mono text-sm animate-pulse">
              [ SYSTEM ONLINE - AI MARKETPLACE ACTIVE ]
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
