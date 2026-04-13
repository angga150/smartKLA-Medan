import React from "react";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  icon,
  isLoading = false,
  disabled = false,
  onClick,
  className = "",
  ...props
}) => {
  const variants = {
    primary:
      "bg-gradient-to-r from-green-600 to-teal-600 text-white hover:shadow-lg",
    secondary:
      "bg-white/10 border border-white/20 text-white hover:bg-white/20",
    danger: "bg-red-600 text-white hover:bg-red-700",
    outline: "border-2 border-green-600 text-green-600 hover:bg-green-50",
    ghost: "text-white/70 hover:text-white hover:bg-white/10",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm rounded-lg",
    md: "px-4 py-2 rounded-lg",
    lg: "px-6 py-3 rounded-xl text-lg",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`flex items-center justify-center gap-2 font-semibold transition-all duration-200 
        ${variants[variant]} ${sizes[size]} 
        ${disabled ? "opacity-50 cursor-not-allowed" : "hover:scale-105"} 
        ${className}`}
      {...props}
    >
      {isLoading ? (
        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
      ) : (
        icon && <span>{icon}</span>
      )}
      {children}
    </button>
  );
};

export default Button;
