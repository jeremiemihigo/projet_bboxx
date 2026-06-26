import { Grid, Paper } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import React from "react";
import { config, lien_ontime } from "static/Lien";
import { CreateContexteOntime } from "../context";

function Settings() {
  const { setDataSetting, data_settings } =
    React.useContext(CreateContexteOntime);
  const loading = async () => {
    try {
      const response = await axios.get(`${lien_ontime}/readTicket`, config);
      if (response.status === 200) {
        setDataSetting(response.data);
      }
    } catch (error) {
      console.log(error.message);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      loading();
    };
    initialize();
  }, []);
  const columns = [
    {
      field: "designation",
      headerName: "Désignation",
      width: 500,
      editable: false,
    },
    {
      field: "num_ticket",
      headerName: "Num_ticket",
      width: 200,
      editable: false,
    },
  ];
  return (
    <Grid container sx={{ marginTop: "10px" }}>
      <Grid item lg={2}></Grid>
      <Grid item lg={6}>
        <Paper elevation={0}>
          {data_settings && data_settings.length && (
            <DataGrid
              rows={data_settings}
              columns={columns}
              initialState={{
                pagination: {
                  paginationModel: {
                    pageSize: 50,
                  },
                },
              }}
              pageSizeOptions={[50]}
            />
          )}
        </Paper>
      </Grid>
      <Grid item lg={2}></Grid>
    </Grid>
  );
}

export default Settings;
