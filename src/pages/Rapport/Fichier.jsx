import { Search } from '@mui/icons-material';
import {
  Button,
  CircularProgress,
  Grid,
  Paper,
  Typography,
} from '@mui/material';
import AutoComplement from 'Control/AutoComplet';
import DirectionSnackbar from 'Control/SnackBar';
import { CreateContexteGlobal } from 'GlobalContext';
import { Input } from 'antd';
import axios from 'axios';
import React from 'react';
import { useSelector } from 'react-redux';
import ExcelButton from 'static/ExcelButton';
import { big_data, config, dateFrancais, dayDiff, lien } from 'static/Lien';
import Selected from 'static/Select';
import Analyse from './Analyse';
import { generateNomFile } from './NameFile';
import Plaintes from './Plaintes';
import StatistiqueCO from './StatistiqueCO';
import './style.css';
const select = [
  { id: 1, title: 'Shop', value: 'idShop' },
  { id: 2, title: 'Region', value: 'idZone' },
  { id: 3, title: 'Overall', value: 'overall' },
];

function Rapport() {
  const [dates, setDates] = React.useState({ debut: '', fin: '' });
  const [region, setRegion] = React.useState();
  const user = useSelector((state) => state.user.user);
  const [donnerFound, setDonnerFound] = React.useState([]);
  const { handleLogout } = React.useContext(CreateContexteGlobal);
  const [samplejson2, setSample] = React.useState();
  const [nomFile, setNomFile] = React.useState('');

  const [valueSelect, setValueSelect] = React.useState('');

  const [idShop, setValeurShop] = React.useState('');
  const [idZone, setValeurRegion] = React.useState('');

  const chekValue = (value) => {
    if (value === 'null' || value === 'undefined' || !value) {
      return '';
    } else {
      return value;
    }
  };
  const retourDate = (date) => {
    return `${date.split('T')[0]}`;
  };

  const [loading, setLoading] = React.useState(true);

  const returnTime = (date1, date2) => {
    let resultat =
      (new Date(date2.createdAt).getTime() -
        new Date(date1.updatedAt).getTime()) /
      60000;
    if (resultat < 1) {
      return 1;
    } else {
      return resultat;
    }
  };

  const retournDateHeure = (valeur) => {
    return `${valeur.split('T')[1].split(':')[0]}:${
      valeur.split('T')[1].split(':')[1]
    }`;
  };
  const returnFonction = (a) => {
    if (a === 'tech') {
      return 'TECH';
    }
    if (a === 'agent') {
      return 'SA';
    }
    if (!['agent', 'tech'].includes(a)) {
      return a;
    }
  };
  const [message, setMessage] = React.useState();
  const searchData = async () => {
    try {
      if (
        dayDiff(dates.debut, dates.fin) > 31 &&
        user.fonction !== 'superUser'
      ) {
        setMessage('Les jours ne doivent pas aller au delà de 31');
      } else {
        if (valueSelect === '' || dates.debut === '' || dates.fin === '') {
          setMessage('Veuillez renseigner les champs');
        } else {
          let recherche = {};
          recherche.key = valueSelect;
          recherche.value =
            valueSelect === 'idShop'
              ? idShop?.idShop
              : valueSelect === 'idZone' && idZone?.idZone;
          let dataTosearch = {};
          if (recherche.key !== 'overall') {
            dataTosearch.key = recherche.key;
            dataTosearch.value = recherche.value;
          }
          let data = {
            debut: dates.debut,
            fin: dates.fin,
            followUp: false,
            dataTosearch,
          };
          setLoading(true);
          const response = await axios.post(
            big_data + '/rapport',
            data,
            config
          );
          if (response.data === 'token expired') {
            handleLogout();
          } else {
            try {
              setDonnerFound(response.data);
              const donner = [];
              for (let i = 0; i < response.data.length; i++) {
                donner.push({
                  idDemande: response.data[i].idDemande,
                  ID: response.data[i].codeclient,
                  NOMS: response.data[i].nomClient,
                  'SERIAL NUMBER': chekValue(response.data[i].codeCu),
                  'CLIENT STATUS': response.data[i].clientStatut,
                  'PAYMENT STATUS': response.data[i].PayementStatut,
                  'CONS. EXP. DAYS':
                    response.data[i].PayementStatut === 'normal'
                      ? 0
                      : Math.abs(response.data[i].consExpDays),
                  REGION: response.data[i].zone,
                  SHOP: response.data[i].shop,
                  'CODE AGENT': response.data[i].demandeur.codeAgent,
                  'NOMS DU DEMANDEUR': response.data[i].demandeur.nom,
                  Fonction: returnFonction(response.data[i].demandeur.fonction),
                  'DATE DE REPONSE': retourDate(response.data[i].dateSave),
                  'C.O': response.data[i].agentSave?.nom,
                  'STATUT DE LA DEMANDE': response.data[i].demande.typeImage,
                  "DATE D'ENVOIE": retourDate(
                    response.data[i].demande.updatedAt
                  ),
                  "HEURE D'ENVOI": retournDateHeure(
                    response.data[i].demande.updatedAt
                  ),
                  'HEURE DE REPONSE': retournDateHeure(
                    response.data[i].createdAt
                  ),
                  'TEMPS MOYEN': `${returnTime(
                    response.data[i].demande,
                    response.data[i]
                  ).toFixed(0)}`,
                  LONGITUDE: chekValue(response.data[i].coordonnee?.longitude),
                  LATITUDE: chekValue(response.data[i].coordonnee?.latitude),
                  ALTITUDE: chekValue(response.data[i].coordonnee?.altitude),
                  'ETAT PHYSIQUE':
                    response.data[i].demande?.statut === 'allumer'
                      ? 'allumé'
                      : 'eteint',
                  RAISON:
                    response.data[i].feedback.length > 0
                      ? response.data[i].feedback[0].title
                      : response.data[i]?.raison,
                  COMMENTAIRE: response.data[i]?.commentaire,
                  Item_Swap: response.data[i].demande?.itemswap,
                  COMMUNE: response.data[i].demande?.commune,
                  QUARTIER: response.data[i].demande?.sector,
                  AVENUE: response.data[i].demande?.cell,
                  REFERENCE: response.data[i].demande?.reference,
                  NEW_SAT: response.data[i].demande?.sat,
                  OLD_SAT: response.data[i]?.satSelect,
                  SAT_VALIDATED_BY: response.data[i].sat_validate_by
                    ? response.data[i].sat_validate_by
                    : '',
                  CONTACT:
                    response.data[i].demande?.numero !== 'undefined'
                      ? response.data[i].demande?.numero
                      : '',
                });
              }
              setSample(donner);
              setNomFile(generateNomFile(dates, 'Visite menage'));
              setLoading(false);
            } catch (error) {
              console.log(error);
            }
          }
        }
      }
    } catch (error) {
      console.log(error);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  };

  const loadingZones = async () => {
    try {
      const response = await axios.get(lien + '/zone', config);
      if (response.status === 200) {
        setRegion(response.data);
        setLoading(false);
      } else {
        handleLogout();
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    setLoading(true);
    const initialize = async () => {
      await loadingZones();
    };
    initialize();
  }, []);
  return (
    <Paper sx={{ padding: '5px' }} elevation={3}>
      {message && <DirectionSnackbar message={message} />}
      {shop && shop.length > 0 && zone && zone.length > 0 ? (
        <>
          <div>
            <Grid container>
              <Grid item lg={2} sx={{ padding: '5px' }} sm={3} xs={12} md={3}>
                <Selected
                  label="Filtrer par"
                  data={select}
                  value={valueSelect}
                  setValue={setValueSelect}
                />
              </Grid>

              {region && valueSelect !== 'overall' && (
                <Grid item lg={2} sx={{ padding: '5px' }} sm={3} xs={8} md={3}>
                  <AutoComplement
                    value={idZone}
                    setValue={setValeurRegion}
                    options={region}
                    title="Selectionnez la region"
                    propr="denomination"
                  />
                </Grid>
              )}
              {idZone !== '' && valueSelect === 'idShop' && (
                <Grid item lg={2} sm={3} xs={8} md={3} sx={{ padding: '5px' }}>
                  <AutoComplement
                    value={idShop}
                    setValue={setValeurShop}
                    options={idZone.shop}
                    title="Shop"
                    propr="shop"
                  />
                </Grid>
              )}

              <Grid item lg={2} sm={4} xs={6} md={3} sx={{ padding: '5px' }}>
                <Input
                  type="date"
                  onChange={(e) =>
                    setDates({
                      ...dates,
                      debut: e.target.value,
                    })
                  }
                  placeholder="Date"
                />
              </Grid>
              <Grid item lg={2} sm={4} xs={6} md={3} sx={{ padding: '5px' }}>
                <Input
                  onChange={(e) =>
                    setDates({
                      ...dates,
                      fin: e.target.value,
                    })
                  }
                  type="date"
                  placeholder="Date"
                />
              </Grid>
              <Grid item lg={1} sm={2} xs={6} md={3} sx={{ padding: '5px' }}>
                <Button
                  disabled={loading}
                  fullWidth
                  color="primary"
                  variant="contained"
                  onClick={() => searchData()}
                >
                  {loading ? (
                    <CircularProgress size={12} />
                  ) : (
                    <Search fontSize="small" />
                  )}
                </Button>
              </Grid>
              {!loading && (
                <Grid item lg={1} sm={2} md={3} xs={6} sx={{ padding: '5px' }}>
                  <ExcelButton
                    data={samplejson2}
                    title=""
                    fileName={`${nomFile}.xlsx`}
                  />
                </Grid>
              )}
            </Grid>
          </div>
          {donnerFound.length > 0 && (
            <Grid container>
              <Grid item lg={5} sm={5} xs={12}>
                <Plaintes
                  data={samplejson2}
                  loadings={searchData}
                  dates={dates}
                />
              </Grid>
              <Grid item lg={7} sm={7} xs={12}>
                <StatistiqueCO data={donnerFound} />
              </Grid>
              <Grid item lg={12} sm={12} xs={12}>
                <Grid className="pagesTitle">
                  <Typography>
                    Analyse des visites ménages du {dateFrancais(dates.debut)}{' '}
                    au {dateFrancais(dates.fin)}
                  </Typography>
                </Grid>
                <Analyse zones={region} data={donnerFound} />
              </Grid>
            </Grid>
          )}
        </>
      ) : (
        <>
          <p style={{ textAlign: 'center' }}>
            Patientez le Chargement des shops et regions....
          </p>
        </>
      )}
    </Paper>
  );
}

export default Rapport;
