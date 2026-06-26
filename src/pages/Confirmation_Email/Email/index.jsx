import { message } from 'antd';
import axios from 'axios';
import SimpleBackdrop from 'Control/Backdrop';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { config, lien_settings } from 'static/Lien';
import './style.css';

function EmailConfirmation() {
  const [email, setEmail] = useState('');
  const navigation = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const user = useSelector((state) => state.user);
  const [load, setLoad] = useState(false);
  const successAlert = (texte, type) => {
    navigator.clipboard.writeText(texte);
    messageApi.open({
      type: '' + type,
      content: '' + texte,
      duration: 15,
    });
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      setLoad(true);
      const response = await axios.post(
        `${lien_settings}/envoiecode`,
        {
          email,
        },
        config
      );
      if (response.status === 200) {
        navigation('/confirmation_code', { state: email });
      } else {
        successAlert(response.data, 'warning');
        setLoad(false);
      }
    } catch (error) {
      successAlert(JSON.stringify(error.message), 'warning');
      setLoad(false);
    }
  };
  React.useEffect(() => {
    if (user.user && Array.isArray(user.user) && user.readUser !== 'pending') {
      navigation('/login');
    }
  }, [user]);

  return (
    <div className="confirmation-container">
      {contextHolder}
      <SimpleBackdrop open={load} taille="10rem" title="Please wait..." />
      <div className="confirmation-card">
        <h1>Account Confirmation</h1>

        <p>
          Please enter your work email address to receive your confirmation
          code.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Votre adresse email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" className="primary-btn">
            Send code
          </button>
        </form>
      </div>
    </div>
  );
}

export default EmailConfirmation;
