const Button = ({ icon, label, rightIcon, count }) => {
  return (
    <button
      className="
        relative flex items-center 
        bg-black text-white text-[18px] font-medium font-inter
        px-[30px] py-[14px] rounded-[8px] 
        border border-transparent 
        cursor-pointer overflow-hidden
        transition-all duration-500 ease-in-out 
        hover:border-white
        group
      "
    >
      {icon && <span className="mr-2">{icon}</span>}
      {label && <span>{label}</span>}

      {(rightIcon || count) && (
        <div className="ml-[14px] flex items-baseline">
          {rightIcon && (
            <span className="mr-1 transition-colors duration-300 group-hover:[&>svg>path]:fill-[#ffee2f]">
              {rightIcon}
            </span>
          )}
          {count !== undefined && <span>{count}</span>}
        </div>
      )}

      <span
        className="
          absolute w-[35px] h-[80px] 
          bg-white/20 skew-x-[-15deg] 
          right-0 translate-x-[250%]
          transition-transform duration-500 ease-out
          group-hover:translate-x-[-500%]
        "
      />
    </button>
  );
};

export default Button;
