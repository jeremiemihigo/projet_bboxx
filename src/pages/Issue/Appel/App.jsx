import {
  CircularProgress,
  FormControl,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Typography,
} from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { CreateContexteTable } from './Contexte';
import Dashboard from './Dashboard';
import DetailPlainte from './DetailPlainte';
import IndexForm from './IndexForm';
import './style.css';
import BackOffice from './Table/BackOffice';
import Conversation from './Table/Conversation';
import CreateComplaint from './Table/CreateComplaint';
import MyBackOffice from './Table/MyBackOffice';
import ThisMonth from './Table/ThisMonth';
import ThisMonth_Tech from './Table/ThisMonth_Tech';

function Index() {
  const { select, setSelect, annuler, client, setPeriode, periode } =
    React.useContext(CreateContexteTable);

  const user = useSelector((state) => state.user?.user);

  const [property, setProperty] = React.useState();
  React.useEffect(() => {
    if (user.plainte_callcenter) {
      setProperty('callcenter');
    }
    if (user.valuefilter) {
      setProperty('shop');
    }
  }, [user]);

  return (
    <Grid>
      <Grid component="div" container>
        <Grid item xs={6} lg={1.5} md={2} sm={3}>
          <FormControl>
            <RadioGroup
              row
              value={periode}
              onChange={(e) => {
                localStorage.setItem('month', e.target.value);
                setPeriode(e.target.value);
              }}
            >
              <FormControlLabel value="this" control={<Radio />} label="Now" />
              <FormControlLabel value="last" control={<Radio />} label="Last" />
            </RadioGroup>
          </FormControl>
        </Grid>
        <Grid
          item
          xs={6}
          lg={1.7}
          md={2}
          sm={3}
          onClick={() => {
            annuler();
            setSelect(7);
          }}
          className="firstGrid"
        >
          <div className={`${select === 7 && 'select'} titres`}>
            <Typography component="p">Dashboard</Typography>
          </div>
        </Grid>
        {user && (user.plainte_callcenter || user.valuefilter) && (
          <Grid
            item
            xs={6}
            lg={1.7}
            md={2}
            sm={3}
            className="firstGrid"
            onClick={() => {
              annuler();
              setSelect(1);
            }}
          >
            <div className={`${select === 1 && 'select'} titres`}>
              <Typography component="p">Create one</Typography>
            </div>
          </Grid>
        )}
        <Grid
          item
          xs={6}
          lg={1.7}
          md={2}
          sm={3}
          className="firstGrid"
          onClick={() => {
            annuler();
            setSelect(0);
          }}
        >
          <div className={`${select === 0 && 'select'} titres`}>
            <Typography component="p" noWrap>
              No technical Issues
            </Typography>
            <Typography component="p" className="nbre">
              {client &&
                client.length > 0 &&
                client.filter(
                  (x) => x.type === 'appel' && x.statut !== 'escalade'
                ).length}
              {client && client.length === 0 && <CircularProgress size={10} />}
            </Typography>
          </div>
        </Grid>
        <Grid
          item
          lg={1.7}
          xs={6}
          md={2}
          sm={3}
          className="firstGrid"
          onClick={() => {
            annuler();
            setSelect(5);
          }}
        >
          <div className={`${select === 5 && 'select'} titres`}>
            <Typography component="p" noWrap>
              Technical Issues
            </Typography>
            <Typography component="p" className="nbre">
              {client &&
                client.length > 0 &&
                client.filter(
                  (x) =>
                    x.type === 'ticket' &&
                    !x.technicien &&
                    x.statut !== 'awaiting_confirmation'
                ).length}
              {client && client.length == 0 && <CircularProgress size={10} />}
            </Typography>
          </div>
        </Grid>
        {user.backOffice_plainte && (
          <Grid
            item
            lg={1.7}
            md={2}
            sm={3}
            className="firstGrid"
            xs={6}
            onClick={() => {
              annuler();
              setSelect(2);
            }}
          >
            <div className={`${select === 2 && 'select'} titres`}>
              <Typography component="p">Back office</Typography>
              <Typography component="p" className="nbre">
                {client &&
                  client.length > 0 &&
                  client.filter((x) => x?.operation === 'backoffice').length}
                {client && client.length == 0 && <CircularProgress size={10} />}
              </Typography>
            </div>
          </Grid>
        )}
        {!user.backOffice_plainte && (
          <Grid
            className="firstGrid"
            item
            md={2}
            sm={3}
            lg={1.7}
            xs={6}
            onClick={() => {
              annuler();
              setSelect(8);
            }}
          >
            <div className={`${select === 8 && 'select'} titres`}>
              <Typography component="p">Back office</Typography>
            </div>
          </Grid>
        )}
        {(user.fonction === 'co' || user.fonction === 'superUser') && (
          <Grid
            item
            md={2}
            sm={3}
            xs={6}
            lg={1.7}
            onClick={() => {
              annuler();
              setSelect(4);
            }}
            className="firstGrid"
          >
            <div className={`${select === 4 && 'select'} titres`}>
              <Typography component="p">Relocation</Typography>
              <Typography component="p" className="nbre">
                {client &&
                  client.length > 0 &&
                  client.filter((x) => x?.statut === 'awaiting_confirmation')
                    .length}
                {client && client.length === 0 && (
                  <CircularProgress size={10} color="inherit" />
                )}
              </Typography>
            </div>
          </Grid>
        )}
      </Grid>
      {select === 0 && <ThisMonth />}
      {select === 1 && property && <IndexForm property={property} />}
      {select === 2 && <BackOffice />}
      {select === 3 && <Conversation />}
      {select === 4 && <CreateComplaint />}
      {select === 5 && <ThisMonth_Tech />}
      {select === 6 && <DetailPlainte />}
      {select === 7 && <Dashboard />}
      {select === 8 && <MyBackOffice />}
    </Grid>
  );
}
export default React.memo(Index);
