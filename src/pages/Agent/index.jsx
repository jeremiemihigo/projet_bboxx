import { Block, Edit, RestartAlt } from "@mui/icons-material";
import {
  Button,
  CircularProgress,
  Fab,
  Grid,
  Paper,
  Tooltip,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import LoadingImage from "Control/Loading";
import axios from "axios";
import React, { memo } from "react";
import { useSelector } from "react-redux";
import ExcelButton from "static/ExcelButton";
import { config, lien } from "static/Lien";
import Popup from "static/Popup";
import AddAgent from "./Agent";

function AgentListe() {
  const [openAgent, setOpenAgent] = React.useState(false);
  const [openAgentUpdate, setOpenAgentUpdate] = React.useState(false);

  const [agents, setAgents] = React.useState([]);
  const [load, setLoad] = React.useState(true);

  const loadingAgents = async () => {
    try {
      const response = await axios.get(lien + "/agent", config);
      if (response.status === 200) {
        setAgents(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      setLoad(true);
      await loadingAgents();
    };
    initialize();
  }, []);

  const [agentReset, setAgentReset] = React.useState();
  const resetPassword = async (agent) => {
    setAgentReset(agent._id);
    const response = await axios.put(
      lien + "/reset",
      { id: agent._id },
      config,
    );
    if (response.status === 200) {
      setAgents(
        agents.map((x) => (x._id === response.data._id ? response.data : x)),
      );
      setAgentReset();
    }
  };
  const [dataTo, setDataTo] = React.useState();
  const update = (donner, e) => {
    e.preventDefault();
    setDataTo(donner);
    setOpenAgentUpdate(true);
  };
  const [wait, setWait] = React.useState("");
  const bloquer = async (agent) => {
    setWait(agent._id);
    let data = { id: agent._id, value: !agent.active };
    const response = await axios.put(lien + "/bloquer", data, config);
    if (response.status === 200) {
      setAgents(
        agents.map((x) => (x._id === response.data._id ? response.data : x)),
      );
      setWait("");
    }
  };
  const user = useSelector((state) => state.user?.user);

  const returnDataExcel = () => {
    const donner = agents.map((index) => {
      return {
        nom: index.nom,
        codeAgent: index.codeAgent,
        region: index.region.denomination,
        shop: index.shop[0]?.shop,
        telephone: index.telephone,
        fonction: index.fonction,
        status: index.active ? "Actif" : "Inactif",
      };
    });
    return donner;
  };

  const columns = [
    {
      field: "nom",
      headerName: "Full name",
      width: 300,
      editable: false,
    },
    {
      field: "codeAgent",
      headerName: "ID Agent",
      width: 100,
      editable: false,
    },

    {
      field: "region",
      headerName: "Region",
      width: 100,
      editable: false,
      renderCell: (params) => {
        return params.row.region.denomination;
      },
    },
    {
      field: "shop",
      headerName: "Shop",
      width: 130,
      editable: false,
      renderCell: (params) => {
        return params.row.shop[0]?.shop;
      },
    },
    {
      field: "telephone",
      headerName: "Contact number",
      width: 100,
      editable: false,
    },
    {
      field: "fonction",
      headerName: "Function",
      width: 140,
      editable: false,
    },
    {
      field: "status",
      headerName: "Account status",
      width: 90,
      editable: false,
      renderCell: (params) => {
        return (
          <span
            style={{
              color: `${params.row.active ? "blue" : "red"}`,
              fontWeight: "bolder",
            }}
          >
            {params.row.active ? "Actif" : "Inactif"}
          </span>
        );
      },
    },
    {
      field: "pass",
      headerName: "Default password",
      width: 100,
      editable: false,
      renderCell: (params) => {
        return (
          <span>{params.row.first ? params.row.pass : "Just edited"}</span>
        );
      },
    },
    {
      field: "savedBy",
      headerName: "saved By",
      width: 100,
      editable: false,
    },
    {
      field: "resetBy",
      headerName: "Reset By",
      width: 100,
      editable: false,
    },
    {
      field: "bloquedBy",
      headerName: "bloqued By",
      width: 100,
      editable: false,
    },
    {
      field: "idvm",
      headerName: "Connect to",
      width: 100,
      editable: false,
    },

    {
      field: "action",
      headerName: "Edit; Reset; Bloc account",
      width: 180,
      editable: false,
      renderCell: (params) => {
        return (
          <>
            {user?.fonction === "superUser" && (
              <Tooltip title="Modifiez">
                <Fab
                  color="primary"
                  size="small"
                  onClick={(e) => update(params.row, e)}
                >
                  <Edit fontSize="small" />
                </Fab>
              </Tooltip>
            )}

            <div style={{ margin: "10px" }}>
              {params.row._id === agentReset ? (
                <Fab color="primary" size="small">
                  <CircularProgress size={15} color="inherit" />
                </Fab>
              ) : (
                <Tooltip title="Réinitialisez ses accès">
                  <Fab
                    color="success"
                    size="small"
                    onClick={() => resetPassword(params.row)}
                  >
                    <RestartAlt fontSize="small" />
                  </Fab>
                </Tooltip>
              )}
            </div>
            {user?.fonction === "superUser" && (
              <Tooltip title={params.row.active ? "Bloquer" : "Débloquer"}>
                <Fab
                  color="warning"
                  size="small"
                  onClick={() => bloquer(params.row)}
                >
                  {wait === params.row._id ? (
                    "Wait"
                  ) : (
                    <Block fontSize="small" />
                  )}
                </Fab>
              </Tooltip>
            )}
          </>
        );
      },
    },
  ];
  const totalWidth = columns.reduce((acc, col) => acc + (col.width || 0), 0);

  return (
    <>
      {load ? (
        <LoadingImage />
      ) : (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Paper sx={{ width: totalWidth, overflowX: "auto" }}>
              {agents && (
                <div>
                  {user?.fonction === "superUser" && (
                    <Grid container>
                      <Grid item lg={2} xs={6} sx={{ padding: "5px" }}>
                        <div>
                          <Button
                            fullWidth
                            onClick={() => setOpenAgent(true)}
                            variant="contained"
                            color="primary"
                          >
                            Ajoutez_un_agent
                          </Button>
                        </div>
                      </Grid>
                      <Grid item lg={2} xs={6} sx={{ padding: "5px" }}>
                        <div>
                          {agents && (
                            <ExcelButton
                              data={returnDataExcel()}
                              title="Export to excel"
                              fileName="agents.xlsx"
                            />
                          )}
                        </div>
                      </Grid>

                      {/* <ExcelFile /> */}
                    </Grid>
                  )}
                  <DataGrid
                    rows={agents}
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
            </Paper>
          </div>
          {agents.length > 0 && (
            <Popup
              open={openAgent}
              setOpen={setOpenAgent}
              title="Ajoutez un agent"
            >
              <AddAgent agents={agents} setAgent={setAgents} />
            </Popup>
          )}
          <Popup
            open={openAgentUpdate}
            setOpen={setOpenAgentUpdate}
            title="Modifier l'agent"
          >
            <AddAgent data={dataTo} />
          </Popup>
        </>
      )}
    </>
  );
}

export default memo(AgentListe);
