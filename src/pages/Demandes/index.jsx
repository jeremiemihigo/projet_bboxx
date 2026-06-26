import { Grid, Paper } from "@mui/material";
import React from "react";
import "./chat.css";
import ContextDemande from "./ContextDemande";
import Liste from "./Liste";
import ReponseAdmin from "./Reponse";

function Demandes() {
  return (
    <ContextDemande>
      <Grid container>
        <Grid item xs={12} md={5} lg={3} sm={5} sx={{ padding: "4px" }}>
          <Paper>
            <Liste />
          </Paper>
        </Grid>
        {/* Ajout d'un 2ème Grid (statique) pour répondre à la consigne */}
        <Grid item xs={12} md={7} lg={9} sm={7}>
          <div className="position_static">
            <ReponseAdmin />
          </div>
        </Grid>
      </Grid>
    </ContextDemande>
  );
}
export default React.memo(Demandes);
