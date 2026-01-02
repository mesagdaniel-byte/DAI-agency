import React from 'react';
import Button from './Button';
import { ChevronRight, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-dai-black z-0">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-dai-blue/5 blur-[120px] rounded-full animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-dai-purple/5 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-dai-blue/30 rounded-full bg-dai-blue/10 backdrop-blur-sm">
            <span className="w-2 h-2 bg-dai-blue rounded-full animate-pulse" />
            <span className="text-dai-blue text-xs font-semibold tracking-wider uppercase">System Online</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight animate-glow-pulse">
            Efficiency, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-dai-blue to-dai-purple">
              Scaled.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-dai-muted max-w-lg leading-relaxed border-l-2 border-dai-blue/20 pl-6">
            Bridging the gap between <span className="text-white font-medium">Industrial Psychology</span> and <span className="text-white font-medium">AI Automation</span>. We build systems that understand people.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button onClick={() => window.location.hash = '#contact'}>
              Start Your Transformation
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" onClick={() => window.location.hash = '#services'}>
              Explore Services
            </Button>
          </div>
        </div>

        {/* Abstract Hero Graphic */}
        <div className="hidden md:flex justify-center items-center relative h-[500px]">
          <div className="relative w-full h-full max-w-md">
            {/* Central Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-dai-charcoal to-black border border-dai-blue/30 rounded-xl flex items-center justify-center shadow-[0_0_40px_rgba(0,240,255,0.1)] z-20 animate-float">
               <Zap className="w-12 h-12 text-dai-blue" />
            </div>
            
            {/* Orbiting Elements */}
            {[...Array(3)].map((_, i) => (
              <div 
                key={i}
                className="absolute top-1/2 left-1/2 border border-white/5 rounded-full"
                style={{
                  width: `${(i + 2) * 120}px`,
                  height: `${(i + 2) * 120}px`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            ))}

            {/* Floating Cards */}
            <div className="absolute top-20 right-0 bg-dai-card border border-white/10 p-4 rounded-lg shadow-xl backdrop-blur-md animate-pulse-slow">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-green-500/20 flex items-center justify-center text-green-500 text-xs">98%</div>
                <div>
                  <div className="text-xs text-dai-muted">Optimization</div>
                  <div className="text-sm font-bold text-white">Maximum Efficiency</div>
                </div>
              </div>
            </div>

             <div className="absolute bottom-20 left-0 bg-dai-card border border-white/10 p-4 rounded-lg shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-dai-blue/20 flex items-center justify-center text-dai-blue text-xs">AI</div>
                <div>
                  <div className="text-xs text-dai-muted">Processing</div>
                  <div className="text-sm font-bold text-white">Syncing Minds...</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;