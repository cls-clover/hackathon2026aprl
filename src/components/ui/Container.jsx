export const Container = ({ children, className = '' }) => {
  return <div className={`max-w-9/10 mx-auto px-4 sm:px-6 w-full ${className}`}>{children}</div>;
};
