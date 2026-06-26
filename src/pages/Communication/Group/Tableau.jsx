import { Delete, Edit } from "@mui/icons-material";
import { Fab, Paper } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Image } from "antd";
import axios from "axios";
import React from "react";
import { communication, config } from "static/Lien";
import Popup from "static/Popup";
import AddGroup from "./AddGroup";

function Tableau({ information, setInformation, groupSelect }) {
  const [send, setSend] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const removeOne = async (codeAgent, id) => {
    setSend(true);
    try {
      const response = await axios.post(
        `${communication}/removeOne`,
        {
          codeAgent,
          id,
        },
        config
      );
      if (response.status === 200) {
        setSend(false);
        setInformation(information.filter((x) => x.codeAgent !== codeAgent));
      }
    } catch (error) {
      console.log(error);
    }
  };
  const columns = [
    {
      field: "avatar",
      headerName: "#",
      width: 70,
      editable: false,
      renderCell: (p) => {
        return (
          <Image
            width={40}
            height={35}
            style={{ borderRadius: "50%" }}
            src={p.row.filename || "/profile.png"}
            placeholder={
              <Image
                preview={true}
                src={p.row.filename || "/profile.png"}
                // width={200}
              />
            }
          />
        );
      },
    },
    {
      field: "name",
      headerName: "Name",
      width: 300,
      editable: false,
    },
    {
      field: "role",
      headerName: "Role",
      width: 300,
      editable: false,
    },
    {
      field: "poste",
      headerName: "Poste",
      width: 400,
      editable: false,
    },
    {
      field: "Remove",
      headerName: "Remove",
      width: 100,
      editable: false,
      renderCell: (p) => {
        return (
          <>
            {send ? (
              <>Please wait...</>
            ) : (
              <Fab
                color="error"
                size="small"
                onClick={() => removeOne(p.row.codeAgent, p.row.group_id)}
              >
                <Delete fontSize="small" />
              </Fab>
            )}
          </>
        );
      },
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
      <div style={{ width: totalWidth, overflowX: "auto" }}>
        <Paper
          sx={{
            display: "flex",
            alignItems: "center",
            marginBottom: "10px",
            justifyContent: "space-between",
          }}
        >
          <p
            style={{
              fontSize: "20px",
              textAlign: "center",
              padding: "10px",
              margin: 0,
            }}
          >
            Group : {groupSelect.title}
          </p>
          <Edit
            onClick={() => setOpen(true)}
            fontSize="small"
            sx={{ marginRight: "10px", cursor: "pointer" }}
          />
        </Paper>
        {information && information.length > 0 && (
          <Paper>
            <DataGrid
              rows={information}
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
          </Paper>
        )}
      </div>

      <Popup open={open} setOpen={setOpen} title="Edit">
        <AddGroup groupSelect={groupSelect} />
      </Popup>
    </div>
  );
}

export default Tableau;
