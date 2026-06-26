import { Add } from "@mui/icons-material";
import { Chip, Fab, Grid } from "@mui/material";
import React from "react";
import Popup from "static/Popup";
import ContextOntime from "./context";
import Creation from "./Creation";
import Formulaire from "./Creation/Formulaire";
import "./ontime.css";
import Settings from "./Settings";
import FormulaireSetting from "./Settings/Formulaire";
function Ontime() {
  const [select, setSelect] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  const [composant, setComposant] = React.useState("");
  return (
    <ContextOntime>
      <div className="headerontime">
        <Grid
          onClick={() => setSelect(0)}
          component="div"
          className={select === 0 ? "creation select" : "creation"}
        >
          <p>Settings</p>
          <div className="addissue">
            <Fab
              size="small"
              color="primary"
              onClick={() => {
                setComposant("setting");
                setOpen(true);
              }}
            >
              <Add fontSize="small" />
            </Fab>
          </div>
        </Grid>
        <Grid
          onClick={() => setSelect(1)}
          component="div"
          className={select === 1 ? "creation select" : "creation"}
        >
          <p>Pending cases</p>
          <div className="addissue">
            <Fab
              size="small"
              color="primary"
              onClick={() => {
                setComposant("creation");
                setOpen(true);
              }}
            >
              <Add fontSize="small" />
            </Fab>
          </div>
        </Grid>
        <Grid
          onClick={() => setSelect(2)}
          component="div"
          className={
            select === 2
              ? "creation verification select"
              : "creation verification"
          }
        >
          <p>Cases already validated</p>
          <Chip label="500" />
        </Grid>
        <Grid
          onClick={() => setSelect(3)}
          component="div"
          className={
            select === 3
              ? "creation verification select"
              : "creation verification"
          }
        >
          <p>Dismissed cases</p>
          <Chip label="500" />
        </Grid>
      </div>

      {select === 0 && <Settings />}
      {select === 1 && <Creation statut="PENDING" />}
      {select === 2 && <Creation statut="APPROVED" />}
      {select === 3 && <Creation statut="REJECTED" />}
      <Popup open={open} setOpen={setOpen} title="Add">
        {composant === "setting" ? <FormulaireSetting /> : <Formulaire />}
      </Popup>
    </ContextOntime>
  );
}

export default Ontime;
