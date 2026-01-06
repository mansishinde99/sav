export const Button = ({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  className = '',
  href,
}) => {
  const baseClasses = 'px-6 py-3 text-base font-semibold border-none rounded cursor-pointer transition-all duration-300 ease-in-out no-underline inline-block text-center md:px-5 md:py-2.5 md:text-sm';
  
  const variantClasses = {
    primary: 'bg-[#2563eb] text-white hover:bg-[#1d4ed8] hover:-translate-y-0.5',
    secondary: 'bg-[#334155] text-white hover:bg-[#475569]',
    outline: 'bg-transparent text-white border-2 border-white hover:bg-white hover:text-black',
  };

  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={buttonClasses}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={buttonClasses}>
      {children}
    </button>
  );
};

