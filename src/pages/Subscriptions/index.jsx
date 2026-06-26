import { SearchOutlined } from "@ant-design/icons";
import {
  FormControl,
  Grid,
  InputAdornment,
  OutlinedInput,
  Paper,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import moment from "moment";
import React from "react";
import { config, lien_settings } from "static/Lien";

function IndexSubscriptions() {
  const [data, setData] = React.useState();
  const [load, setLoading] = React.useState(false);
  const loading = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        lien_settings + "/readAllSubscriptions",
        config
      );
      if (response.status === 200) {
        setData(response.data);
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    loading();
  }, []);

  const [filterFn, setFilterFn] = React.useState({
    fn: (items) => {
      return items;
    },
  });
  const handleChanges = (e) => {
    let target = e.target.value;

    setFilterFn({
      fn: (items) => {
        if (target === "") {
          return items;
        } else {
          return items.filter((x) =>
            x.username.toUpperCase().includes(target.toUpperCase())
          );
        }
      },
    });
  };

  const columns = [
    {
      field: "name",
      headerName: "Name",
      width: 200,
      editable: false,
      renderCell: (p) => {
        return (
          <>
            {p.row.agents.length > 0
              ? p.row.agents[0].nom
              : p.row.agentadmins[0].nom}
          </>
        );
      },
    },
    {
      field: "fonction",
      headerName: "Fonction",
      width: 140,
      editable: false,
    },
    {
      field: "username",
      headerName: "Username",
      width: 100,
      editable: false,
    },
    {
      field: "endpoint",
      headerName: "Endpoint",
      width: 600,
      editable: false,
      renderCell: (p) => {
        return <>{p.row.savedSubscription.endpoint}</>;
      },
    },
    {
      field: "createdAt",
      headerName: "Updated At",
      width: 150,
      editable: false,
      renderCell: (params) => {
        return (
          <>
            {params.row.updatedAt ? moment(params.row.updatedAt).fromNow() : ""}
          </>
        );
      },
    },
  ];

  function getRowId(row) {
    return row._id;
  }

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
        {load && (
          <p style={{ textAlign: "center", color: "blue" }}>Loading...</p>
        )}
        <Paper
          elevation={1}
          style={{ marginBottom: "10px", padding: "5px", width: "100%" }}
        >
          <FormControl sx={{ width: "100%" }}>
            <OutlinedInput
              size="small"
              id="header-search"
              startAdornment={
                <InputAdornment position="start">
                  <SearchOutlined />
                </InputAdornment>
              }
              aria-describedby="header-search-text"
              inputProps={{
                "aria-label": "weight",
              }}
              onChange={(e) => handleChanges(e)}
              placeholder="Search by ID"
            />
          </FormControl>
        </Paper>
        <Grid container>
          <Paper elevation={2}>
            {data && data.length > 0 && (
              <DataGrid
                rows={filterFn.fn(data)}
                columns={columns}
                initialState={{
                  pagination: {
                    paginationModel: {
                      pageSize: 50,
                    },
                  },
                }}
                getRowId={getRowId}
                pageSizeOptions={[50]}
                checkboxSelection
                disableRowSelectionOnClick
              />
            )}
          </Paper>
        </Grid>
      </div>
    </div>
  );
}

export default IndexSubscriptions;
