// import AcceuilPage from './Acceuil';

import { Call } from '@mui/icons-material';
import { Button, Grid, Paper } from '@mui/material';
import RapportPortofolio from 'pages/Rapport/Portofolio';
import React from 'react';
import { useNavigate } from 'react-router';
import ExcelButton from 'static/ExcelButton';
import { ContextFeedback } from './Context';

function Projet() {
  const [json, setJson] = React.useState([]);
  const navigation = useNavigate();
  const { statistique } = React.useContext(ContextFeedback);

  return (
    <>
      <Grid container>
        <Grid lg={4} xs={12} sx={{ padding: '5px' }}>
          <Button
            variant="contained"
            color="primary"
            sx={{ background: '#002d72' }}
            fullWidth
            onClick={() =>
              navigation('/portofolio/make_a_call', { state: statistique })
            }
          >
            <Call fontSize="small" />{' '}
            <span style={{ marginLeft: '10px' }}>Make a call</span>
          </Button>
        </Grid>
        <Grid lg={4} xs={12} sx={{ padding: '5px' }}>
          <Paper>
            <p
              style={{
                margin: 0,
                padding: 0,
                textAlign: 'center',
                fontSize: '15px',
              }}
            >
              Report for today
            </p>
          </Paper>
        </Grid>
        <Grid lg={4} xs={12} sx={{ padding: '5px' }}>
          <div>
            <ExcelButton
              data={json}
              title={`Export ${json.length} calls to excel`}
              fileName={`Report for ${
                new Date().toISOString().split('T')[0]
              }.xlsx`}
            />
          </div>
        </Grid>
      </Grid>

      <RapportPortofolio automatique={true} setJson={setJson} />
    </>
  );
}

export default Projet;
