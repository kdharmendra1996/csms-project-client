import React from 'react';
import Breadcrumb from './Breadcrumb';

const PageHeader = ({ icon: Icon, title, paths = [] }) => {
  return (
    <div className="mb-6">
      {paths?.length > 0 && <Breadcrumb paths={paths} />}

      <div
        className={`mt-8 mb-8 ${
          Icon ? 'flex items-center gap-2' : ''
        }`}
      >
        {Icon && <Icon size={20} />}
        <h3 className="font-bold text-lg t-1 capitalize">{title}</h3>
      </div>
    </div>
  );
};

export default PageHeader;
