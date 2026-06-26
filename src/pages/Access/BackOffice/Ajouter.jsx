import { Button } from "@mui/material";
import axios from "axios";
import AutoComplement from "Control/AutoComplet";
import LoadingImage from "Control/Loading";
import DirectionSnackbar from "Control/SnackBar";
import React from "react";
import { config, lien } from "static/Lien";
import { CreateContexteAccess } from "../ContextAcces";

function PlainteShop() {
  const { agentadmin } = React.useContext(CreateContexteAccess);
  const [message, setMessage] = React.useState("");
  const [load, setLoad] = React.useState(false);
  const [agentSelect, setAgentSelect] = React.useState("");

  const send = async (e) => {
    e.preventDefault();
    setLoad(true);
    const data = {
      idAgent: agentSelect?._id,
      data: { backOffice_plainte: true },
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
      setLoad(false);
    } else {
      setMessage(JSON.stringify(response.data));
      setLoad(false);
    }
  };
  return (
    <div style={{ width: "22rem" }}>
      {message && <DirectionSnackbar message={message} />}
      {load ? (
        <LoadingImage />
      ) : (
        <>
          <div style={{ margin: "10px 0px" }}>
            <AutoComplement
              value={agentSelect}
              setValue={setAgentSelect}
              options={agentadmin}
              title="Selectionnez un agent"
              propr="nom"
            />
          </div>
          <div>
            <Button
              onClick={(e) => send(e)}
              color="primary"
              variant="contained"
              fullWidth
            >
              Valider
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default React.memo(PlainteShop);
