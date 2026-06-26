import { GraphicEq, House } from '@mui/icons-material';
import { Grid, Paper } from '@mui/material';
import React from 'react';
import Analyse from './Analyse';
import Portofolio from './Portofolio';
import DashboardDefault from './Visite';

function Dashboard() {
  const [select, setSelect] = React.useState(0);

  return (
    <>
      <Grid container>
        <Grid item lg={2} xs={12} sx={{ padding: '10px' }}>
          <Paper
            onClick={() => setSelect(0)}
            sx={select === 0 ? style.papierselect : style.papier}
          >
            <div style={style.flex}>
              <House />
            </div>

            <p style={style.texte}>Visite Menage</p>
          </Paper>
          <Paper
            onClick={() => setSelect(1)}
            sx={select === 1 ? style.papierselect : style.papier}
          >
            <div style={style.flex}>
              <GraphicEq />
            </div>
            <p style={style.texte}>Analyse VM</p>
          </Paper>
          <Paper
            onClick={() => setSelect(2)}
            sx={select === 2 ? style.papierselect : style.papier}
          >
            <div style={style.flex}>
              <GraphicEq />
            </div>
            <p style={style.texte}>Portofolio</p>
          </Paper>
        </Grid>
        <Grid item lg={10} xs={12}>
          {select === 0 && <DashboardDefault />}
          {select === 1 && <Analyse />}
          {select === 2 && <Portofolio />}
        </Grid>
      </Grid>
    </>
  );
}
const style = {
  texte: {
    margin: '0px',
    padding: '0px',
    textAlign: 'center',
    fontSize: '12px',
    marginTop: '10px',
  },
  flex: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  papier: {
    padding: '5px',
    cursor: 'pointer',
    marginBottom: '10px',
  },
  papierselect: {
    backgroundColor: 'rgb(0,169,254)',
    color: 'white',
    padding: '5px',
    cursor: 'pointer',
    marginBottom: '10px',
  },
};
export default Dashboard;
