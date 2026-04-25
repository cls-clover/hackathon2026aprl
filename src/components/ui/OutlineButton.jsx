export const OutlineButton = ({ onClick, children, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-3 rounded-2xl border border-[#FFC870] text-[#FAEBD7] text-sm font-medium transition-all duration-300 cursor-pointer hover:bg-[#FFC870]/10 hover:shadow-[0_0_15px_rgba(255,200,112,0.2)] ${className}`}
    >
      {children}
    </button>
  );
};
