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
import { config, lien } from "static/Lien";

function Index() {
  const [data, setData] = React.useState();
  const [load, setLoading] = React.useState(false);
  const loading = async () => {
    try {
      setLoading(true);
      const response = await axios.get(lien + "/get_corbeille", config);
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
  const increment_hours = (d) => {
    const date = new Date(d);
    // const new_hours = date.getHours() + nombre;
    // date.setHours(new_hours);
    return `${date.getHours()}h${
      date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()
    }`;
  };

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
            x.name.toUpperCase().includes(target.toUpperCase())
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
    },
    {
      field: "createdAt",
      headerName: "Date",
      width: 100,
      editable: false,
      renderCell: (params) => {
        return moment(params.row.createdAt).format("DD-MM-YYYY");
      },
    },
    {
      field: "heure",
      headerName: "Time",
      width: 100,
      editable: false,
      renderCell: (params) => {
        return increment_hours(params.row?.createdAt);
      },
    },
    {
      field: "texte",
      headerName: "what_he_did",
      width: 600,
      editable: false,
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

export default Index;
