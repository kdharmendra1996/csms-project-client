const AuthLayout = ({ children }) => {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full h-full flex items-center justify-center">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
