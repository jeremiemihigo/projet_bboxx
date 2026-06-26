import { AppBar, Grid, Toolbar, Typography } from "@mui/material";
import Call from "pages/Portofolio/Feedback/Call";
import Historical from "pages/Portofolio/Feedback/Historical";
import Liste from "pages/Portofolio/Feedback/Liste";
import { useLocation } from "react-router";
import Context from "./Context";
import "./feedback.style.css";

function AcceuilPage() {
  const location = useLocation();
  const statistique = location.state;
  return (
    <Context>
      <AppBar
        sx={{
          position: "relative",
          color: "#002d72",
          fontWeight: "bolder",
          background: "white",
        }}
      >
        <Toolbar>
          <Grid container>
            <Grid item lg={9} sx={{ display: "flex", alignItems: "center" }}>
              <Typography
                noWrap
                sx={{ ml: 2, fontSize: "25px", flex: 1 }}
                variant="p"
                component="div"
              >
                {`${statistique.remind} remind; ${statistique.reachable} Reachable; ${statistique.unreachable} Unreacheable ; ${statistique.pending} Pending`}
              </Typography>
            </Grid>
            <Grid item lg={3}>
              <Typography
                noWrap
                sx={{ fontSize: "25px", flex: 1, padding: 0, margin: 0 }}
                variant="p"
                component="div"
              >
                Late and Default calls
              </Typography>
            </Grid>
          </Grid>
        </Toolbar>
      </AppBar>
      <Grid container className="fcontainer">
        <Grid item lg={3} sx={{ height: "100%" }}>
          <Liste />
        </Grid>
        <Grid item lg={7}>
          <Call />
        </Grid>
        <Grid item lg={2}>
          <Historical />
        </Grid>
      </Grid>
    </Context>
  );
}

export default AcceuilPage;
