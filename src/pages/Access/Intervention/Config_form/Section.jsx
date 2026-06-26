import { Button, TextField } from "@mui/material";
import axios from "axios";
import DirectionSnackbar from "Control/SnackBar";
import React from "react";
import { config, lien_intervention } from "static/Lien";

function Section({ id, loading }) {
  const [title, setTitle] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [send, setSend] = React.useState(false);
  const saveData = async (event) => {
    event.preventDefault();
    try {
      setMessage("");
      setSend(true);
      const response = await axios.post(
        `${lien_intervention}/ajouterBranche`,
        {
          title,
          id,
        },
        config,
      );
      if (response.status === 200) {
        loading();
        setTitle("");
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

      <div style={{ marginTop: "10px" }}>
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

export default Section;
