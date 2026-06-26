import { Button, TextField } from "@mui/material";
import axios from "axios";
import LoadingImage from "Control/Loading";
import { useState } from "react";
import { config, lien } from "static/Lien";

function AddShop({ region }) {
  const [initial, setInitial] = useState({ shop: "", adresse: "" });
  const { shop, adresse } = initial;
  const [load, setLoad] = useState(false);

  const sendData = async (e) => {
    e.preventDefault();
    setLoad(true);
    //shop, adresse, idZone
    const response = await axios.post(
      `${lien}/shop`,
      { shop, adresse, idZone: region },
      config,
    );
    console.log(response);
    if (response.status === 200) {
      setInitial({ shop: "", adresse: "" });
      setLoad(false);
    }
  };

  return (
    <div style={{ padding: "10px", width: "20rem" }}>
      {load ? (
        <LoadingImage />
      ) : (
        <>
          <div>
            <TextField
              onChange={(e) => {
                e.preventDefault();
                setInitial({
                  ...initial,
                  shop: e.target.value,
                });
              }}
              value={shop}
              label="Shop *"
              name="shop"
              autoComplete="off"
              fullWidth
            />
          </div>
          <div style={{ marginTop: "10px", marginBottom: "10px" }}>
            <TextField
              onChange={(e) => {
                e.preventDefault();
                setInitial({
                  ...initial,
                  adresse: e.target.value,
                });
              }}
              value={adresse}
              label="Adresse du shop"
              name="adresse"
              autoComplete="off"
              fullWidth
            />
          </div>

          <Button
            onClick={(e) => sendData(e)}
            sx={{ marginTop: "10px" }}
            variant="contained"
            fullWidth
          >
            <span style={{ marginLeft: "10px" }}>Enregistrer</span>
          </Button>
        </>
      )}
    </div>
  );
}

export default AddShop;
