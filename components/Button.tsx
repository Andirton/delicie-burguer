import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  href?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  href, 
  children, 
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3 rounded-full font-bold text-lg transition-transform hover:-translate-y-1 shadow-lg active:scale-95";
  
  const variants = {
    primary: "bg-burntOrange text-white hover:bg-orange-700 hover:shadow-orange-900/20",
    secondary: "bg-chocolate text-mustard hover:bg-brown-900",
    outline: "border-2 border-chocolate text-chocolate hover:bg-chocolate hover:text-mustard"
  };

  const widthStyles = fullWidth ? "w-full" : "";

  const classes = `${baseStyles} ${variants[variant]} ${widthStyles} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};