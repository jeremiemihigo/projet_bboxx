import { Save } from "@mui/icons-material";
import { Button } from "@mui/material";
import AutoComplement from "Control/AutoComplet";
import LoadingImage from "Control/Loading";
import DirectionSnackbar from "Control/SnackBar";
import axios from "axios";
import _ from "lodash";
import React from "react";
import { config } from "react-spring";
import { lien } from "static/Lien";
import { CreateContexteAccess } from "../ContextAcces";

function PlainteShop() {
  const { agentadmin } = React.useContext(CreateContexteAccess);
  const agentadmins = _.filter(agentadmin, { active: true });
  const [agentSelect, setAgentSelect] = React.useState("");
  const [load, setLoad] = React.useState(false);
  const [message, setMessage] = React.useState("");

  const send = async (e) => {
    e.preventDefault();
    const data = {
      idAgent: agentSelect?._id,
      data: { validationdt: true },
      unset: {},
    };
    setLoad(true);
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
          {agentadmins && (
            <div style={{ margin: "10px 0px" }}>
              <AutoComplement
                value={agentSelect}
                setValue={setAgentSelect}
                options={agentadmins}
                title="Selectionnez un agent"
                propr="nom"
              />
            </div>
          )}
          <div>
            <Button
              onClick={(e) => send(e)}
              color="primary"
              variant="contained"
              fullWidth
            >
              <Save fontSize="small" /> Valider
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default React.memo(PlainteShop);
