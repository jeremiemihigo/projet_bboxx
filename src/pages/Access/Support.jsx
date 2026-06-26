import { SearchOutlined } from "@ant-design/icons";
import {
  Button,
  FormControl,
  InputAdornment,
  OutlinedInput,
  Typography,
} from "@mui/material";
import Chip from "@mui/material/Chip";
import axios from "axios";
import AutoComplement from "Control/AutoComplet";
import ConfirmDialog from "Control/ControlDialog";
import DirectionSnackbar from "Control/SnackBar";
import React from "react";
import { config, lien } from "static/Lien";
import Popup from "static/Popup";
import { CreateContexteAccess } from "./ContextAcces";

function Support() {
  const { agentadmin } = React.useContext(CreateContexteAccess);
  const [message, setMessage] = React.useState("");
  const [confirmDialog, setConfirmDialog] = React.useState({
    isOpen: false,
    title: "",
    subTitle: "",
  });
  const [open, setOpen] = React.useState(false);
  const [agentSelect, setAgentSelect] = React.useState("");

  const handleDelete = async (id) => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    });
    setMessage("");
    const response = await axios.post(
      `${lien}/edituseradminInfo`,
      { unset: { taches: "" }, idAgent: id },
      config,
    );
    if (response.status === 200) {
      setMessage("Done");
    } else {
      setMessage(JSON.stringify(response.data));
    }
  };
  const addone = async () => {
    try {
      setMessage("");
      const response = await axios.post(
        `${lien}/edituseradminInfo`,
        {
          data: { taches: "31660" },
          unset: {},
          idAgent: agentSelect._id,
        },
        config,
      );
      if (response.status === 200) {
        setMessage("Done");
        setAgentSelect("");
      } else {
        setMessage(JSON.stringify(response.data));
      }
    } catch (error) {
      console.log(error);
    }
  };

  function AddTache() {
    return (
      <div style={{ width: "20rem" }}>
        {message && <DirectionSnackbar message={message} />}
        <AutoComplement
          propr="nom"
          options={agentadmin}
          setValue={setAgentSelect}
          value={agentSelect}
          title="Name"
        />
        <div style={{ marginTop: "10px" }}>
          <Button
            onClick={() => addone()}
            variant="contained"
            color="primary"
            fullWidth
          >
            Valider
          </Button>
        </div>
      </div>
    );
  }
  const [filterFn, setFilterFn] = React.useState({
    fn: (items) => {
      return items;
    },
  });
  const handleChanges = (e) => {
    let target = e.target.value.toUpperCase();
    setFilterFn({
      fn: (items) => {
        if (target === "") {
          return items;
        } else {
          return items.filter((x) => x.nom.includes(target.toUpperCase()));
        }
      },
    });
  };
  return (
    <div>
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
      <div style={{ margin: "10px 0px" }}>
        <FormControl sx={{ width: "100%" }}>
          <OutlinedInput
            size="small"
            id="header-search"
            startAdornment={
              <InputAdornment position="start" sx={{ mr: -0.5 }}>
                <SearchOutlined />
              </InputAdornment>
            }
            aria-describedby="header-search-text"
            inputProps={{
              "aria-label": "weight",
            }}
            onChange={(e) => handleChanges(e)}
            placeholder="Search..."
          />
        </FormControl>
      </div>
      {agentadmin &&
        filterFn
          .fn(agentadmin.filter((x) => x.taches && x.taches.length > 0))
          .map((item) => {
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

      <ConfirmDialog
        confirmDialog={confirmDialog}
        setConfirmDialog={setConfirmDialog}
      />
      <Popup open={open} setOpen={setOpen} title="Add one">
        <AddTache />
      </Popup>
    </div>
  );
}

export default React.memo(Support);
