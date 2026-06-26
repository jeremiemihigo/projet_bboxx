import { Typography } from "@mui/material";
import Chip from "@mui/material/Chip";
import axios from "axios";
import ConfirmDialog from "Control/ControlDialog";
import DirectionSnackbar from "Control/SnackBar";
import _ from "lodash";
import React from "react";
import { config, lien } from "static/Lien";
import Popup from "static/Popup";
import { CreateContexteAccess } from "../ContextAcces";
import Ajouter from "./Ajouter";

function Index() {
  const { agentadmin } = React.useContext(CreateContexteAccess);
  const agent = _.filter(agentadmin, { validationdt: true, active: true });
  const [message, setMessage] = React.useState("");
  const [confirmDialog, setConfirmDialog] = React.useState({
    isOpen: false,
    title: "",
    subTitle: "",
  });
  const [open, setOpen] = React.useState(false);

  const handleDelete = async (id) => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    });
    const data = {
      idAgent: id,
      data: { validationdt: false },
      unset: {},
    };
    const response = await axios.post(
      `${lien}/edituseradminInfo`,
      data,
      config,
    );
    if (response.status === 200) {
      setMessage("Done");
      setAgentSelect("");
    } else {
      setMessage(JSON.stringify(response.data));
    }
  };
  return (
    <div>
      {message && <DirectionSnackbar message={message} />}
      <Typography
        component="p"
        onClick={() => setOpen(true)}
        style={{
          color: "blue",
          padding: "0px",
          margin: "10px 0px",
          cursor: "pointer",
        }}
      >
        Ajoutez
      </Typography>
      {agent.map((item) => {
        return (
          <Chip
            sx={{ margin: "2px" }}
            key={item._id}
            label={item.nom}
            onDelete={() => {
              setConfirmDialog({
                isOpen: true,
                title: `Voulez-vous suppimer cette acces a l'agent ${item.nom}`,
                subTitle: "",
                onConfirm: () => {
                  handleDelete(item._id);
                },
              });
            }}
          />
        );
      })}
      <Popup
        open={open}
        setOpen={setOpen}
        title="Validation des cas sans demande d'arbitrage"
      >
        <Ajouter />
      </Popup>
      <ConfirmDialog
        confirmDialog={confirmDialog}
        setConfirmDialog={setConfirmDialog}
      />
    </div>
  );
}

export default React.memo(Index);
