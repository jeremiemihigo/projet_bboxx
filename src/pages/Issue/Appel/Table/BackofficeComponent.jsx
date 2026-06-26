import { Message } from '@mui/icons-material';
import { Fab, Grid, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import NoCustomer from 'components/Attente';
import LoadingImage from 'Control/Loading';
import moment from 'moment';
import React from 'react';
import { TimeCounter } from 'static/Lien';
import { CreateContexteTable } from '../Contexte';
import './backoffice.css';
import Backoffice_Analyse from './Backoffice_Analyse';
import Couleur from './Color';

function BackOfficeComponent({ data, analyse }) {
  const { setPlainteSelect, setSelect } = React.useContext(CreateContexteTable);
  const plainte = [
    'Activation & rafraichissement Canal +',
    'Rafraichissement des chaines canal+',
  ];

  const openChat = (plainte) => {
    setPlainteSelect(plainte);
    setSelect(3);
  };

  const columns = [
    {
      field: 'codeclient',
      headerName: 'Code client',
      width: 120,
      editable: false,
    },
    {
      field: 'property',
      headerName: 'Provenance',
      width: 75,
      editable: false,
    },
    {
      field: 'statut',
      headerName: 'Statut',
      width: 150,
      editable: false,
      renderCell: (params) => {
        return <Couleur text={params.row.statut} />;
      },
    },
    {
      field: 'typePlainte',
      headerName: 'Type Plainte',
      width: 200,
      editable: false,
      renderCell: (p) => {
        return (
          <>
            {p.row.plainte.length > 0
              ? p.row.plainte[0].title
              : p.row.typePlainte}
          </>
        );
      },
    },
    {
      field: 'plainteSelect',
      headerName: 'Plainte',
      width: 250,
      editable: false,
      renderCell: (p) => {
        return (
          <>
            {p.row.typeplaintes.length > 0
              ? p.row.typeplaintes[0].title
              : p.row.plainteSelect}
          </>
        );
      },
    },
    {
      field: 'submitedBy',
      headerName: 'Saved By',
      width: 120,
      editable: false,
    },
    {
      field: 'dateSave',
      headerName: 'Date open',
      width: 75,
      editable: false,
      renderCell: (p) => {
        return moment(p.row.dateSave).format('DD/MM/YYYY');
      },
    },
    {
      field: 'dateClose',
      headerName: 'SLA',
      width: 130,
      editable: false,
      renderCell: (p) => {
        return p.row.open ? (
          TimeCounter(p.row.time_delai)
        ) : (
          <Couleur text={p.row.delai} />
        );
      },
    },
    {
      field: 'open',
      headerName: 'Type',
      width: 75,
      editable: false,
      renderCell: (params) => {
        return <Couleur text={params.row.open ? 'Ouvert' : 'Fermer'} />;
      },
    },
    {
      field: 'Action',
      headerName: 'Action',
      width: 70,
      editable: false,
      renderCell: (params) => {
        return (
          <Fab
            size="small"
            color="primary"
            onClick={() => openChat(params.row)}
          >
            {params.row.message ? (
              params.row.message.length
            ) : (
              <Message fontSize="small" />
            )}
          </Fab>
        );
      },
    },
  ];
  const getId = (p) => {
    return p._id;
  };

  const [filterFn, setFilterFn] = React.useState({
    fn: (items) => {
      return items;
    },
  });
  const handleChanges = () => {
    setFilterFn({
      fn: () => {
        return data.filter(
          (x) =>
            plainte.includes(x.plainteSelect) || plainte.includes(x.typePlainte)
        );
      },
    });
  };
  const totalWidth = columns.reduce((acc, col) => acc + (col.width || 0), 0);
  return (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: '15px',
        }}
      >
        <div style={{ width: totalWidth }}>
          <Paper elevation={4} className="paper__">
            {analyse && <Backoffice_Analyse />}
            <Grid className="otheroption" onClick={() => handleChanges()}>
              <div>
                <p>Canal+</p>
              </div>
            </Grid>
          </Paper>
          {!data && <LoadingImage />}

          <Paper elevation={4}>
            {data && data.length > 0 && (
              <>
                <DataGrid
                  rows={filterFn.fn(data)}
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
              </>
            )}
          </Paper>

          {data && data.length === 0 && (
            <NoCustomer texte="No backoffice complaints" />
          )}
        </div>
      </div>
    </>
  );
}

export default React.memo(BackOfficeComponent);
