import { Button } from "@mui/material";
import AutoComplement from "Control/AutoComplet";
import LoadingImage from "Control/Loading";
import DirectionSnackbar from "Control/SnackBar";
import axios from "axios";
import React from "react";
import { config, lien } from "static/Lien";
import { CreateContexteAccess } from "../ContextAcces";

function PlainteShop() {
  const [shop, setInformations] = React.useState([]);
  const [shopSelect, setShopSelect] = React.useState("");
  const { agentadmin } = React.useContext(CreateContexteAccess);
  const [agentSelect, setAgentSelect] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [load, setLoad] = React.useState(false);

  const send = async (e) => {
    e.preventDefault();
    setLoad(true);
    const response = await axios.post(
      `${lien}/ajuterunshop`,
      {
        idAgent: agentSelect?._id,
        plainteShop: shopSelect?.shop,
      },
      config,
    );
    if (response.status === 200) {
      setMessage("Done");
      setAgentSelect("");
      setShopSelect("");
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
    <div style={{ width: "22rem" }}>
      {message && <DirectionSnackbar message={message} />}
      {load ? (
        <LoadingImage />
      ) : (
        <>
          <div style={{ margin: "10px 0px" }}>
            <AutoComplement
              value={shopSelect}
              setValue={setShopSelect}
              options={shop}
              title="Shop"
              propr="shop"
            />
          </div>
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
