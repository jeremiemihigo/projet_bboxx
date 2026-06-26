import { Add } from "@mui/icons-material";
import { Button } from "@mui/material";
import axios from "axios";
import LoadingImage from "Control/Loading";
import DirectionSnackbar from "Control/SnackBar";
import React from "react";
import { config, lien_intervention } from "static/Lien";
import Selected from "static/Select";

function AddIntervention({ plainte }) {
  //editIntervention
  const [load, setLoad] = React.useState(true);
  const [data, setData] = React.useState([]);
  const [intervention, setIntervention] = React.useState("");
  const [message, setMessage] = React.useState("");
  const loading = async () => {
    try {
      setLoad(true);
      const response = await axios.get(
        `${lien_intervention}/readIntervention/all`,
        config,
      );
      if (response.status === 200) {
        setData(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      await loading();
    };
    initialize();
  }, []);
  const sendData = async () => {
    try {
      setMessage("");
      const response = await axios.put(
        `${lien_intervention}/editIntervention`,
        {
          id: plainte,
          intervention,
        },
        config,
      );
      if (response.status === 200) {
        setMessage("Done");
        setIntervention("");
      } else {
        setMessage(response.data);
      }
    } catch (error) {
      setMessage(error.message);
    }
  };
  return (
    <div>
      {message !== "" && <DirectionSnackbar message={message} />}
      {load ? (
        <LoadingImage title="Please wait..." />
      ) : (
        <div style={{ paddingTop: "10px", minWidth: "20rem" }}>
          <Selected
            label="Intervention"
            data={data.map((x) => {
              return {
                value: x.id,
                title: x.title,
              };
            })}
            value={intervention}
            setValue={setIntervention}
            size="small"
          />
          <Button
            sx={{ marginTop: "10px" }}
            color="primary"
            variant="contained"
            fullWidth
            onClick={() => sendData()}
          >
            <Add fontSize="small" /> Ajoutez
          </Button>
        </div>
      )}
    </div>
  );
}

export default AddIntervention;
