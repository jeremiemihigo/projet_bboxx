import { Search } from "@mui/icons-material";
import { Button, Grid } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Input } from "antd";
import axios from "axios";
import Dot from "components/@extended/Dot";
import LoadingImage from "Control/Loading";
import React from "react";
import ExcelButton from "static/ExcelButton";
import { account_manager, config } from "static/Lien";

function Accountmanager() {
  const [load, setLoad] = React.useState(false);
  const [data, setData] = React.useState([]);
  const [dates, setDates] = React.useState({ debut: "", fin: "" });

  const loading = async () => {
    try {
      setLoad(true);
      const result = await axios.post(
        `${account_manager}/rapportAccountManager`,
        dates,
        config
      );
      if (result.status === 200) {
        setData(result.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoad(false);
    }
  };
  const columns = [
    {
      field: "codeAgent",
      headerName: "ID Agent",
      width: 100,
      editable: false,
    },
    {
      field: "nom",
      headerName: "Full name",
      width: 300,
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
      field: "eligibility",
      headerName: "Eligibility",
      width: 120,
      editable: false,
      renderCell: (p) => {
        return (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "5px",
            }}
          >
            <Dot
              color={p.row.eligibility === "Eligible" ? "success" : "error"}
            />
            <p style={{ marginLeft: "10px" }}> {p.row.eligibility}</p>
          </div>
        );
      },
    },
    {
      field: "Portfolio_size",
      headerName: "Portfolio_size",
      width: 90,
      editable: false,
    },
    {
      field: "nombre_de_visite",
      headerName: "Nombre_de_visite",
      width: 150,
      editable: false,
    },
  ];

  const totalWidth = columns.reduce((acc, col) => acc + (col.width || 0), 0);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ width: totalWidth }}>
        <Grid container>
          <Grid item lg={3} sm={4} xs={6} md={3} sx={{ padding: "5px" }}>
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
          <Grid item lg={3} sm={4} xs={6} md={3} sx={{ padding: "5px" }}>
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
          <Grid item lg={3} sm={2} xs={6} md={3} sx={{ padding: "5px" }}>
            <Button
              onClick={() => loading()}
              fullWidth
              color="primary"
              variant="contained"
              disabled={load}
            >
              <Search fontSize="small" />
            </Button>
          </Grid>
          {!load && data.length > 0 && (
            <Grid item lg={3} sm={2} xs={6} md={3} sx={{ padding: "5px" }}>
              <ExcelButton
                data={data}
                title="Export file"
                fileName="Account_manager_visits.xlsx"
              />
            </Grid>
          )}
        </Grid>
        {load && <LoadingImage />}
        {!load && data.length > 0 && (
          <div>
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
          </div>
        )}
      </div>
    </div>
  );
}

export default Accountmanager;
