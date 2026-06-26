import { Add, Edit } from "@mui/icons-material";
import { Fab } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import React from "react";
import { config, lien, lien_settings } from "static/Lien";
import Popup from "static/Popup";
import Formulaire from "./Formulaire";
import "./style.css";

function Feedback() {
  const [open, setOpen] = React.useState(false);
  const [data, setData] = React.useState([]);
  const [postes, setPostes] = React.useState();
  const [load, setLoad] = React.useState(false);

  const returnIncharge = (donner) => {
    if (donner && donner?.typecharge === "poste") {
      if (donner.postes) {
        return donner.postes.map((x) => x.title) + "; ";
      } else {
        return "";
      }
    } else {
      if (donner.role) {
        return donner.role.map((x) => x.title) + "; ";
      } else {
        return "";
      }
    }
  };

  const loading = async () => {
    setLoad(true);
    try {
      const response = await axios.get(lien + "/readfeedback/all", config);
      if (response.status === 200) {
        let table = [];
        for (let i = 0; i < response.data.length; i++) {
          table.push({
            idFeedback: response.data[i].idFeedback,
            title: response.data[i].title,
            isAction: response.data[i].isAction,
            verification: response.data[i].verification,
            suivisuperuser: response.data[i].suivisuperuser,
            idRole: returnIncharge(response.data[i]),
            plateforme: response.data[i].plateforme,
            typecharge: response.data[i].typecharge,
            torefresh: response.data[i].torefresh,
            savedby: response.data[i].savedby,
            typeAction: response.data[i].typeAction,
            _id: response.data[i]._id,
          });
        }
        setData(table);
        setLoad(false);
      }
    } catch (error) {
      setLoad(false);
      console.log(error);
    }
  };
  const loadingPoste = async () => {
    try {
      const response = await axios.get(lien_settings + "/readPoste", config);
      if (response.status === 200) {
        setPostes(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const [data_edit, setDataEdit] = React.useState();
  React.useEffect(() => {
    loading();
    loadingPoste();
  }, []);
  const openPopup = (row) => {
    setDataEdit(row);
    setOpen(true);
  };

  const columns = [
    { field: "idFeedback", headerName: "ID", width: 150, editable: false },
    { field: "title", headerName: "Feedback", width: 350, editable: false },
    {
      field: "verification",
      headerName: "Verification",
      width: 70,
      editable: false,
      renderCell: (p) => {
        return (
          <p className={p.row.verification ? "on" : "off"}>
            {p.row.verification ? "True" : "False"}
          </p>
        );
      },
    },
    {
      field: "suivisuperuser",
      headerName: "super User",
      width: 80,
      editable: false,
      renderCell: (p) => {
        return (
          <p className={p.row.suivisuperuser ? "on" : "off"}>
            {p.row.suivisuperuser ? "True" : "False"}
          </p>
        );
      },
    },
    {
      field: "isAction",
      headerName: "Is an Action",
      width: 80,
      editable: false,
      renderCell: (p) => {
        return (
          <p className={p.row.isAction ? "on" : "off"}>
            {p.row.isAction ? "True" : "False"}
          </p>
        );
      },
    },
    {
      field: "torefresh",
      headerName: "Refresh",
      width: 80,
      editable: false,
      renderCell: (p) => {
        return (
          <p className={p.row.torefresh ? "on" : "off"}>
            {p.row.torefresh ? "True" : "False"}
          </p>
        );
      },
    },
    {
      field: "idRole",
      headerName: "In charge",
      width: 300,
      editable: false,
    },
    {
      field: "plateforme",
      headerName: "Plateforme",
      width: 130,
      editable: false,
    },
    {
      field: "typecharge",
      headerName: "Type",
      width: 100,
      editable: false,
    },
    {
      field: "typeAction",
      headerName: "TypeAction",
      width: 100,
      editable: false,
    },
    {
      field: "savedby",
      headerName: "Saved by",
      width: 100,
      editable: false,
    },
    {
      field: "Options",
      headerName: "Edit",
      width: 70,
      editable: false,
      renderCell: (params) => {
        return (
          <Fab
            size="small"
            color="secondary"
            onClick={() => openPopup(params.row)}
          >
            <Edit fontSize="small" />
          </Fab>
        );
      },
    },
  ];
  const returnID = (row) => {
    return row._id;
  };

  return (
    <>
      {load && <p style={{ textAlign: "center" }}>Loading...</p>}
      {!load && data.length > 0 && (
        <>
          <Fab
            size="small"
            color="primary"
            onClick={() => {
              setDataEdit();
              setOpen(true);
            }}
          >
            <Add fontSize="small" />
          </Fab>
          <div>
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
              getRowId={returnID}
              pageSizeOptions={[50]}
              checkboxSelection
              disableRowSelectionOnClick
            />
          </div>
          <Popup open={open} setOpen={setOpen} title="Ajoutez un feedback">
            <Formulaire postes={postes} data={data} setData={setData} />
          </Popup>
          {data_edit && (
            <Popup open={open} setOpen={setOpen} title="Edit">
              <Formulaire
                postes={postes}
                data_edit={data_edit}
                data={data}
                setData={setData}
              />
            </Popup>
          )}
        </>
      )}
    </>
  );
}

export default Feedback;
