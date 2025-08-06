import React from 'react';

const FieldInformation = ({data}) => {
  console.log(data)
  return (
    <div className="mt-2">
      <fieldset>
        <dl className="grid grid-cols-2 gap-x-0 gap-y-1 text-[10px] mt-3">
          <dt className="font-semibold text-gray-800">Create Date:</dt>
          <dd className="text-gray-600">{data?.createdDate}</dd>

          <dt className="font-semibold text-gray-800">Created By:</dt>
          <dd className="text-gray-600">{data?.createdByName}</dd>

          <dt className="font-semibold text-gray-800">Update Date:</dt>
          <dd className="text-gray-600">{data?.updatedDate}</dd>

          <dt className="font-semibold text-gray-800">Updated By:</dt>
          <dd className="text-gray-600">Rajeev Sharma</dd>
        </dl>
      </fieldset>
    </div>
  );
};

export default FieldInformation;
