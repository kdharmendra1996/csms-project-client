import React, { useState } from 'react';
import { FaPlusCircle } from 'react-icons/fa';
import { DarkModeContext } from '../theme/DarkModeContext';

const Photo = () => {
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [fileInfo, setFileInfo] = useState(null);
 
  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];

    if (file) {
      setPhoto(file);
      setFileInfo({ name: file.name, size: (file.size / 1024).toFixed(2) + ' KB' });

      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);

      await handleUpload(file); // ⬅️ Auto-upload
    }
  };

  const handleUpload = async (file) => {
    setUploading(true);

    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // 👇 Replace this with actual API call if needed
    const formData = new FormData();
    formData.append('photo', file);

    console.log('Uploading:', file.name);

    setUploading(false);
    alert('Upload complete!');
  };

  return (
    <div className="max-w-full mx-auto p-6 bg-white shadow rounded-lg text-center space-y-5">
      {/* <h2 className="text-xl font-bold text-gray-800">Upload Photo</h2> */}

      <input
        type="file"
        accept="image/*"
        id="fileUpload"
        onChange={handlePhotoChange}
        className="hidden"
      />

      <label
        htmlFor="fileUpload"
        className="w-20 h-20 mx-auto flex items-center justify-center bg-green-100 hover:bg-green-200 text-green-600 rounded-full cursor-pointer transition"
        title="Click to upload"
      >
        <FaPlusCircle size={30} />
      </label>

      {fileInfo && (
        <div className="text-sm text-gray-600">
          <p><strong>File:</strong> {fileInfo.name}</p>
          <p><strong>Size:</strong> {fileInfo.size}</p>
        </div>
      )}

      {preview && (
        <div className="flex justify-center">
          <img
            src={preview}
            alt="Preview"
            className="mt-4 max-w-xs max-h-40 rounded shadow border"
          />
        </div>
      )}

      {uploading && (
        <p className="text-green-600 text-xs font-medium">Uploading...</p>
      )}
    </div>
  );
};

export default Photo;
