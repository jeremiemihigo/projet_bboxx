import { Autocomplete, Button, TextField } from "@mui/material";
import axios from "axios";
import AutoComplement from "Control/AutoComplet";
import LoadingImage from "Control/Loading";
import DirectionSnackbar from "Control/SnackBar";
import React from "react";
import { config, lien } from "static/Lien";
import { CreateContexteAccess } from "../ContextAcces";

function Formulaire() {
  const [shopselect, setShopSelect] = React.useState([]);
  const { agentadmin } = React.useContext(CreateContexteAccess);
  const [agentSelect, setAgentSelect] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [shop, setInformations] = React.useState([]);
  const [load, setLoad] = React.useState(true);

  const send = async (e) => {
    e.preventDefault();
    setLoad(true);
    const data = {
      idAgent: agentSelect?._id,
      data: {
        validateShop: shopselect.map((index) => {
          return index.idShop;
        }),
      },
      unset: {},
    };
    const response = await axios.post(
      `${lien}/edituseradminInfo`,
      data,
      config,
    );
    if (response.status === 200) {
      setMessage("Done");
      setLoad(false);
    } else {
      setMessage(JSON.stringify(response.data));
      setLoad(false);
    }
  };

  const loadingInformation = async () => {
    try {
      const response = await axios.get(lien + "/shop", config);

      if (response.status === 200) {
        setInformations(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      setLoad(true);
      await loadingInformation();
    };
    initialize();
  }, []);

  return (
    <div style={{ minWidth: "20rem" }}>
      {load ? (
        <LoadingImage />
      ) : (
        <>
          {message && <DirectionSnackbar message={message} />}
          {agentadmin && (
            <div style={{ margin: "10px 0px" }}>
              <AutoComplement
                value={agentSelect}
                setValue={setAgentSelect}
                options={agentadmin}
                title="Selectionnez un agent"
                propr="nom"
              />
            </div>
          )}
          <div style={{ margin: "10px 0px" }}>
            <Autocomplete
              multiple
              value={shopselect}
              id="tags-outlined"
              onChange={(event, newValue) => {
                if (typeof newValue === "string") {
                  setShopSelect({
                    title: newValue,
                  });
                } else if (newValue && newValue.inputValue) {
                  // Create a new value from the user input
                  setShopSelect({
                    title: newValue.inputValue,
                  });
                } else {
                  setShopSelect(newValue);
                }
              }}
              options={shop}
              getOptionLabel={(option) => option.shop}
              filterSelectedOptions
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Shop"
                  placeholder={"Select a shop"}
                />
              )}
            />
          </div>
          <div>
            <Button
              onClick={(e) => send(e)}
              variant="contained"
              fullWidth
              color="primary"
            >
              Valider
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default Formulaire;
