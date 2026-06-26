import {
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  TextField,
} from "@mui/material";
import axios from "axios";
import DirectionSnackbar from "Control/SnackBar";
import React from "react";
import { config, lien_intervention } from "static/Lien";

function ConfigInterventionForm({ setData, data }) {
  const [title, setTitle] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [send, setSend] = React.useState(false);
  const [publique, setPublic] = React.useState(false);
  const saveData = async (event) => {
    event.preventDefault();
    try {
      setMessage("");
      setSend(true);
      const response = await axios.post(
        `${lien_intervention}/addintervention`,
        {
          title,
          publique,
          branches: [],
        },
        config,
      );
      if (response.status === 200) {
        setData([response.data, ...data]);
        setTitle("");
        setPublic(false);
        setSend(false);
        setMessage("Done");
      } else {
        setSend(false);
        setMessage(JSON.stringify(response.data));
      }
    } catch (error) {
      setSend(false);
      setMessage(JSON.stringify(error.message));
    }
  };
  return (
    <div style={{ minWidth: "20rem" }}>
      {message && <DirectionSnackbar message={message} />}
      <div>
        <TextField
          name="title"
          fullWidth
          onChange={(e) => setTitle(e.target.value)}
          label="Title"
          value={title}
        />
      </div>
      <div>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={publique}
                onChange={() => setPublic(!publique)}
              />
            }
            label="Publique"
          />
        </FormGroup>
      </div>
      <div>
        <Button
          onClick={(e) => saveData(e)}
          color="primary"
          variant="contained"
          fullWidth
          disabled={send}
        >
          Save
        </Button>
      </div>
    </div>
  );
}

export default ConfigInterventionForm;
