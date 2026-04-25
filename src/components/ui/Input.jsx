export const Input = ({ label, placeholder, name, value, onChange, type = 'text', icon }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-[#FFC870] text-xs ml-4 mb-1">{label}</label>}
      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-4 w-8 h-8 rounded-full overflow-hidden border border-[#FFC870]/50 flex items-center justify-center bg-blue-500/20">
            <img src={icon} alt="icon" className="w-full h-full object-cover" />
          </div>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full bg-transparent border border-[#FFC870] rounded-full py-3 text-[#FAEBD7] placeholder:text-[#FFC870]/30 outline-none focus:bg-[#FFC870]/5 transition-all ${icon ? 'pl-16' : 'px-6'}`}
        />
      </div>
    </div>
  );
};
