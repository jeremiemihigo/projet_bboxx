import { Send } from '@mui/icons-material';
import { Box, Button, TextField, Typography } from '@mui/material';
import axios from 'axios';
import React from 'react';
import { config, lien_file_intervention, lien_intervention } from 'static/Lien';

function Commentaire({ q, commentaire, setCommentaire, ticket }) {
  const [comment, setComment] = React.useState('');
  const [load, setLoad] = React.useState(false);
  const sendData = async () => {
    try {
      setLoad(true);
      const response = await axios.post(
        `${lien_intervention}/addCommentaire`,
        {
          idQuestion: q.id,
          ticket,
          commentaire: comment,
        },
        config
      );
      if (response.status === 200) {
        setCommentaire([...commentaire, response.data]);
        setLoad(false);
        setComment('');
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <Box sx={{ minWidth: '30rem' }}>
      <Typography
        variant="body2"
        sx={{
          fontWeight: 500,
          display: 'flex',
          alignContent: 'center',
          gap: '10px',
          cursor: 'pointer',
        }}
      >
        {q.title}
      </Typography>
      {q.reponse &&
        (q.reponse.types !== 'IMAGE' ? (
          <Typography
            variant="body2"
            sx={{
              mt: 0.5,
              p: 1,
              background: '#f1f2f6',
              borderRadius: 2,
            }}
          >
            {q.reponse.value}
          </Typography>
        ) : (
          <Box mt={1}>
            <img
              style={{
                width: '100%',
                maxHeight: '200px',
                objectFit: 'cover',
                borderRadius: '10px',
              }}
              src={`${lien_file_intervention}/${q.reponse.value}`}
              alt="imagessse"
            />
          </Box>
        ))}
      <TextField
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Comment"
        fullWidth
        label="Comment"
      />
      <Button
        sx={{ marginTop: '10px' }}
        color="primary"
        fullWidth
        variant="contained"
        disabled={load}
        onClick={() => sendData()}
      >
        <Send fontSize="small" />
      </Button>
    </Box>
  );
}

export default Commentaire;
