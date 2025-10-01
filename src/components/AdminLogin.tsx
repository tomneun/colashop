import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Eye, EyeOff, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AdminLoginProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const AdminLogin = ({
  onSuccess,
  onCancel
}: AdminLoginProps) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {
    toast
  } = useToast();

  // Updated admin password
  const ADMIN_PASSWORD = '010FEYENOORD010!';
  const MAX_ATTEMPTS = 3;
  const LOCKOUT_TIME = 30000; // 30 seconds

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) {
      toast({
        title: "Acceso Bloqueado",
        description: "Demasiados intentos fallidos. Intenta más tarde.",
        variant: "destructive"
      });
      return;
    }
    setIsLoading(true);

    // Simulate processing time for security
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (password === ADMIN_PASSWORD) {
      // Store admin session with expiration
      const session = {
        isAdmin: true,
        timestamp: Date.now(),
        expires: Date.now() + 30 * 60 * 1000 // 30 minutes
      };
      localStorage.setItem('adminSession', JSON.stringify(session));
      toast({
        title: "Acceso Autorizado",
        description: "Bienvenido al panel administrativo"
      });
      setPassword('');
      setAttempts(0);
      onSuccess();
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      if (newAttempts >= MAX_ATTEMPTS) {
        setIsLocked(true);
        setTimeout(() => {
          setIsLocked(false);
          setAttempts(0);
        }, LOCKOUT_TIME);
        toast({
          title: "Acceso Bloqueado",
          description: `Demasiados intentos fallidos. Bloqueado por ${LOCKOUT_TIME / 1000} segundos.`,
          variant: "destructive"
        });
      } else {
        toast({
          title: "Credenciales Incorrectas",
          description: `Intento ${newAttempts} de ${MAX_ATTEMPTS}`,
          variant: "destructive"
        });
      }
      setPassword('');
    }
    setIsLoading(false);
  };
  return <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-gray-900 border-red-500/30">
        
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              
              <div className="relative">
                <Input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Ingresa la contraseña..." className="bg-gray-800 border-gray-600 text-white pr-10" disabled={isLocked || isLoading} required />
                <Button type="button" variant="ghost" size="sm" className="absolute right-0 top-0 h-full px-3 text-gray-400 hover:text-white" onClick={() => setShowPassword(!showPassword)} disabled={isLocked || isLoading}>
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {attempts > 0 && !isLocked && <div className="text-orange-400 text-sm text-center">
                Intentos restantes: {MAX_ATTEMPTS - attempts}
              </div>}

            {isLocked && <div className="text-red-400 text-sm text-center bg-red-900/20 p-2 rounded">
                ⚠️ Acceso temporalmente bloqueado
              </div>}

            <div className="flex gap-3 pt-2">
              <Button type="submit" className="flex-1 bg-red-600 hover:bg-red-700" disabled={isLocked || isLoading || !password}>
                {isLoading ? "Verificando..." : "ACCEDER"}
              </Button>
              <Button type="button" variant="outline" onClick={onCancel} className="flex-1 border-gray-600 text-gray-300" disabled={isLoading}>
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>;
};
export default AdminLogin;
