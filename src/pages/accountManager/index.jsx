import { Search } from '@mui/icons-material';
import SendIcon from '@mui/icons-material/Send';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  Paper,
  Typography,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import axios from 'axios';
import AutoComplement from 'Control/AutoComplet';
import SimpleBackdrop from 'Control/Backdrop';
import DirectionSnackbar from 'Control/SnackBar';
import React from 'react';
import { useSelector } from 'react-redux';
import ExcelButton from 'static/ExcelButton';
import { config, lien } from 'static/Lien';
import Selected from 'static/Select';
import * as xlsx from 'xlsx';
import './style.css';

const select = [
  { id: 1, title: 'Shop', value: 'shop' },
  { id: 2, title: 'Region', value: 'region' },
  { id: 3, title: 'Overall', value: 'overall' },
];
function Parametre() {
  const user = useSelector((state) => state.user?.user);
  const [excelData, setExcelData] = React.useState();
  const [excelFileError, setExcelFileError] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [message, setMessage] = React.useState('');

  const readUploadFile = (e) => {
    e.preventDefault();
    if (e.target.files) {
      setLoading(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = e.target.result;
        const workbook = xlsx.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = xlsx.utils.sheet_to_json(worksheet);
        setExcelData(json);
        setLoading(false);
      };
      reader.readAsArrayBuffer(e.target.files[0]);
    }
  };

  const sendData = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        lien + '/paramatre',
        { data: excelData },
        config
      );
      console.log(response);
      if (response.status === 200) {
        setMessage(response.data);
        setLoading(false);
      }
    } catch (error) {
      setExcelFileError(error);
    }
  };

  const [data, setData] = React.useState([]);
  const laodingPage = async () => {
    let recherche = {};
    recherche.key = valueSelect;
    recherche.value =
      valueSelect === 'shop'
        ? idShop?.idShop
        : valueSelect === 'region' && idZone?.idZone;
    let dataTosearch = {};
    if (recherche.key !== 'overall') {
      dataTosearch.key = recherche.key;
      dataTosearch.value = recherche.value;
    }
    try {
      const response = await axios.post(
        `${lien}/readAllCustomeram`,
        dataTosearch,
        config
      );
      if (response.status === 200) {
        setData(response.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      field: 'customer_id',
      headerName: 'Customer_id',
      width: 150,
      editable: false,
    },
    {
      field: 'customer_name',
      headerName: 'Customer_name',
      width: 200,
      editable: false,
    },
    {
      field: 'region',
      headerName: 'Region',
      width: 100,
      editable: false,
    },
    {
      field: 'shop',
      headerName: 'Shop',
      width: 130,
      editable: false,
    },
    {
      field: 'id_account_manager',
      headerName: 'Id_account_manager',
      width: 100,
      editable: false,
    },
    {
      field: 'agent_name',
      headerName: 'Name account manager',
      width: 300,
      editable: false,
    },
    {
      field: 'engagement',
      headerName: 'Engagement',
      width: 90,
      editable: false,
    },
    {
      field: 'tot_to_payed',
      headerName: 'Tot_to_payed',
      width: 90,
      editable: false,
      renderCell: (p) => {
        return <>${p.row.tot_to_payed}</>;
      },
    },
    {
      field: 'sat',
      headerName: 'Sat',
      width: 250,
      editable: false,
    },
  ];

  const donnertemplate = [
    {
      customer_id: '',
      customer_name: '',
      customer_cu: '',
      region: '',
      shop: '',
      sat: '',
      id_account_manager: '',
      engagement: '',
      tot_to_payed: '',
    },
  ];
  const [valueSelect, setValueSelect] = React.useState('');
  const [idShop, setValeurShop] = React.useState('');
  const [idZone, setValeurRegion] = React.useState('');
  const [region, setRegion] = React.useState();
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

  function UploadForm() {
    return (
      <Box
        component="form"
        autoComplete="off"
        className="form-group"
        sx={{
          p: 3,
          borderRadius: 3,
          boxShadow: 3,
          backgroundColor: '#fff',

          mx: 'auto',
          mt: 4,
        }}
      >
        {message !== '' && <DirectionSnackbar message={message} />}
        {loading && (
          <SimpleBackdrop
            open={loading}
            title="Please wait..."
            taille="10rem"
          />
        )}
        <Typography
          variant="h6"
          sx={{
            mb: 2,
            fontWeight: 600,
            color: 'primary.main',
            textAlign: 'center',
          }}
        >
          Import file (This operation will modify the existing data.)
        </Typography>

        <Grid container alignItems="center" spacing={2}>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                border: '2px dashed #ccc',
                borderRadius: 2,
                p: 2,
                textAlign: 'center',
                cursor: 'pointer',
                '&:hover': { borderColor: 'primary.main' },
              }}
              onClick={() => document.getElementById('upload').click()}
            >
              <Typography variant="body2" sx={{ mb: 1 }}>
                Select file
              </Typography>
              <input
                type="file"
                name="upload"
                id="upload"
                onChange={readUploadFile}
                style={{ display: 'none' }}
              />
            </Box>
          </Grid>

          <Grid
            item
            xs={12}
            md={6}
            sx={{ textAlign: 'center', display: 'flex' }}
          >
            <Button
              disabled={loading}
              color="primary"
              variant="contained"
              onClick={sendData}
              sx={{ mr: 1, minWidth: 120, borderRadius: 2 }}
            >
              {loading ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <SendIcon fontSize="small" sx={{ mr: 1 }} />
              )}
              {loading ? 'In process...' : 'Update existing data'}
            </Button>
            <ExcelButton
              data={donnertemplate}
              title="Download template"
              fileName="Template.xlsx"
            />
          </Grid>
        </Grid>
      </Box>
    );
  }

  return (
    <div>
      {excelFileError && (
        <div className="mb-4">
          <Alert severity="warning" variant="standard">
            {excelFileError && excelFileError}
          </Alert>
        </div>
      )}
      {(user && user.fonction === 'admin') ||
        (user.fonction === 'superUser' && <UploadForm />)}

      <Paper elevation={1} sx={{ marginTop: '10px', padding: '10px' }}>
        <Grid container>
          <Grid item lg={2} sx={{ padding: '5px' }} sm={3} xs={12} md={3}>
            <Selected
              label="Filtrer par"
              size="small"
              data={select}
              value={valueSelect}
              setValue={setValueSelect}
            />
          </Grid>

          {region && valueSelect !== 'overall' && (
            <Grid item lg={2} sx={{ padding: '5px' }} sm={3} xs={8} md={3}>
              <AutoComplement
                value={idZone}
                size="small"
                setValue={setValeurRegion}
                options={region}
                title="Selectionnez la region"
                propr="denomination"
              />
            </Grid>
          )}
          {idZone !== '' && valueSelect === 'shop' && (
            <Grid item lg={2} sm={3} xs={8} md={3} sx={{ padding: '5px' }}>
              <AutoComplement
                value={idShop}
                setValue={setValeurShop}
                options={idZone.shop}
                title="Shop"
                size="small"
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
              onClick={() => laodingPage()}
            >
              {loading ? (
                <CircularProgress size={12} />
              ) : (
                <Search fontSize="small" />
              )}
            </Button>
          </Grid>
        </Grid>
      </Paper>
      {data.length > 0 && (
        <Paper sx={{ marginTop: '10px' }}>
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
          />
        </Paper>
      )}
    </div>
  );
}

export default Parametre;
