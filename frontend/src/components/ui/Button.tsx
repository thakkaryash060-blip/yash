// components/ui/Button.tsx

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "whatsapp" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}) => {
  const baseStyles = "font-semibold rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-[#2d5f3f] text-white hover:bg-[#234a32] hover:shadow-lg hover:shadow-[#2d5f3f]/30",
    secondary: "bg-[#f5a623] text-white hover:bg-[#d98e1a] hover:shadow-lg hover:shadow-[#f5a623]/30",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#1da851] hover:shadow-lg hover:shadow-[#25D366]/30",
    outline: "border-2 border-[#2d5f3f] text-[#2d5f3f] hover:bg-[#2d5f3f] hover:text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};