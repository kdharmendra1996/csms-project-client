import React from 'react';
import { FaSpinner } from 'react-icons/fa';

const LoadingButton = ({ loading, children, className = '', ...props }) => {
  return (
    <button
      disabled={loading || props.disabled}
      className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition 
        ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white'} 
        ${className}
      `}
      {...props}
    >
      {loading && <FaSpinner className="animate-spin" />}
      {children}
    </button>
  );
};

export default LoadingButton;
