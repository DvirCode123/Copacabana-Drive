import React, { useState } from 'react';
import defaultUserImg from '../../assets/user_default.jpg';
import Upload from './Upload';
import "./sign.css"


const ProfilePic = ({ onFileSelect }) => {
  const [imgPreview, setImgPreview] = useState(defaultUserImg);


  const handleUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImgPreview(url);

      onFileSelect(file);
    }
  };

  return (

    <div className="profile-wrapper position-relative d-inline-block mb-4 d-flex justify-content-center align-items-center">

      <img 
        src={imgPreview} 
        alt="User Profile" 
        className="profile-pic"
      />

      <Upload/>

      <input 
        id="profile-upload-input"
        type="file" 
        accept="image/*" 
        className="d-none" 
        onChange={handleUpload} 
      />
    </div>
  );
};

export default ProfilePic;