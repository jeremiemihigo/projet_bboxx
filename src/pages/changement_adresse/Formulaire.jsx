import { Button } from "@mui/material";
import { message } from "antd";
import axios from "axios";
import React from "react";
import { config, lien } from "static/Lien";
import Selected from "static/Select";

const datas = [
  { title: "APPROVED", value: "APPROVED" },
  { title: "REJECTED", value: "REJECTED" },
];
function Formulaire({ setData, data, id }) {
  console.log(data);
  const [value, setValue] = React.useState("");
  const [send, setSend] = React.useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const success = (texte) => {
    messageApi.open({
      type: "success",
      content: "" + texte,
      duration: 2,
    });
  };
  const sendData = async () => {
    setSend(true);
    try {
      const response = await axios.post(
        `${lien}/confirmationAdresse`,
        { id, statut: value },
        config
      );

      if (response.status === 200) {
        success("Opération effectuée avec succès");
        if (value === "APPROVED") {
          setData(data.filter((x) => x.id !== response.data._id));
        } else {
          setData(
            data.map((x) => (x.id === response.data._id ? response.data : x))
          );
        }

        setSend(false);
        setValue("");
      } else {
        setSend(false);
        setValue("");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div style={{ padding: "10px", width: "20rem" }}>
      {contextHolder}
      <div>
        <Selected
          label="Action"
          data={datas}
          value={value}
          setValue={setValue}
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <Button
          disabled={send}
          fullWidth
          variant="contained"
          onClick={() => sendData()}
        >
          Valider
        </Button>
      </div>
    </div>
  );
}

export default Formulaire;
