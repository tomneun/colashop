
import React from 'react';
import { Shield, Globe, Zap, Bitcoin, ChevronRight, Cpu, Database, Network } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Footer = () => {
  return (
    <footer className="relative bg-black border-t border-cyan-400/30 mt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/8982f155-2f01-4380-a8d4-134a5e700e95.png" 
          alt="Robot Graveyard" 
          className="w-full h-full object-cover opacity-20" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/70"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-bold text-cyan-400 cyber-glow mb-4 font-mono">
              BOTLAND
            </h3>
            <p className="text-cyan-300 mb-6 font-mono text-sm">
              DRAINER, BOTS AND LANDING PAGES
            </p>
            <div className="space-y-2 text-gray-400 font-mono text-xs">
              <div className="flex items-center">
                <Cpu className="h-4 w-4 mr-2 text-cyan-400" />
                <span>AI-POWERED MARKETPLACE</span>
              </div>
              <div className="flex items-center">
                <Database className="h-4 w-4 mr-2 text-cyan-400" />
                <span>QUANTUM ENCRYPTED TRANSACTIONS</span>
              </div>
              <div className="flex items-center">
                <Network className="h-4 w-4 mr-2 text-cyan-400" />
                <span>NEURAL NETWORK VERIFIED</span>
              </div>
            </div>
          </div>

          {/* System Status */}
          <div>
            <h4 className="text-lg font-semibold text-cyan-400 mb-4 font-mono">SYSTEM STATUS</h4>
            <ul className="space-y-2 text-gray-400 font-mono text-sm">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span>AI CORE: ONLINE</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span>BLOCKCHAIN: ACTIVE</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span>SECURITY: MAXIMUM</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse"></div>
                <span>UPDATES: PENDING</span>
              </li>
            </ul>
          </div>

          {/* Neural Network */}
          <div>
            <h4 className="text-lg font-semibold text-cyan-400 mb-4 font-mono">NEURAL LINKS</h4>
            <ul className="space-y-2 text-gray-400 font-mono text-sm">
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors flex items-center">
                  <ChevronRight className="h-3 w-3 mr-1" />
                  PROTOCOL DOCS
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors flex items-center">
                  <ChevronRight className="h-3 w-3 mr-1" />
                  API ACCESS
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors flex items-center">
                  <ChevronRight className="h-3 w-3 mr-1" />
                  SUPPORT MATRIX
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors flex items-center">
                  <ChevronRight className="h-3 w-3 mr-1" />
                  SECURITY REPORT
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Neural Network Subscription */}
        <div className="mt-12 pt-8 border-t border-cyan-400/30">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-xl font-semibold text-cyan-400 mb-4 font-mono">
              NEURAL NETWORK UPDATES
            </h4>
            <p className="text-gray-400 mb-4 font-mono text-sm">
              SUBSCRIBE TO SYSTEM ALERTS AND PRODUCT UPDATES
            </p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="ENTER NEURAL ID..."
                className="cyber-input font-mono"
              />
              <Button className="cyber-button font-mono">
                SYNC
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-cyan-400/30 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm font-mono">
              © 2024 BOTLAND - ALL PROTOCOLS RESERVED
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-gray-400 text-sm font-mono">
                <Bitcoin className="h-4 w-4 mr-1 text-cyan-400" />
                <span>CRYPTO ENABLED</span>
              </div>
              <div className="flex items-center text-gray-400 text-sm font-mono">
                <Shield className="h-4 w-4 mr-1 text-cyan-400" />
                <span>QUANTUM SECURED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
