import { Save } from '@mui/icons-material';
import { Button, TextField } from '@mui/material';
import { message } from 'antd';
import axios from 'axios';
import React from 'react';
import { config, lien_intervention } from 'static/Lien';

function NonConforme({ ticket, codeAgent }) {
  const [texte, setTexte] = React.useState('');
  const [load, setLoad] = React.useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const success = (texte, type) => {
    navigator.clipboard.writeText(texte);
    messageApi.open({
      type: '' + type,
      content: '' + texte,
      duration: 2,
    });
  };
  const sendData = async () => {
    try {
      setLoad(true);
      //je cherche les questions ayant des condition
      const response = await axios.post(
        `${lien_intervention}/checkingCallCenter`,
        {
          ticket: ticket,
          commentaire: texte,
          codeAgent,
          statut: 'NON_CONFORME',
        },
        config
      );
      if (response.status === 200) {
        success('Done', 'success');
        setLoad(false);
        setTexte('');
      } else {
        success(response.data, 'success');
        setLoad(false);
        setTexte('');
      }
    } catch (error) {
      success(JSON.stringify(error), 'success');
      setLoad(false);
    } finally {
      setLoad(false);
    }
  };
  return (
    <div style={{ minWidth: '30rem', padding: '10px' }}>
      {contextHolder}
      <TextField
        name="nonconforme"
        value={texte}
        size="large"
        onChange={(event) => setTexte(event.target.value)}
        fullWidth
        label="Commentaire"
        multiline
      />
      <Button
        color="error"
        fullWidth
        variant="contained"
        disabled={load}
        onClick={() => sendData()}
        sx={{ marginTop: '10px' }}
      >
        <Save fontSize="small" sx={{ marginRight: '10px' }} /> Save
      </Button>
    </div>
  );
}

export default NonConforme;
