import { Typography } from '@mui/material';
import { message } from 'antd';
import axios from 'axios';
import SimpleBackdrop from 'Control/Backdrop';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { config, lien_settings } from 'static/Lien';
import './style.css';

function VerificationCode() {
  const [code, setCode] = useState('');
  const [load, setLoad] = useState(false);
  const location = useLocation();
  const { state } = location;
  useEffect(() => {
    if (!state) {
      navigation('/confirmation_email');
    }
  }, [state]);

  const handleChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');

    if (value.length <= 6) {
      setCode(value);
    }
  };

  const navigation = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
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

      if (code.length !== 6) {
        successAlert('The code must contain 6 characters.', 'warning');
        return;
      }
      setLoad(true);
      const response = await axios.post(
        `${lien_settings}/receptionCode`,
        {
          code_confirmation: code,
        },
        config
      );
      if (response.status === 200) {
        navigation('/login');
      } else {
        successAlert(response.data, 'warning');
        setLoad(false);
      }
    } catch (error) {
      successAlert(JSON.stringify(error.message), 'warning');
      setLoad(false);
      return;
    }
  };

  return (
    <div className="verification-container">
      {contextHolder}
      <SimpleBackdrop open={load} taille="10rem" title="Please wait..." />
      <div className="verification-card">
        <h1>Account verification</h1>

        <p>
          Enter the 6-digit verification code sent to <strong>{state}</strong>.
        </p>

        <Typography component="p">
          Not your email address?{' '}
          <Typography
            component="span"
            style={{ color: '#1677ff', cursor: 'pointer' }}
            onClick={() => navigation('/confirmation_email')}
          >
            Change it
          </Typography>
        </Typography>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            maxLength={6}
            value={code}
            onChange={handleChange}
            placeholder="000000"
            className="code-input"
          />

          <button type="submit" disabled={code.length !== 6}>
            {load ? 'Please wait...' : 'Check code'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default VerificationCode;
