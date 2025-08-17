function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 shadow-md transition ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;