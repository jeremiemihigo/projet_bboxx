import { Delete } from "@mui/icons-material";
import SendIcon from "@mui/icons-material/Send";
import { Alert, Button, CircularProgress, Grid, Paper } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Input } from "antd";
import axios from "axios";
import LoadingImage from "Control/Loading";
import React from "react";
import { useSelector } from "react-redux";
import { config, lien } from "static/Lien";
import * as xlsx from "xlsx";
import "./style.css";
// import DirectionSnackbar from "../static/SnackBar";

function Parametre() {
  const user = useSelector((state) => state.user?.user);
  const [excelData, setExcelData] = React.useState();
  const [excelFileError, setExcelFileError] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [deleting, setDelete] = React.useState(false);

  const readUploadFile = (e) => {
    e.preventDefault();
    if (e.target.files) {
      setLoading(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = e.target.result;
        const workbook = xlsx.read(data, { type: "array" });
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
      const response = await axios.post(lien + "/paramatre", {
        data: excelData,
      });
      console.log(response);
    } catch (error) {
      setExcelFileError(error);
    }
  };
  const DeleteAll = () => {
    setDelete(true);
    axios
      .delete(lien + "/deleteParams", config)
      .then((response) => {
        if (response) {
          window.location.replace("/clients");
        }
      })
      .catch(function (err) {
        console.log(err);
      });
  };

  const [load, setLoad] = React.useState(true);
  const [data, setData] = React.useState([]);
  const laodingPage = async () => {
    try {
      const response = await axios.get(
        `${lien}/readAllCustomersSystem`,
        config
      );
      if (response.status === 200) {
        setData(response.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoad(false);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      await laodingPage();
    };
    initialize();
  }, []);

  const columns = [
    {
      field: "customer_id",
      headerName: "Customer_id",
      width: 150,
      editable: false,
    },
    {
      field: "customer_name",
      headerName: "Customer_name",
      width: 200,
      editable: false,
    },
    {
      field: "region",
      headerName: "Region",
      width: 100,
      editable: false,
    },
    {
      field: "shop",
      headerName: "Shop",
      width: 130,
      editable: false,
    },
    {
      field: "id_account_manager",
      headerName: "Id_account_manager",
      width: 100,
      editable: false,
    },
    {
      field: "NameManager",
      headerName: "Name account manager",
      width: 300,
      editable: false,
      renderCell: (p) => {
        return <>{p.row.agent.length > 0 ? p.row.agent[0].nom : ""}</>;
      },
    },
    {
      field: "engagement",
      headerName: "Engagement",
      width: 90,
      editable: false,
    },
    {
      field: "sat",
      headerName: "Sat",
      width: 250,
      editable: false,
    },
  ];

  return (
    <div>
      {excelFileError && (
        <div className="mb-4">
          <Alert severity="warning" variant="standard">
            {excelFileError && excelFileError}
          </Alert>
        </div>
      )}
      {(user && user.fonction === "admin") ||
        (user.fonction === "superUser" && (
          <form className="form-group" autoComplete="off">
            <Grid container>
              <Grid item lg={6}>
                <form>
                  <Input
                    type="file"
                    name="upload"
                    id="upload"
                    onChange={readUploadFile}
                  />
                </form>
              </Grid>
              <Grid item lg={3}>
                <Button
                  disabled={loading}
                  color="primary"
                  variant="contained"
                  onClick={() => sendData()}
                  sx={{ marginLeft: "10px" }}
                >
                  {loading && (
                    <CircularProgress
                      size={15}
                      sx={{ marginRight: "15px" }}
                      color="inherit"
                    />
                  )}{" "}
                  {!loading && <SendIcon fontSize="small" />}
                  <span
                    style={{ fontSize: "12px", padding: "0px", margin: "0px" }}
                  >
                    {loading ? "Sending..." : "Envoyer"}
                  </span>
                </Button>
                <Button
                  disabled={deleting}
                  onClick={() => DeleteAll()}
                  color="warning"
                  variant="contained"
                  sx={{ marginLeft: "10px" }}
                >
                  <Delete fontSize="small" />{" "}
                  <span
                    style={{ fontSize: "12px", padding: "0px", margin: "0px" }}
                  >
                    Delete all
                  </span>
                </Button>
              </Grid>
            </Grid>
          </form>
        ))}
      <div>{load && <LoadingImage />}</div>
      {data.length > 0 && (
        <Paper sx={{ marginTop: "10px" }}>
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
