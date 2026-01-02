import React from 'react';
import { Cpu, Linkedin, Twitter, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dai-black border-t border-white/10 py-12 text-sm">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <Cpu className="text-dai-blue w-6 h-6" />
            <span className="text-xl font-bold tracking-tighter text-white">DAI</span>
          </div>

          <div className="text-dai-muted text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Daniel AI Agency. All rights reserved.</p>
            <p className="mt-1"> Indonesia &bull; East Java &bull; Cloud</p>
          </div>

          <div className="flex gap-4">
             <a href="#" className="text-dai-muted hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
             <a href="#" className="text-dai-muted hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
             <a href="#" className="text-dai-muted hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;