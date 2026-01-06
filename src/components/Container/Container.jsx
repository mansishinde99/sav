const maxWidthClasses = {
  sm: 'max-w-2xl',
  md: 'max-w-3xl',
  lg: 'max-w-4xl',
  xl: 'max-w-7xl',
  full: 'max-w-full',
};

export const Container = ({
  children,
  className = '',
  maxWidth = 'xl',
}) => {
  const containerClasses = `w-full mx-auto px-5 md:px-4 ${maxWidthClasses[maxWidth]} ${className}`.trim();

  return <div className={containerClasses}>{children}</div>;
};

