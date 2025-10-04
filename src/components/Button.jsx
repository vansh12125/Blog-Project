

const Button = ({
  type = "button",
  bgColor = "bg-blue-600",
  textColor = "text-white",
  className = "",
  children,
  ...props
}) => {
  return (
    <button
      type={type}
      className={`
        px-5 py-3 rounded-lg font-semibold shadow-md transition-all duration-200 transform
        hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-1 cursor-pointer
        ${bgColor} ${className} ${textColor}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
