import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "px-6 py-3 rounded-none font-medium transition-all duration-300 tracking-wide text-sm flex items-center justify-center gap-2 relative overflow-hidden group";
  
  const variants = {
    primary: "bg-dai-blue text-dai-black hover:bg-white hover:shadow-[0_0_20px_rgba(0,240,255,0.5)]",
    secondary: "bg-dai-card text-dai-blue border border-dai-blue/20 hover:border-dai-blue/50",
    outline: "bg-transparent border border-white/20 text-white hover:bg-white/10"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      )}
    </button>
  );
};

export default Button;