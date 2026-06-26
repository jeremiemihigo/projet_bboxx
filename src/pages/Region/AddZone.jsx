import { Button, TextField } from '@mui/material';
import axios from 'axios';
import LoadingImage from 'Control/Loading';
import DirectionSnackbar from 'Control/SnackBar';
import { useState } from 'react';
import { config, lien } from 'static/Lien';

function AddAgent() {
  const [denomination, setDenomination] = useState('');
  const [load, setLoad] = useState(false);
  const [message, setMessage] = useState('');
  const send = async (e) => {
    e.preventDefault();
    try {
      setLoad(true);
      const response = await axios.post(
        lien + '/postzone',
        { denomination },
        config
      );
      if (response.status === 200) {
        setMessage('Done');
        setLoad(false);
      } else {
        setMessage(JSON.stringify(response.data));
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: '10px', width: '20rem' }}>
      {message !== '' && <DirectionSnackbar message={message} />}
      {load ? (
        <LoadingImage />
      ) : (
        <div style={{ display: 'flex' }}>
          <TextField
            onChange={(e) => {
              e.preventDefault();
              setDenomination(e.target.value);
            }}
            value={denomination}
            label="Dénomination"
            name="etablissement"
            autoComplete="off"
            fullWidth
          />
          <Button
            sx={{ marginLeft: '10px' }}
            variant="contained"
            disabled={load}
            onClick={(e) => send(e)}
          >
            <span style={{ marginLeft: '10px' }}>Enregistrer</span>
          </Button>
        </div>
      )}
    </div>
  );
}

export default AddAgent;
