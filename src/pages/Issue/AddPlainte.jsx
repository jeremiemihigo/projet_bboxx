import { Button, TextField } from "@mui/material";
import axios from "axios";
import LoadingImage from "Control/Loading";
import React from "react";
import { config, lien_issue } from "static/Lien";
import Selected from "static/Select";

function AddPlainte() {
  const [value, setValue] = React.useState("");
  const plainte = [
    { id: 1, title: "Shop", value: "shop" },
    { id: 2, title: "Call center", value: "callcenter" },
    { id: 3, title: "All", value: "all" },
  ];
  const [property, setProperty] = React.useState("");

  const [load, setLoad] = React.useState(false);
  const sendPlainte = async (e) => {
    e.preventDefault();
    try {
      setLoad(true);
      const response = await axios.post(
        lien_issue + "/plainte",
        { title: value, property },
        config,
      );
      if (response.status === 200) {
        setValue("");
        setProperty("");
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ minWidth: "20rem" }}>
      {load ? (
        <LoadingImage />
      ) : (
        <>
          <div>
            <TextField
              value={value}
              onChange={(e) => setValue(e.target.value)}
              style={{ marginTop: "10px" }}
              name="plainte"
              autoComplete="off"
              fullWidth
              label="Plainte"
            />
          </div>
          <div style={{ margin: "10px 0px" }}>
            <Selected
              label="Property"
              data={plainte}
              value={property}
              setValue={setProperty}
            />
          </div>
          <div>
            <Button
              fullWidth
              color="primary"
              onClick={(e) => sendPlainte(e)}
              variant="contained"
            >
              Send
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default React.memo(AddPlainte);
