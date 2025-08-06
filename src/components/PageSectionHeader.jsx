import React from 'react';
import Breadcrumb from './Breadcrumb';


const PageSectionHeader = ({
  paths = [],
  icon: Icon,
  title,
  actions = null,
  className = '',
}) => {
  return (
    <div className={`mt-8 ${className}`}>
      {paths.length > 0 && <Breadcrumb paths={paths} />}

      <div className="flex justify-between mb-6 mt-6">
        <div className="flex items-center t-1 gap-2">
          {Icon && <Icon size={18} />}
          <h3 className="font-extrabold text-[18px] t-1">{title}</h3>
        </div>

        {actions && <div className="flex gap-4">{actions}</div>}
      </div>
    </div>
  );
};

export default PageSectionHeader;
