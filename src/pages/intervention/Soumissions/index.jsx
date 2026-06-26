import { NextPlan } from '@mui/icons-material';
import {
  Box,
  Checkbox,
  Fab,
  Grid,
  Paper,
  Typography,
  useTheme,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { message } from 'antd';
import axios from 'axios';
import LoadingImage from 'Control/Loading';
import DirectionSnackbar from 'Control/SnackBar';
import _ from 'lodash';
import moment from 'moment';
import Couleur from 'pages/Issue/Appel/Table/Color';
import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { config, lien_intervention, TimeCounter } from 'static/Lien';
import Popup from 'static/Popup';
import AppTest from './Dashboard/test';
import NonConforme from './OneIntervention/nonConforme';

function Soumissions() {
  const theme = useTheme();
  const user = useSelector((state) => state.user.user);
  const [load, setLoad] = React.useState(true);
  const [data, setData] = React.useState([]);
  const [select, setSelect] = React.useState('');
  const navigation = useNavigate();
  const [select_page, setSelectPage] = React.useState(true);
  const [selectionModel, setSelectionModel] = React.useState([]);
  const [open, setOpen] = React.useState(false);
  const [month, setMonth] = React.useState(
    localStorage.getItem('month') || 'this'
  );
  const [messageApi, contextHolder] = message.useMessage();
  const [messageError, setMessageError] = React.useState('');
  const success = (texte, type) => {
    navigator.clipboard.writeText(texte);
    messageApi.open({
      type,
      content: '' + texte,
      duration: 5,
    });
  };

  const directionOneintervention = (ticket, id) => {
    navigation(`read_one_intervention/${id}`, {
      state: ticket,
    });
  };
  const loadingActions = async () => {
    setMessageError('');
    try {
      const response = await axios.get(
        `${lien_intervention}/readInterventionPending/${month}`,
        config
      );
      if (response.status === 200) {
        if (response.data.length > 0) {
          setData(response.data);
          setLoad(false);
        } else {
          setMessageError('No data found');
          setData([]);
          setLoad(false);
        }
      } else {
        navigation('/login');
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initiale = async () => {
      setLoad(true);
      await loadingActions();
    };
    initiale();
  }, [month]);

  const returnBg = (type) => {
    switch (type) {
      case 'SYNCHRONISER':
        return theme.palette.info.main;
      case 'PLANIFIER':
        return theme.palette.primary.main;
      case 'DEMARRER':
        return theme.palette.secondary.main;
      case 'SUSPENDRE':
        return theme.palette.warning.main;
      case 'TERMINER':
        return theme.palette.secondary.main;
      case 'VALIDER':
        return theme.palette.success.main;
      case 'NON_CONFORME':
        return theme.palette.error.main;
      default:
        return theme.palette.error.main;
    }
  };
  const columns = [
    {
      field: 'ticket',
      headerName: 'ID TICKET',
      width: 100,
      editable: false,
    },
    {
      field: 'customer_id',
      headerName: 'Customer_ID',
      width: 120,
      editable: false,
    },
    {
      field: 'customer_name',
      headerName: 'Customer_name',
      width: 150,
      editable: false,
    },
    {
      field: 'shop',
      headerName: 'Shop',
      width: 100,
      editable: false,
    },
    {
      field: 'technicien',
      headerName: 'Technicien',
      width: 100,
      editable: false,
    },
    {
      field: 'assign_by',
      headerName: 'Assign_by',
      width: 150,
      editable: false,
    },
    {
      field: 'created_by',
      headerName: 'Created_by',
      width: 150,
      editable: false,
    },

    {
      field: 'type',
      headerName: 'Type plainte',
      width: 140,
      editable: false,
    },
    {
      field: 'createdAt',
      headerName: 'createdAt',
      width: 140,
      editable: false,
      renderCell: (p) => {
        return moment(p.row.createdAt).format('YYYY-MM-DD hh:mm');
      },
    },
    {
      field: 'sla',
      headerName: 'SLA',
      width: 150,
      editable: false,
      renderCell: (params) => {
        return (
          <>
            {params.row.statut !== 'VALIDER' ? (
              TimeCounter(params.row.time_delai)
            ) : (
              <Couleur text={params.row?.delai} />
            )}
          </>
        );
      },
    },
    {
      field: 'statut',
      headerName: 'statut',
      width: 150,
      editable: false,
      renderCell: (p) => {
        return (
          <>
            <Box
              sx={{
                bgcolor: returnBg(p.row.statut),
                borderRadius: '5px',
                padding: '0px 10px',
                width: '100%',
                textAlign: 'center',
              }}
            >
              {p.row.statut}
            </Box>
          </>
        );
      },
    },

    {
      field: 'options',
      headerName: 'Options',
      width: 80,
      editable: false,
      renderCell: (p) => {
        return (
          <>
            <Fab
              onClick={() => directionOneintervention(p.row.ticket, p.row.id)}
              color="primary"
              sx={{ background: '#002d72' }}
              size="small"
            >
              <NextPlan />
            </Fab>
          </>
        );
      },
    },
  ];

  return (
    <div>
      {messageError && <DirectionSnackbar message={messageError} />}
      {contextHolder}
      {load ? (
        <LoadingImage />
      ) : (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Grid
              sx={{ cursor: 'pointer' }}
              onClick={() => {
                localStorage.setItem('month', 'this');
                setMonth('this');
              }}
            >
              <Checkbox checked={month === 'this'} id="show" />
              <span id="show">For this month</span>
            </Grid>
            <Grid
              sx={{ cursor: 'pointer' }}
              onClick={() => {
                localStorage.setItem('month', 'last');
                setMonth('last');
              }}
            >
              <Checkbox checked={month !== 'this'} id="show" />
              <span id="show">For the last month</span>
            </Grid>
            <Grid
              onClick={() => setSelectPage(!select_page)}
              sx={{ cursor: 'pointer' }}
            >
              <Checkbox checked={select_page} id="show" />
              <span id="show">{select_page ? 'Data grid' : 'Graphique'}</span>
            </Grid>

            {user && user.fonction === 'superUser' && (
              <Typography
                onClick={() => {
                  selectionModel.length === 0
                    ? success(
                        'Veuillez selectionner les tickets à dévalider dans le tableau',
                        'error'
                      )
                    : setOpen(true);
                }}
                sx={{ fontWeight: 'bolder', color: 'red', cursor: 'pointer' }}
              >
                Dévalider
              </Typography>
            )}
          </div>
          <Grid container>
            {Object.keys(_.groupBy(data, 'statut')).map((index, key) => {
              return (
                <Grid
                  key={key}
                  item
                  lg={12 / Object.keys(_.groupBy(data, 'statut')).length}
                  xs={12}
                  sx={{
                    padding: '5px',
                    cursor: 'pointer',
                  }}
                  onClick={() => setSelect(index)}
                >
                  <Paper
                    sx={{
                      padding: '10px',
                      display: 'flex',
                      background: select === index ? '#002d72' : 'white',
                      color: select === index ? '#fff' : 'black',
                    }}
                  >
                    <div style={{ width: '15%' }}>
                      <img
                        src={
                          index === 'VALIDER'
                            ? '/icons/validation.png'
                            : index === 'NON_CONFORME'
                            ? '/icons/non_conforme.png'
                            : index === 'PLANIFIER'
                            ? '/icons/planifier.png'
                            : index === 'TERMINER'
                            ? '/icons/terminer.png'
                            : '/icons/synchronisation.png'
                        }
                        alt={index}
                        width="100%"
                      />
                    </div>
                    <div style={{ width: '80%' }}>
                      <Typography
                        sx={{ textAlign: 'center', fontWeight: 'bold' }}
                      >
                        {index}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 'bolder',
                          textAlign: 'center',
                          fontSize: '2.5rem',
                        }}
                      >
                        {_.filter(data, { statut: index }).length}
                      </Typography>
                    </div>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>

          {select_page && (
            <Paper sx={{ marginTop: '10px' }}>
              <AppTest
                donner={
                  select !== '' ? data.filter((x) => x.statut === select) : data
                }
                groupe="technicien"
                type="bar"
              />
              <Grid container>
                <Grid item lg={6} sx={{ padding: '10px' }}>
                  <AppTest
                    donner={
                      select !== ''
                        ? data.filter((x) => x.statut === select)
                        : data
                    }
                    groupe="shop"
                    type="line"
                  />
                </Grid>
                <Grid item lg={6} sx={{ padding: '10px' }}>
                  <AppTest
                    donner={
                      select !== ''
                        ? data.filter((x) => x.statut === select)
                        : data
                    }
                    groupe="type"
                    type="line"
                  />
                </Grid>
              </Grid>
            </Paper>
          )}
          {!select_page && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                width: '100%',
                overflowX: 'auto',
                marginTop: '10px',
              }}
            >
              {data.length > 0 ? (
                <Paper>
                  <DataGrid
                    rows={
                      select !== ''
                        ? data.filter((x) => x.statut === select)
                        : data
                    }
                    columns={columns}
                    initialState={{
                      pagination: {
                        paginationModel: {
                          pageSize: 50,
                        },
                      },
                    }}
                    onRowSelectionModelChange={(newSelection) => {
                      setSelectionModel(newSelection);
                    }}
                    pageSizeOptions={[50]}
                    checkboxSelection
                    disableColumnFilter={false}
                  />
                </Paper>
              ) : (
                <p></p>
              )}
            </div>
          )}
        </>
      )}
      <Popup open={open} setOpen={setOpen} title="NON_CONFORME">
        <NonConforme
          ticket={selectionModel}
          codeAgent={data
            .filter((x) => selectionModel.includes(x.ticket))
            .map((x) => x.technicien)}
        />
      </Popup>
    </div>
  );
}

export default Soumissions;
