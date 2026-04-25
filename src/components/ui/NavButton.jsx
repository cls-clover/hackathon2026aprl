import { NavLink } from 'react-router-dom';

export const NavButton = ({ to, onClick, children }) => {
  const baseStyles =
    'px-12 py-2 rounded-full text-md font-medium cursor-pointer transition-all duration-300';
  const activeStyles = 'bg-[#FAEBD7] text-[#222222] shadow-md';
  const inactiveStyles = 'bg-[#FFC870] text-[#222222] hover:bg-[#FAEBD7]/90';

  // Если передали onClick (для кнопки "Назад")
  if (onClick) {
    return (
      <button onClick={onClick} className={`${baseStyles} ${inactiveStyles}`}>
        {children}
      </button>
    );
  }

  // Если передали to (для навигации)
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `${baseStyles} ${isActive ? activeStyles : inactiveStyles}`}
    >
      {children}
    </NavLink>
  );
};
