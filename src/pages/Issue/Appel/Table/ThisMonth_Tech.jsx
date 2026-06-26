import { Grid, Paper, Typography } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

import Dot from 'components/@extended/Dot';
import LoadingImage from 'Control/Loading';
import _, { isNaN } from 'lodash';
import moment from 'moment';
import Couleur from 'pages/Issue/Appel/Table/Color';
import Options from 'pages/Issue/Appel/Table/Options';
import React from 'react';
import { useSelector } from 'react-redux';
import { returnTime, TimeCounter } from 'static/Lien';
import Popup from 'static/Popup';
import AffectTech from '../AffectTech';
import { CreateContexteTable } from '../Contexte';
import RaisonFermeture from '../Formulaire/RaisonFermeture';
import './style.tech.css';

function ThisMonth_Tech() {
  const [data, setData] = React.useState();
  const { client, setPlainteSelect, setSelect } =
    React.useContext(CreateContexteTable);

  const loading = () => {
    if (client) {
      setData(
        client.filter(
          (x) =>
            x.type === 'ticket' &&
            !x.technicien &&
            x.statut !== 'awaiting_confirmation'
        )
      );
    }
  };
  React.useEffect(() => {
    loading();
  }, [client]);

  console.log(data);
  const [dataChart, setDataChart] = React.useState();
  React.useEffect(() => {
    if (data) {
      const result = data.filter(
        (x) =>
          x.statut === 'Open_technician_visit' && x.technicien !== undefined
      );
      const codeTech = Object.keys(_.groupBy(result, 'technicien.codeTech'));
      let tableValue = [];
      codeTech.forEach((code) => {
        tableValue.push({
          code,
          result: result.filter((x) => x.technicien.codeTech === code),
          taille: result.filter((x) => x.technicien.codeTech === code).length,
        });
      });
      tableValue.sort((a, b) => b.taille - a.taille);
      setDataChart(tableValue);
    }
  }, [data]);

  function TimeCounterDelai(row) {
    const time =
      (row.time_delai - returnTime(row.fullDateSave, new Date()).toFixed(0)) *
      60;
    if (time <= 0) {
      return 'OUT SLA';
    } else {
      return 'IN SLA';
    }
  }

  const ReturnDelai = (delai, type, donner) => {
    if (type === 'attente') {
      let d = donner ? donner : data;
      const result = d.filter((x) => x.technicien === undefined);
      let nombre = 0;
      let pourcentage = 0;
      for (let i = 0; i < result.length; i++) {
        if (TimeCounterDelai(result[i]) === delai) {
          nombre = nombre + 1;
        }
      }
      pourcentage = (nombre * 100) / result.length;
      return !isNaN(pourcentage) ? pourcentage.toFixed(0) + '%' : '0%';
    }
    if (type === 'encours') {
      let d = donner ? donner : data;
      const result = d.filter(
        (x) =>
          x.statut === 'Open_technician_visit' && x.technicien !== undefined
      );
      let nombre = 0;
      let pourcentage = 0;
      for (let i = 0; i < result.length; i++) {
        if (TimeCounterDelai(result[i]) === delai) {
          nombre = nombre + 1;
        }
      }
      pourcentage = (nombre * 100) / result.length;
      return isNaN(pourcentage) ? '0%' : pourcentage.toFixed(0) + '%';
    }
    if (type === 'callcenter') {
      let d = donner ? donner : data;
      const result = d.filter(
        (x) => x.statut === 'resolved_awaiting_confirmation'
      );
      let nombre = 0;
      let pourcentage = 0;
      for (let i = 0; i < result.length; i++) {
        if (TimeCounterDelai(result[i]) === delai) {
          nombre = nombre + 1;
        }
      }
      pourcentage = (nombre * 100) / result.length;
      return isNaN(pourcentage) ? '0%' : pourcentage.toFixed(0) + '%';
    }
  };

  const agent = useSelector((state) => state.agent?.agent);
  const returnName = (id) => {
    if (agent) {
      return _.filter(agent, { codeAgent: id })[0]?.nom;
    } else {
      return id;
    }
  };
  // const [pourcentage, setPourcentage] = React.useState();
  // const returnTechnical = async () => {
  //   try {
  //     const response = await axios.get(
  //       lien_issue + '/mydeedline/issue',
  //       config
  //     );
  //     if (response.status === 200) {
  //       setPourcentage(response.data);
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
  // React.useEffect(() => {
  //   returnTechnical();
  // }, []);
  const openChat = (plainte, e) => {
    e.preventDefault();
    setPlainteSelect(plainte);
    setSelect(3);
  };

  const [open, setOpen] = React.useState(false);
  const [clientselect, setCustomer] = React.useState();
  const openForm = (e, row) => {
    e.preventDefault();
    setCustomer(row);
    setOpen(true);
  };
  const [openFermeture, setOpenFermeture] = React.useState(false);
  const [idPlainte, setIdPlainte] = React.useState();
  const fermeture = (plainte) => {
    setIdPlainte(plainte);
    setOpenFermeture(true);
  };
  const columns = [
    {
      field: 'codeclient',
      headerName: 'Code client',
      width: 110,
      editable: false,
    },
    {
      field: 'nomClient',
      headerName: 'Customer name',
      width: 200,
      editable: false,
    },
    {
      field: 'idPlainte',
      headerName: 'Num_ticket',
      width: 90,
      editable: false,
    },

    {
      field: 'statut',
      headerName: 'Statut',
      width: 200,
      editable: false,
      renderCell: (params) => {
        return <Couleur text={params.row.statut} />;
      },
    },

    {
      field: 'plainteSelect',
      headerName: 'Issue',
      width: 150,
      editable: false,
      renderCell: (p) => {
        return p.row.plainte.length > 0
          ? p.row.plainte[0].title
          : p.row.plainteSelect;
      },
    },
    {
      field: 'shop',
      headerName: 'Shop',
      width: 120,
      editable: false,
    },

    {
      field: 'dateSave',
      headerName: 'Date open',
      width: 75,
      editable: false,
      renderCell: (p) => {
        return moment(p.row.dateSave).format('DD-MM-YYYY');
      },
    },
    {
      field: 'submitedBy',
      headerName: 'Saved by',
      width: 90,
      editable: false,
      renderCell: (p) => {
        return p.row.submitedBy;
      },
    },
    {
      field: 'property',
      headerName: 'Source',
      width: 90,
      editable: false,
    },
    {
      field: 'SLA',
      headerName: 'SLA',
      width: 130,
      editable: false,
      renderCell: (params) => {
        return (
          <>
            {params.row.open ? (
              TimeCounter(params.row.time_delai)
            ) : (
              <Couleur text={params.row?.delai} />
            )}

            {/* {params.row.open ? (
              TimeCounter(
                (params.row.time_delai -
                  returnTime(
                    params.row.fullDateSave,
                    new Date(params.row.time_delai)
                  ).toFixed(0)) *
                  60
              )
            ) : (
              <Couleur text={params.row?.delai} />
            )} */}
          </>
        );
      },
    },
    {
      field: 'action',
      headerName: 'Action',
      width: 150,
      editable: false,
      renderCell: (p) => {
        return (
          <Options
            client={p.row}
            openChat={openChat}
            openForm={openForm}
            fermeture={fermeture}
          />
        );
      },
    },
  ];
  const getId = (p) => {
    return p._id;
  };
  return (
    <>
      <Grid container>
        {!data && <LoadingImage />}

        {/* <Grid
          item
          lg={3}
          xs={12}
          sm={6}
          md={4}
          sx={{ padding: '2px', minHeight: 200 }}
        >
          <Paper elevation={3} sx={style.paper}>
            <div>
              <Typography component="p" sx={style.padding0}>
                My Percentage on time for this month
              </Typography>
              <Typography
                sx={{ textAlign: 'center' }}
                component="p"
                className="Unaffected_title"
              >
                Technical issues
              </Typography>
              {pourcentage ? (
                <RadialBarChart nombre={pourcentage} texte="IN SLA" />
              ) : (
                <div
                  style={{
                    display: 'flex',
                    minHeight: 150,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <CircularProgress
                        sx={{ textAlign: 'center' }}
                        size={25}
                      />
                    </div>
                    <p style={{ textAlign: 'center', marginTop: '10px' }}>
                      Loading...
                    </p>
                  </div>
                </div>
              )}
            </div>

          </Paper>
        </Grid> */}
      </Grid>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        {data && data.length > 0 && (
          <Paper elevation={0} sx={{ marginTop: '10px' }}>
            <DataGrid
              rows={data}
              columns={columns}
              initialState={{
                pagination: {
                  paginationModel: {
                    pageSize: 100,
                  },
                },
              }}
              pageSizeOptions={[100]}
              disableRowSelectionOnClick
              getRowId={getId}
            />
          </Paper>
        )}
      </div>
      <Paper elevation={2} sx={{ padding: '10px', margin: '10px' }}>
        <p style={{ padding: '0px', margin: '0px' }}>
          Technician with more intervention waiting
        </p>
      </Paper>
      <Grid container>
        {dataChart &&
          dataChart.map((index) => {
            return (
              <Grid
                key={index.code}
                item
                lg={3}
                xs={6}
                sm={4}
                md={4}
                sx={{ padding: '2px' }}
              >
                <Paper
                  className="paperNumber"
                  onClick={(e) => openDataTech(e, index.code)}
                  sx={{ cursor: 'pointer', padding: '5px' }}
                >
                  <Typography sx={style.name} noWrap>
                    {returnName(index.code)}
                  </Typography>
                  <Typography sx={style.code} noWrap>
                    {index.code}
                  </Typography>
                  <Typography sx={style.number} className="numberTech" noWrap>
                    {index.result.length}
                  </Typography>
                  <div style={{ display: 'flex' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Dot color="error" size={5} />
                      <p
                        style={{
                          padding: '0px',
                          fontSize: '10px',
                          margin: '0px',
                          marginLeft: '5px',
                          fontWeight: 'bolder',
                        }}
                      >
                        {ReturnDelai('OUT SLA', 'encours', index.result)}
                      </p>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        marginLeft: '20px',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Dot color="success" size={5} />
                      <p
                        style={{
                          padding: '0px',
                          fontSize: '10px',
                          margin: '0px',
                          marginLeft: '5px',
                          fontWeight: 'bolder',
                        }}
                      >
                        {ReturnDelai('IN SLA', 'encours', index.result)}
                      </p>
                    </div>
                  </div>
                </Paper>
              </Grid>
            );
          })}
      </Grid>
      {clientselect && (
        <Popup open={open} setOpen={setOpen} title="Affectation tech">
          <AffectTech clients={clientselect} />
        </Popup>
      )}

      <Popup open={openFermeture} setOpen={setOpenFermeture} title="Fermeture">
        <RaisonFermeture idPlainte={idPlainte} />
      </Popup>
    </>
  );
}

const style = {
  padding0: {
    padding: '0px',
    margin: '0px',
    textAlign: 'center',
  },
  name: { textAlign: 'center', fontWeight: 'bolder', fontSize: '10px' },
  code: { textAlign: 'center', fontSize: '10px' },
  number: {
    textAlign: 'center',
    fontWeight: 'bolder',
    fontSize: '20px',
  },
  paper: {
    padding: '10px',
    height: '100%',
  },
  subTitle: {
    padding: '0px',
    margin: '0px',
    textAlign: 'center',
    fontSize: '10px',
  },
  view: {
    textAlign: 'right',
    padding: '0px',
    margin: '0px',
    fontSize: '10px',
    cursor: 'pointer',
    color: 'blue',
    fontWeight: 'bolder',
  },
  papierthismonth: {
    display: 'flex',
  },
};

export default React.memo(ThisMonth_Tech);
