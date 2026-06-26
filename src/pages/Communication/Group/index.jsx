import { Chip } from "@mui/material";
import axios from "axios";
import LoadingImage from "Control/Loading";
import React from "react";
import { communication, config } from "static/Lien";
import Popup from "static/Popup";
import AddGroup from "./AddGroup";
import Tableau from "./Tableau";

function CommunicationIndex() {
  const [open, setOpen] = React.useState(false);
  const [groupes, setGroupes] = React.useState([]);
  const [load, setLoad] = React.useState(true);
  const [groupSelect, setGroupSelect] = React.useState("");
  const [information, setInformation] = React.useState([]);
  const readGroups = async () => {
    setLoad(true);
    try {
      const result = await axios.get(`${communication}/readGroup`, config);
      if (result.status === 200) {
        setGroupes(result.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      await readGroups();
      setLoad(false);
    };
    initialize();
  }, []);
  const readOneGroups = async () => {
    setLoad(true);
    try {
      const result = await axios.get(
        `${communication}/readOneGroup/${groupSelect.id}`,
        config
      );
      if (result.status === 200) {
        setInformation(result.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    if (groupSelect) {
      const initialize = async () => {
        await readOneGroups();
        setLoad(false);
      };
      initialize();
    }
  }, [groupSelect]);

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "10px",
        }}
      >
        <div style={{ width: 1170 }}>
          {!load &&
            groupes.length > 0 &&
            groupes.map((index, key) => {
              return (
                <Chip
                  onClick={() => setGroupSelect(index)}
                  key={key}
                  sx={{ marginRight: "5px" }}
                  label={index.title}
                />
              );
            })}
          <Chip
            onClick={() => setOpen(true)}
            label="Add a new group"
            color="success"
          />
        </div>
      </div>

      {load && <LoadingImage />}
      <Tableau
        information={information}
        groupSelect={groupSelect}
        setInformation={setInformation}
      />

      <Popup open={open} setOpen={setOpen} title="Add group">
        <AddGroup />
      </Popup>
    </>
  );
}

export default CommunicationIndex;
