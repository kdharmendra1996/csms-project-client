import React from 'react';

const DashboardFooter = () => {
  return (
    <footer className="bg-white text-gray-600 border-t border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
        <span>&copy; {new Date().getFullYear()} YourBrand. All rights reserved.</span>
        <span className="text-gray-400">Dashboard Panel</span>
      </div>
    </footer>
  );
};

export default DashboardFooter;
