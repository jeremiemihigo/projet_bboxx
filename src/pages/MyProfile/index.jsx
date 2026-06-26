// components/UserProfile.jsx
import { Upload } from 'antd';
import ImgCrop from 'antd-img-crop';
import axios from 'axios';
import React from 'react';
import { useSelector } from 'react-redux';
import { config, lien_profile, lien_settings } from 'static/Lien';
import './UserProfile.css';

const UserProfile = () => {
  const user = useSelector((state) => state.user.user);

  const [file, setFile] = React.useState();
  const [preview, setPreview] = React.useState();

  const handleChange = (file) => {
    setFile(file);

    // Création d'un preview
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPreview(reader.result);
    };

    // Retourner false pour empêcher Upload d’envoyer le fichier automatiquement
    return false;
  };

  const displayImage =
    preview || user?.filename
      ? preview || `${lien_profile}/${user.filename}`
      : '/profile.png';
  const handleSave = async () => {
    if (!file) return;
    const response = await axios.post(
      `${lien_settings}/editimageprofile`,
      {
        image: displayImage,
        codeAgent: user.codeAgent,
      },
      config
    );
    if (response.status === 200) {
      window.location.replace('/my_profile');
    }
  };
  return (
    <div className="profile_container">
      <div className="profile-wrapper">
        <div className="profile-card">
          <h2 className="profile-title">Update Profile Picture</h2>

          {/* Avatar Preview */}
          <div className="avatar-group">
            <div className="avatar-container">
              <img src={displayImage} alt="Profile" className="avatar-image" />
            </div>

            <div className="avatar-overlay">Change Photo</div>
          </div>

          {/* Upload */}
          <ImgCrop rotationSlider>
            <Upload
              accept="image/*"
              showUploadList={false}
              beforeUpload={handleChange}
            >
              <button className="select-btn">Select Image</button>
            </Upload>
          </ImgCrop>

          {/* Save Button */}
          <button onClick={handleSave} className="save-btn">
            Save Changes
          </button>
        </div>
      </div>
      {/* <div className="user-card">
        <div className="profile-card">
          <h2 className="profile-title">user informations</h2>

          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vitae
            asperiores sapiente non fugit molestias blanditiis id voluptates.
            Sed aperiam eligendi, pariatur tempore laudantium iste nulla illum
            ipsa ipsam, fuga animi.
          </p>
        </div>
      </div> */}
    </div>
  );
};

export default UserProfile;
