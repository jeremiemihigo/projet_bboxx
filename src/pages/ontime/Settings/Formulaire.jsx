import { Save } from "@mui/icons-material";
import { Button, TextField } from "@mui/material";
import axios from "axios";
import LoadingImage from "Control/Loading";
import DirectionSnackbar from "Control/SnackBar";
import React from "react";
import { config, lien_ontime } from "static/Lien";
import { CreateContexteOntime } from "../context";

function FormulaireSetting() {
  const { setDataSetting, data_settings } =
    React.useContext(CreateContexteOntime);
  const [message, setMessage] = React.useState("");
  const [initiale, setInitiale] = React.useState({
    num_ticket: "",
    designation: "",
  });
  const onchange = (event) => {
    const { name, value } = event.target;
    setInitiale({
      ...initiale,
      [name]: value,
    });
  };
  const [load, setLoad] = React.useState(false);
  const sendData = async () => {
    setMessage("");
    try {
      setLoad(true);
      const response = await axios.post(
        `${lien_ontime}/addticket`,
        initiale,
        config
      );
      if (response.status === 200) {
        setDataSetting([
          {
            designation: response.data.designation,
            num_ticket: response.data.num_ticket,
            id: response.data._id,
          },
          ...data_settings,
        ]);
        setInitiale({
          designation: "",
          num_ticket: "",
        });
        setMessage("Enregistrement effectué avec succès");
      } else {
        setMessage(response.data);
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoad(false);
    }
  };
  return (
    <>
      {message && <DirectionSnackbar message={message} />}
      {load ? (
        <LoadingImage />
      ) : (
        <div style={{ minWidth: "20rem", padding: "10px" }}>
          <div>
            <TextField
              name="num_ticket"
              onChange={(e) => onchange(e)}
              fullWidth
              label="Ticket number"
              value={initiale.num_ticket}
            />
          </div>
          <div style={{ margin: "10px 0px" }}>
            <TextField
              name="designation"
              fullWidth
              label="Designation"
              onChange={(e) => onchange(e)}
              value={initiale.designation}
            />
          </div>
          <Button
            color="primary"
            variant="contained"
            fullWidth
            onClick={() => sendData()}
          >
            <Save /> Save
          </Button>
        </div>
      )}
    </>
  );
}

export default FormulaireSetting;
