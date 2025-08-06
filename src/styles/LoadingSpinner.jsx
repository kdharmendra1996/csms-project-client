// components/LoadingSpinner.jsx
import React from "react";

const LoadingSpinner = ({ message = "Loading..." }) => {
  return (
    <div role="status" className="flex justify-center items-center mt-4 w-full">
      <svg
        className="w-5 h-5 text-gray-200 animate-spin fill-green-600"
        viewBox="0 0 100 101"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="currentColor"
          strokeWidth="10"
          className="opacity-25"
        />
        <path
          d="M50 5a45 45 0 1 1-45 45"
          stroke="currentFill"
          strokeWidth="10"
          strokeLinecap="round"
          className="opacity-75"
        />
      </svg>
      <span className="ml-3 text-sm text-gray-500 dark:text-gray-300">
        {message}
      </span>
    </div>
  );
};

export default LoadingSpinner;
