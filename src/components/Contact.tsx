import React, { useState, useRef, useEffect } from 'react';
import SectionHeading from './SectionHeading';
import Button from './Button';
import { Send, Bot, Loader2, User } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import type { ChatMessage } from '../types';

const Contact: React.FC = () => {
  const [email, setEmail] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello. I am DAI's virtual strategist. Ask me how we can optimize your specific workflow challenges." }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput('');
    setIsTyping(true);

    const response = await getGeminiResponse(userMsg);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsTyping(false);
  };

  return (
    <section id="contact" className="py-24 bg-dai-charcoal relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          subtitle="Audit Your Workflow"
          title="Start Your Transformation"
          align="center"
        />

        <div className="grid lg:grid-cols-2 gap-12 mt-12 max-w-5xl mx-auto">
          
          {/* Traditional Form */}
          <div className="p-8 bg-dai-black border border-white/10 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6">Request a Consultation</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm text-dai-muted mb-2">Work Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-dai-card border border-white/10 p-3 text-white focus:border-dai-blue focus:outline-none transition-colors"
                  placeholder="name@company.com"
                />
              </div>
              <div>
                <label className="block text-sm text-dai-muted mb-2">Primary Challenge</label>
                <select className="w-full bg-dai-card border border-white/10 p-3 text-white focus:border-dai-blue focus:outline-none transition-colors">
                    <option>Workflow Bottlenecks</option>
                    <option>Employee Engagement</option>
                    <option>Data Silos</option>
                    <option>Other</option>
                </select>
              </div>
              <Button type="submit" className="w-full">
                Schedule Audit
              </Button>
            </form>
          </div>

          {/* AI Chat Demo */}
          <div className="flex flex-col h-[500px] bg-dai-black border border-dai-blue/20 shadow-[0_0_30px_rgba(0,240,255,0.05)] relative overflow-hidden">
             <div className="absolute inset-0 bg-grid-white/[0.02]" />
             
             {/* Header */}
             <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-dai-card/50 backdrop-blur">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-mono text-dai-blue tracking-wider uppercase">DAI_INTEL_SYSTEM_V3.0</span>
             </div>

             {/* Messages */}
             <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                     {msg.role === 'model' && (
                       <div className="w-8 h-8 bg-dai-blue/10 rounded flex-shrink-0 flex items-center justify-center border border-dai-blue/30">
                         <Bot className="w-4 h-4 text-dai-blue" />
                       </div>
                     )}
                     <div className={`max-w-[80%] p-3 text-sm ${
                       msg.role === 'user' 
                       ? 'bg-white/10 text-white' 
                       : 'bg-dai-card border border-white/5 text-dai-muted'
                     }`}>
                        {msg.text}
                     </div>
                     {msg.role === 'user' && (
                       <div className="w-8 h-8 bg-white/10 rounded flex-shrink-0 flex items-center justify-center">
                         <User className="w-4 h-4 text-white" />
                       </div>
                     )}
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-dai-blue/10 rounded flex-shrink-0 flex items-center justify-center border border-dai-blue/30">
                       <Loader2 className="w-4 h-4 text-dai-blue animate-spin" />
                    </div>
                    <div className="bg-dai-card border border-white/5 p-3 text-sm text-dai-muted flex items-center">
                       Thinking...
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
             </div>

             {/* Input */}
             <form onSubmit={handleChatSubmit} className="p-4 border-t border-white/10 bg-dai-black relative z-10">
               <div className="flex gap-2">
                 <input 
                    type="text" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask DAI about automation..."
                    className="flex-1 bg-dai-card border-none text-white text-sm p-3 focus:ring-1 focus:ring-dai-blue outline-none"
                 />
                 <button type="submit" disabled={isTyping} className="bg-dai-blue text-dai-black px-4 hover:bg-white transition-colors disabled:opacity-50">
                    <Send className="w-4 h-4" />
                 </button>
               </div>
               <p className="text-[10px] text-dai-muted mt-2 text-center">
                  AI uses Gemini Flash. Select Paid Key if prompted.
               </p>
             </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;