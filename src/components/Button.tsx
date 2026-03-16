import { ButtonProps } from '../types/index';

export const Button = ({ 
  label, 
  onClick, 
  variant = 'primary', 
  disabled = false, 
  ariaLabel 
}: ButtonProps): JSX.Element => {
  const baseClasses = 'px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-200 focus:outline-none focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed min-w-32';
  
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300 active:bg-blue-800',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-300 active:bg-gray-800',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300 active:bg-red-800'
  };

  const buttonClasses = `${baseClasses} ${variantClasses[variant]}`;

  return (
    <button
      type="button"
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || label}
    >
      {label}
    </button>
  );
};