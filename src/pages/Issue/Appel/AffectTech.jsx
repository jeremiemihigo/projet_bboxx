import { Button } from "@mui/material";
import { message } from "antd";
import axios from "axios";
import AutoComplement from "Control/AutoComplet";
import LoadingImage from "Control/Loading";
import PropTypes from "prop-types";
import React from "react";
import { config, lien, lien_issue } from "static/Lien";
import { CreateContexteTable } from "./Contexte";

function AffectTech({ clients }) {
  const [agent, setAgent] = React.useState();
  const [load, setLoad] = React.useState(true);

  const loadingAgent = async () => {
    try {
      const response = await axios.get(
        `${lien}/readAgentShop/${clients?.shop}/tech`,
        config,
      );
      if (response.status === 200) {
        setAgent(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      await loadingAgent();
    };
    initialize();
  }, [clients]);

  const [agentSelect, setAgentSelect] = React.useState("");
  const { client, setClient } = React.useContext(CreateContexteTable);

  const [messageApi, contextHolder] = message.useMessage();
  const success = (texte, type) => {
    messageApi.open({
      type,
      content: "" + texte,
      duration: 5,
    });
  };

  const affecterTech = async (e) => {
    e.preventDefault();
    setLoad(true);
    try {
      const response = await axios.post(
        `${lien_issue}/assign_tech_ticket`,
        {
          num_ticket: clients?.idPlainte,
          codeAgent: agentSelect?.codeAgent,
        },
        config,
      );
      if (response.status === 200) {
        success("Technician assigned", "success");
        setAgentSelect("");
        setClient(
          client.map((x) => (x._id === response.data._id ? response.data : x)),
        );
        setLoad(false);
      }
      if (response.status === 201) {
        success(JSON.stringify(response.data), "error");
        setLoad(false);
      }
    } catch (error) {
      success(JSON.stringify(error.message), "error");
      setLoad(false);
    }
  };

  return (
    <div style={{ width: "20rem" }}>
      {contextHolder}
      {load ? (
        <LoadingImage />
      ) : (
        <>
          <div style={{ marginTop: "10px" }}>
            {agent && (
              <AutoComplement
                value={agentSelect}
                setValue={setAgentSelect}
                options={agent}
                title="Technicien"
                propr="nom"
              />
            )}
          </div>

          <div style={{ marginTop: "10px" }}>
            <Button
              onClick={(e) => affecterTech(e)}
              fullWidth
              color="primary"
              variant="contained"
            >
              Valider
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
AffectTech.propTypes = {
  clients: PropTypes.object,
};
export default React.memo(AffectTech);
