import { Edit } from "@mui/icons-material";
import { Fab, Paper } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import LoadingImage from "Control/Loading";
import Couleur from "pages/Issue/Appel/Table/Color";
import React from "react";
import { config, lien } from "static/Lien";
import Popup from "static/Popup";
import Formulaire from "./Formulaire";

function ChangementAdresse() {
  const [load, setLoad] = React.useState(true);
  const [data, setData] = React.useState([]);
  const laodingPage = async () => {
    try {
      const response = await axios.get(`${lien}/rapportChangementSat`, config);
      if (response.status === 200) {
        const donner = response.data.map((index) => {
          return {
            id: index._id,
            new_sat: index.demande.sat,
            ancien_sat:
              index.customer_systeme.length > 0
                ? index.customer_systeme[0].sat
                : index.satSelect
                ? index.satSelect
                : "",
            commune: index.demande.commune,
            cell: index.demande.cell,
            reference: index.demande.reference,
            contact: index.demande.numero,
            customer_id: index.codeclient,
            customer_name: index.nomClient,
            region: index.region,
            shop: index.shop,
            statut: index.statut,
            codeAgent: index.demandeur.codeAgent,
            agent_name: index.demandeur.nom,
          };
        });
        setData(donner);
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
  const [open, setOpen] = React.useState(false);
  const [dataOpen, setDataOpen] = React.useState("");
  const openPopup = (id) => {
    setDataOpen(id);
    setOpen(true);
  };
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
      width: 250,
      editable: false,
    },
    {
      field: "codeAgent",
      headerName: "ID Agent",
      width: 70,
      editable: false,
    },
    {
      field: "agent_name",
      headerName: "Name agent",
      width: 120,
      editable: false,
    },
    {
      field: "shop",
      headerName: "Shop",
      width: 150,
      editable: false,
    },
    {
      field: "reference",
      headerName: "Reference",
      width: 200,
      editable: false,
    },
    {
      field: "commune",
      headerName: "Commune",
      width: 120,
      editable: false,
    },

    {
      field: "cell",
      headerName: "Cell",
      width: 120,
      editable: false,
    },
    {
      field: "new_sat",
      headerName: "New_sat",
      width: 200,
      editable: false,
    },
    {
      field: "ancien_sat",
      headerName: "Ancien_sat",
      width: 200,
      editable: false,
    },
    {
      field: "statut",
      headerName: "statut",
      width: 150,
      editable: false,
      renderCell: (p) => {
        return <Couleur text={p.row.statut} />;
      },
    },
    {
      field: "option",
      headerName: "Option",
      width: 80,
      editable: false,
      renderCell: (p) => {
        return (
          <Fab size="small" color="primary" onClick={() => openPopup(p.row.id)}>
            <Edit fontSize="small" />
          </Fab>
        );
      },
    },
  ];
  const totalWidth = columns.reduce((acc, col) => acc + (col.width || 0), 0);

  return (
    <div>
      {load && <LoadingImage />}
      {data.length > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Paper sx={{ width: totalWidth, overflowX: "auto" }}>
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
        </div>
      )}
      <Popup open={open} setOpen={setOpen} title="Decisions">
        <Formulaire id={dataOpen} setData={setData} data={data} />
      </Popup>
    </div>
  );
}

export default ChangementAdresse;
