import React from 'react';
import SectionHeading from './SectionHeading';
import { Network, Fingerprint, Lightbulb } from 'lucide-react';

const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 bg-dai-charcoal border-y border-white/5 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute right-0 top-0 w-96 h-96 bg-dai-blue/10 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2">
            <SectionHeading 
              subtitle="The Philosophy"
              title="Sync Minds with Machines"
            />
            
            <div className="space-y-8">
              <p className="text-lg text-dai-muted leading-relaxed">
                DAI stands for "Daniel AI," but it also evokes the Japanese concept of "Greatness" (大). We operate at the rare intersection of <span className="text-white font-semibold">Human Psychology</span> and <span className="text-white font-semibold">Technical Precision</span>.
              </p>
              
              <p className="text-lg text-dai-muted leading-relaxed">
                Most dev shops build what you ask for. We build what your organization actually needs. We don't just automate tasks; we optimize for human performance, ensuring that technology amplifies your team rather than replacing it.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="p-4 border border-white/10 bg-dai-black/50">
                  <Fingerprint className="text-dai-blue mb-3 w-6 h-6" />
                  <h4 className="text-white font-bold mb-1">Human Insight</h4>
                  <p className="text-xs text-dai-muted">Psychological profiling & team dynamics.</p>
                </div>
                <div className="p-4 border border-white/10 bg-dai-black/50">
                  <Network className="text-dai-purple mb-3 w-6 h-6" />
                  <h4 className="text-white font-bold mb-1">System Logic</h4>
                  <p className="text-xs text-dai-muted">Robust, scalable architecture.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative aspect-square w-full max-w-md mx-auto">
               {/* Decorative Tech Circle */}
               <div className="absolute inset-0 border-2 border-dashed border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
               <div className="absolute inset-4 border border-dai-blue/20 rounded-full" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2/3 h-2/3 bg-gradient-to-tr from-dai-black to-dai-card rounded-full border border-white/10 flex items-center justify-center relative overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-dai-blue/5 backdrop-blur-sm" />
                    <Lightbulb className="w-16 h-16 text-white relative z-10" />
                    
                    {/* Animated Data streams */}
                    <div className="absolute top-1/2 left-1/2 w-full h-[1px] bg-dai-blue/50 origin-left animate-[spin_3s_linear_infinite]" />
                    <div className="absolute top-1/2 left-1/2 w-full h-[1px] bg-dai-purple/50 origin-left animate-[spin_4s_linear_infinite_reverse]" />
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Philosophy;