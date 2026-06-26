import { Search } from '@mui/icons-material';
import { Button, CircularProgress, Grid, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import AutoComplement from 'Control/AutoComplet';
import axios from 'axios';
import React from 'react';
import ExcelButton from 'static/ExcelButton';
import { big_data, config, lien } from 'static/Lien';
import Selected from 'static/Select';
import './style.css';

function Rapport() {
  const [load, setLoad] = React.useState(true);
  const [samplejson2, setSample] = React.useState();
  const [nomFile, setNomFile] = React.useState('');

  const select = [
    { id: 1, title: 'Shop', value: 'idShop' },
    { id: 2, title: 'Region', value: 'idZone' },
    { id: 3, title: 'Overall', value: 'overall' },
  ];
  const [valueSelect, setValueSelect] = React.useState('');

  const [region, setRegion] = React.useState();
  const [idShop, setValeurShop] = React.useState('');
  const [idZone, setValeurRegion] = React.useState('');

  const retourDate = (date) => {
    return `${date.split('T')[0]}`;
  };

  const [loading, setLoading] = React.useState(false);

  const searchData = async () => {
    try {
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
        dataTosearch,
      };
      setLoading(true);
      const response = await axios.get(big_data + '/followup', data, config);
      if (response.data === 'token expired') {
        localStorage.removeItem('auth');
        window.location.replace('/login');
      } else {
        let donner = [];
        for (let i = 0; i < response.data.length; i++) {
          donner.push({
            id: response.data[i].idDemande,
            CUSTOMER_VISIT: response.data[i].codeclient,
            REGION: response.data[i].zone.denomination,
            SHOP:
              response.data[i]?.shop.length > 0
                ? response.data[i]?.shop[0].shop
                : '',
            CODE_AGENT: response.data[i].codeAgent,
            DATE: retourDate(response.data[i].createdAt),
            ETAT_PHYSIQUE:
              response.data[i]?.statut === 'allumer' ? 'allumé' : 'eteint',
            RAISON: response.data[i]?.raison,
            COMMUNE: response.data[i]?.commune,
            QUARTIER: response.data[i]?.sector,
            AVENUE: response.data[i]?.cell,
            REFERENCE: response.data[i]?.reference,
            SAT: response.data[i]?.sat,
          });
        }
        setLoading(false);
        setSample(donner);

        setNomFile('Follow up');
      }
    } catch (error) {
      console.log(error);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  };
  const columns = [
    {
      field: 'id',
      headerName: 'ID',
      width: 120,
      editable: false,
    },
    {
      field: 'CUSTOMER_VISIT',
      headerName: 'CUSTOMER_VISIT',
      width: 100,
      editable: false,
    },
    {
      field: 'REGION',
      headerName: 'REGION',
      width: 100,
      editable: false,
    },
    {
      field: 'SHOP',
      headerName: 'SHOP',
      width: 100,
      editable: false,
    },
    {
      field: 'F_consExpDays',
      headerName: 'F_consExpDays',
      width: 100,
      editable: false,
    },
    {
      field: 'F_PaymentStatut',
      headerName: 'F_PaymentStatut',
      width: 100,
      editable: false,
    },
    {
      field: 'F_Status',
      headerName: 'F_Status',
      width: 100,
      editable: false,
    },
    {
      field: 'CUSTOMER_Followup',
      headerName: 'CUSTOMER_Followup',
      width: 140,
      editable: false,
    },
  ];
  const loadingZones = async () => {
    try {
      const response = await axios.get(lien + '/zone', config);
      if (response.status === 200) {
        setRegion(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    setLoad(true);
    const initialize = async () => {
      await loadingZones();
    };
    initialize();
  }, []);
  return (
    <Paper sx={{ padding: '5px' }} elevation={3}>
      {!load && region && region.length > 0 ? (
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
        </>
      ) : (
        <>
          <p style={{ textAlign: 'center' }}>
            Patientez le Chargement des shops et regions....
          </p>
        </>
      )}
      <div>
        {samplejson2 && samplejson2.length > 0 && (
          <DataGrid
            rows={samplejson2}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 10,
                },
              },
            }}
            pageSizeOptions={[10]}
            checkboxSelection
            disableRowSelectionOnClick
          />
        )}
      </div>
    </Paper>
  );
}

export default Rapport;
