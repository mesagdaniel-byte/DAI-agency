import React from 'react';
import SectionHeading from './SectionHeading';
import { Users, Workflow, BrainCircuit, ArrowUpRight } from 'lucide-react';
import type { ServiceCardProps } from '../types';

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon }) => (
  <div className="group relative p-8 bg-dai-card border border-white/5 hover:border-dai-blue/50 transition-all duration-500 overflow-hidden">
    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <ArrowUpRight className="text-dai-blue w-6 h-6" />
    </div>
    
    <div className="mb-6 relative">
      <div className="w-14 h-14 bg-dai-charcoal border border-white/10 rounded-none flex items-center justify-center group-hover:bg-dai-blue/10 group-hover:border-dai-blue/30 transition-colors duration-500">
        <div className="text-dai-muted group-hover:text-dai-blue transition-colors duration-500">
          {icon}
        </div>
      </div>
    </div>
    
    <h3 className="text-xl font-bold text-white mb-3 group-hover:translate-x-2 transition-transform duration-300">
      {title}
    </h3>
    <p className="text-dai-muted leading-relaxed text-sm">
      {description}
    </p>

    <div className="absolute bottom-0 left-0 w-0 h-1 bg-dai-blue group-hover:w-full transition-all duration-700 ease-out" />
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      title: "People Analytics",
      description: "We decode employee engagement using advanced Python clustering algorithms. Move beyond simple surveys to understand the hidden dynamics of your workforce.",
      icon: <Users className="w-7 h-7" />
    },
    {
      title: "Workflow Automation",
      description: "Custom n8n and Python workflows designed to eliminate repetitive administrative tasks. We identify bottlenecks and deploy silent, efficient automation.",
      icon: <Workflow className="w-7 h-7" />
    },
    {
      title: "Intelligent Systems",
      description: "Implementation of RAG (Retrieval-Augmented Generation) for internal knowledge bases. Turn your company's documentation into an active, intelligent partner.",
      icon: <BrainCircuit className="w-7 h-7" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-dai-black relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          subtitle="Trojan Horse Capabilities"
          title="The Core Systems"
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;