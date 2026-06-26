import { message } from 'antd';
import axios from 'axios';
import SimpleBackdrop from 'Control/Backdrop';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { lien } from 'static/Lien';
import './style.css';

function ForgetPassword() {
  const [email, setEmail] = useState('');
  const navigation = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [load, setLoad] = useState(false);
  const successAlert = (texte, type) => {
    navigator.clipboard.writeText(texte);
    messageApi.open({
      type: '' + type,
      content: '' + texte,
      duration: 15,
    });
  };
  const location = useLocation();
  const { state } = location;
  useEffect(() => {
    if (!state) {
      navigation('/login');
    }
  }, [state]);

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      setLoad(true);
      const response = await axios.post(`${lien}/resetAdmin`, {
        email,
      });
      if (response.status === 200) {
        navigation('/login', { state: 'mois' });
      } else {
        successAlert(response.data, 'warning');
        setLoad(false);
      }
    } catch (error) {
      successAlert(JSON.stringify(error.message), 'warning');
      setLoad(false);
    }
  };

  return (
    <div className="confirmation-container">
      {contextHolder}
      <SimpleBackdrop open={load} taille="10rem" title="Please wait..." />
      <div className="confirmation-card">
        <h1>Forgotten password</h1>

        <p>
          Please enter your work email address to receive your new password.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Your adresse email"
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

export default ForgetPassword;
