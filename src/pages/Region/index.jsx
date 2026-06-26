import { Add } from '@mui/icons-material';
import { Fab, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { config, lien } from 'static/Lien';
import Popup from 'static/Popup';
import AddShop from './AddShop';
import AddZone from './AddZone';

function Region() {
  const [data, setData] = useState();
  const [openShop, setOpenShop] = useState(false);
  const loading = async () => {
    try {
      const response = await axios.get(lien + '/zone', config);
      setData(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    const initialize = async () => {
      await loading();
    };
    initialize();
  }, []);
  const [idZone, setRegion] = React.useState('');
  const openAddShop = (idZone) => {
    setRegion(idZone);
    setOpenShop(true);
  };

  const user = useSelector((state) => state.user.user);
  const columns = [
    {
      field: 'idZone',
      headerName: 'ID_Region',
      width: 100,
      editable: false,
    },
    {
      field: 'denomination',
      headerName: 'REGION',
      width: 150,
      editable: false,
    },
    {
      field: 'shops',
      headerName: 'Shops',
      width: 300,
      editable: false,
      renderCell: (p) => {
        return (
          <>
            {p.row.shop.map((index) => {
              return index.shop + '; ';
            })}
          </>
        );
      },
    },
    {
      field: 'Add',
      headerName: 'Add',
      width: 150,
      editable: false,
      renderCell: (p) => {
        return (
          <Fab
            onClick={() => openAddShop(p.row.idZone)}
            color="primary"
            size="small"
          >
            <Add fontSize="small" />
          </Fab>
        );
      },
    },
  ];
  return (
    <Paper elevation={3} sx={{ padding: '10px' }}>
      {user?.fonction === 'superUser' && <AddZone />}

      <div style={{ display: 'flex' }}>
        <div style={{ width: '50%' }}>
          {data && (
            <DataGrid
              rows={data}
              columns={columns}
              initialState={{
                pagination: {
                  paginationModel: {
                    pageSize: 6,
                  },
                },
              }}
              pageSizeOptions={[6]}
              checkboxSelection
              disableRowSelectionOnClick
            />
          )}
        </div>

        {/* <div>
          <Shop />
        </div> */}
      </div>
      {idZone && (
        <Popup open={openShop} setOpen={setOpenShop} title="Ajoutez un shop">
          <AddShop region={idZone} />
        </Popup>
      )}
    </Paper>
  );
}

export default Region;
