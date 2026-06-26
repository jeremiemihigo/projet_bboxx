import { Box, Button, Grid, TextField, Typography } from '@mui/material';
import { message } from 'antd';
import axios from 'axios';
import LoadingImage from 'Control/Loading';
import _ from 'lodash';
import React from 'react';
import { useSelector } from 'react-redux';
import { configfile, lien_intervention } from 'static/Lien';
import './style.css';

function EditResponse({ dataedit, data, loadingData, ticket }) {
  const q = _.filter(data, { id: dataedit.id })[0];
  const user = useSelector((state) => state.user.user);
  const [load, setLoad] = React.useState(false);
  const [initiale, setInitiale] = React.useState();
  const onchangeInput = (event) => {
    const { value, name } = event.target;
    setInitiale({
      ...initiale,
      [name]: value,
    });
  };
  const onchangeMany = (idQuestion, valeur) => {
    const current = initiale[idQuestion];
    if (Array.isArray(current)) {
      setInitiale((prev) => ({
        ...prev,
        [idQuestion]: current.includes(valeur)
          ? current.filter((x) => x !== valeur)
          : [...current, valeur],
      }));
    } else {
      setInitiale((prev) => ({
        ...prev,
        [idQuestion]: [valeur],
      }));
    }
  };
  const handleFileUpload = async (image, id) => {
    if (!image) return;
    try {
      // Taille en MB réelle
      const maxSizeMB = image.size / (1024 * 1024);
      const options = {
        maxSizeMB: maxSizeMB > 1 ? maxSizeMB : 1, // minimum 1MB
        useWebWorker: true,
        initialQuality: 0.8,
      };
      const compressedFile = await imageCompression(image, options);
      setInitiale((prev) => ({
        ...prev,
        [id]: compressedFile,
      }));
    } catch (error) {
      console.error('Erreur lors de la compression:', error);
    }
  };
  React.useEffect(() => {
    if (dataedit) {
      setInitiale({ [dataedit.id]: dataedit.reponse.value });
    }
  }, [dataedit]);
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
      const formData = new FormData();
      Object.entries(initiale).forEach(([key, value]) => {
        if (value instanceof File) {
          formData.append(key, value);
        } else if (Array.isArray(value)) {
          formData.append(key, value.join(','));
        } else {
          formData.append(key, value);
        }
      });
      formData.append('ticket', ticket);
      formData.append('nom', user?.nom);
      const response = await axios.post(
        `${lien_intervention}/submit_intervention`,
        formData,
        configfile
      );
      if (response.status === 200) {
        success('Done', 'success');
        loadingData();
        setLoad(false);
      } else {
        success(response.data, 'warning');
        setLoad(false);
      }
    } catch (error) {
      success(error.message, 'warning');
      setLoad(false);
    } finally {
      setLoad(false);
    }
  };
  return (
    <div style={{ minWidth: '20rem', padding: '10px' }}>
      {contextHolder}
      {initiale && !load ? (
        <>
          <div>
            <Typography
              sx={{
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              {q.title}
            </Typography>
            {['TEXTE', 'DATE'].includes(q.types) && (
              <Grid>
                <TextField
                  name={q.id}
                  value={initiale[q.id]}
                  size="small"
                  onChange={(event) => onchangeInput(event)}
                  fullWidth
                  label=""
                />
              </Grid>
            )}
            {q.types === 'IMAGE' && (
              <Box mt={1}>
                <input
                  type="file"
                  id={q.id}
                  onChange={(e) => handleFileUpload(e.target.files[0], q.id)}
                />
              </Box>
            )}
            {q.types === 'SELECT_ONE' && (
              <select
                onChange={(e) =>
                  setInitiale({
                    ...initiale,
                    [q.id]: e.target.value,
                  })
                }
                value={initiale[q.id]}
                className="select-custom"
              >
                <option value="">Choisir une option</option>
                {q.items.map((index, key) => {
                  return (
                    <option value={index} key={key}>
                      {index}
                    </option>
                  );
                })}
              </select>
            )}
            {q.types === 'SELECT_MANY' && (
              <>
                {q.items.map((item, key) => (
                  <label className="checkbox-wrapper" key={key}>
                    <input
                      value={item}
                      type="checkbox"
                      className="checkbox-custom"
                      checked={initiale[q.id].includes(item)}
                      onChange={(e) => onchangeMany(q.id, e.target.value)}
                    />
                    <span className="checkbox-label">{item}</span>
                  </label>
                ))}
              </>
            )}
          </div>
          <Button
            onClick={() => sendData()}
            variant="contained"
            color="primary"
            sx={{ marginTop: '10px' }}
            fullWidth
          >
            Save
          </Button>
        </>
      ) : (
        <LoadingImage texte="Please wait..." />
      )}
    </div>
  );
}

export default EditResponse;
