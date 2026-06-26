import { FilePdfOutlined } from "@ant-design/icons";
import { Add, NextPlan } from "@mui/icons-material";
import { Box, Fab, Paper, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import LoadingImage from "Control/Loading";
import React from "react";
import { useNavigate } from "react-router";
import { config, lien_intervention } from "static/Lien";
import Popup from "static/Popup";
import ConfigInterventionForm from "./Formulaire";

function ConfigInterventions() {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const [load, setLoad] = React.useState(true);
  const [data, setData] = React.useState([]);
  const loading = async () => {
    try {
      setLoad(true);
      const response = await axios.get(
        `${lien_intervention}/readIntervention/all`,
        config,
      );
      if (response.status === 200) {
        setData(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      await loading();
    };
    initialize();
  }, []);
  const navigation = useNavigate();
  const changeDirection = (link, intervention) => {
    navigation(`${link}`, { state: intervention });
  };
  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 150,
      editable: false,
    },
    {
      field: "title",
      headerName: "Title",
      width: 400,
      editable: false,
    },
    {
      field: "a",
      headerName: "Porté",
      width: 100,
      editable: false,
      renderCell: (p) => {
        return (
          <>
            {p.row.publique ? (
              <Box
                sx={{
                  bgcolor: theme.palette.success.main,
                  borderRadius: "5px",
                  textAlign: "center",
                  padding: "0px 10px",
                }}
              >
                Public
              </Box>
            ) : (
              <Box
                sx={{
                  bgcolor: theme.palette.warning.main,
                  borderRadius: "5px",
                  padding: "0px 10px",
                  textAlign: "center",
                }}
              >
                Private
              </Box>
            )}
          </>
        );
      },
    },

    {
      field: "options",
      headerName: "Options",
      width: 250,
      editable: false,
      renderCell: (p) => {
        return (
          <div style={{ display: "flex", gap: "15px", cursor: "pointer" }}>
            <Typography
              component="div"
              onClick={() => changeDirection("form", p.row.id)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <NextPlan fontSize="small" />
              <span>Form</span>
            </Typography>
            <Typography
              component="div"
              onClick={() => changeDirection("report", p.row.id)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <FilePdfOutlined fontSize="small" />
              <span>Report</span>
            </Typography>
          </div>
        );
      },
    },
  ];
  return (
    <div>
      <Paper
        sx={{
          padding: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography
          component="p"
          sx={{ fontSize: "20px", fontWeight: "bolder" }}
        >
          Configurer une intervention
        </Typography>
        <Fab onClick={() => setOpen(true)} size="small" color="primary">
          <Add fontSize="small" />
        </Fab>
      </Paper>
      {load ? (
        <LoadingImage />
      ) : (
        <div style={{ display: "flex", justifyContent: "center" }}>
          {data.length > 0 ? (
            <Paper
              sx={{
                marginTop: "10px",
              }}
            >
              <DataGrid
                rows={data}
                columns={columns}
                initialState={{
                  pagination: {
                    paginationModel: {
                      pageSize: 50,
                    },
                  },
                }}
                pageSizeOptions={[50]}
                checkboxSelection
              />
            </Paper>
          ) : (
            <p></p>
          )}
        </div>
      )}
      <Popup open={open} setOpen={setOpen} title="Configuration intervention">
        <ConfigInterventionForm data={data} setData={setData} />
      </Popup>
    </div>
  );
}

export default ConfigInterventions;
