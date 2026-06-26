import { Button, Paper } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import NoCustomer from "components/Attente";
import LoadingImage from "Control/Loading";
import moment from "moment";
import React from "react";
import { config, lien_ontime } from "static/Lien";
import { CreateContexteOntime } from "../context";

function Creation({ statut }) {
  const { data_ontime, setDataOntime } = React.useContext(CreateContexteOntime);
  const [load, setLoad] = React.useState(true);

  const loading = async () => {
    try {
      setLoad(true);
      const response = await axios.get(
        `${lien_ontime}/readcustomer/${statut}`,
        config
      );
      if (response.status === 200) {
        const donner = response.data.map((index) => {
          return {
            ...index,
            id: index._id,
            date: moment(index.date).format("DD-MM-YYYY"),
            daily_rate: index.daily_rate ? "$" + index.daily_rate : "",
            tot_contrat: index.tot_contrat ? "$" + index.tot_contrat : "",
            tot_paid: index.tot_paid ? "$" + index.tot_paid : "",

            somme:
              index.type_bonus === "Ontime only bonus"
                ? "$" +
                  (index.days ? index.days : 0) /
                    (index.daily_rate ? index.daily_rate : 0)
                : "",

            gap:
              index.type_bonus === "Ontime only bonus"
                ? "$" +
                  ((index.tot_contrat ? index.tot_contrat : 0) -
                    (index.tot_paid ? index.tot_paid : 0))
                : "",

            raison:
              index.ticket.length > 0
                ? index.ticket[0].designation
                : index.num_ticket,
          };
        });
        setDataOntime(donner);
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
  const columns = [
    {
      field: "date",
      headerName: "Date",
      width: 100,
      editable: false,
    },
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
      field: "shop",
      headerName: "Shop",
      width: 200,
      editable: false,
    },
    {
      field: "statut",
      headerName: "statut",
      width: 100,
      editable: false,
    },
    {
      field: "type_bonus",
      headerName: "Type_bonus",
      width: 200,
      editable: false,
    },
    {
      field: "raison",
      headerName: "Raison",
      width: 200,
      editable: false,
    },
    {
      field: "num_ticket",
      headerName: "Num_ticket",
      width: 200,
      editable: false,
    },
    {
      field: "days",
      headerName: "Days",
      width: 70,
      editable: false,
    },
    {
      field: "daily_rate",
      headerName: "Daily_rate",
      width: 70,
      editable: false,
    },
    {
      field: "somme",
      headerName: "Somme",
      width: 70,
      editable: false,
    },
    {
      field: "tot_contrat",
      headerName: "tot_contrat",
      width: 70,
      editable: false,
    },
    {
      field: "tot_paid",
      headerName: "tot_paid",
      width: 70,
      editable: false,
    },
    {
      field: "gap",
      headerName: "Gap",
      width: 70,
      editable: false,
    },
  ];
  const [selectedIds, setSelectedIds] = React.useState([]);

  const handleSelectionChange = (newSelection) => {
    setSelectedIds(newSelection);
  };
  const sendData = async (statut) => {
    try {
      const response = await axios.post(
        `${lien_ontime}/verification`,
        {
          ids: selectedIds,
          statut,
        },
        config
      );
      if (response.status === 200) {
        loading();
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <div style={{ marginTop: "20px" }}>{load && <LoadingImage />}</div>
      {!load && (
        <div>
          {data_ontime && data_ontime.length > 0 ? (
            <Paper sx={{ padding: "10px", marginTop: "10px" }}>
              {statut === "PENDING" && (
                <div style={{ display: "flex", gap: "10px" }}>
                  <Button
                    disabled={selectedIds.length > 0 ? false : true}
                    variant="contained"
                    color="success"
                    onClick={() => sendData("APPROVED")}
                  >
                    Approved
                  </Button>
                  <Button
                    disabled={selectedIds.length > 0 ? false : true}
                    variant="contained"
                    color="warning"
                    onClick={() => sendData("REJECTED")}
                  >
                    Rejected
                  </Button>
                  <Button
                    disabled={selectedIds.length > 0 ? false : true}
                    variant="contained"
                    color="secondary"
                    onClick={() => sendData("PENDING")}
                  >
                    Pending
                  </Button>
                </div>
              )}
              <DataGrid
                rows={data_ontime}
                columns={columns}
                checkboxSelection
                pageSizeOptions={[50]}
                initialState={{
                  pagination: { paginationModel: { pageSize: 50 } },
                }}
                onRowSelectionModelChange={handleSelectionChange}
              />
            </Paper>
          ) : (
            <NoCustomer texte="No data found" />
          )}
        </div>
      )}
    </>
  );
}

export default Creation;
