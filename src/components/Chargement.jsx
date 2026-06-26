import { Skeleton } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

function Chargement({ taille }) {
  return (
    <div>
      <DataGrid
        rows={Array.from({ length: taille || 100 }, (_, index) => ({
          id: index, // Ajuster l'ID pour le rendre unique
        }))}
        columns={Array.from({ length: 15 }, (_, index) => ({
          field: index,
          headerName: "Loading...",
          width: 100,
          editable: false,
          renderCell: () => {
            return <Skeleton variant="text" sx={{ width: "100%" }} />;
          },
        }))}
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
  );
}

export default Chargement;
