import React, { useState } from "react";

const FileInputWithPreview = ({ label, name, onFileSelect }) => {
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    onFileSelect(file); // send to parent
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  return (
    <div className="col-span-1 md:col-span-3">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="flex items-center gap-4">
        <input
          type="file"
          name={name}
          accept="image/*"
          onChange={handleChange}
          className="block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0 file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
        />
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="h-16 w-16 object-cover rounded-md border"
          />
        )}
      </div>
    </div>
  );
};

export default FileInputWithPreview;
