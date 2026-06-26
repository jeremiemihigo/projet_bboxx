import { Add } from "@mui/icons-material";
import { Fab, Typography } from "@mui/material";
import axios from "axios";
import LoadingImage from "Control/Loading";
import React from "react";
import { config, lien_issue } from "static/Lien";
import Popup from "static/Popup";
import AddIntervention from "./AddIntervention";
import ItemPlain from "./AddItemPlainte";
import AddPlainte from "./AddPlainte";

function Plainte() {
  const [open, setOpen] = React.useState(false);
  const [openItem, setOpenItem] = React.useState(false);
  const [plainte, setPlainte] = React.useState();
  const [plainteSelect, setPlainteSelect] = React.useState("");
  const [openIntervention, setOpenIntervention] = React.useState(false);
  const [int_select, setInt_Select] = React.useState();

  const [load, setLoad] = React.useState(true);
  const loadingPlainte = async () => {
    try {
      const response = await axios.get(lien_issue + "/plainte", config);
      if (response.status === 200) {
        setPlainte(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      setLoad(true);
      await loadingPlainte();
    };
    initialize();
  }, []);

  const addItem = (params) => {
    setPlainteSelect(params);
    setOpenItem(true);
  };

  const interventionFunction = (item) => {
    setInt_Select(item);
    setOpenIntervention(true);
  };

  return (
    <div>
      {load ? (
        <LoadingImage />
      ) : (
        <>
          <Typography
            sx={{ cursor: "pointer", color: "blue" }}
            onClick={() => setOpen(true)}
            noWrap
          >
            Add Complaint
          </Typography>

          <div>
            <table>
              <thead>
                <tr>
                  <td>#</td>
                  <td>Title</td>
                  <td>Property</td>
                  <td>Items</td>
                  <td>Action</td>
                </tr>
              </thead>
              <tbody>
                {plainte &&
                  plainte.map((index) => {
                    return (
                      <tr key={index._id}>
                        <td>{index.id}</td>
                        <td>{index.title}</td>
                        <td>{index.property}</td>
                        <td>
                          <ol>
                            {index.alltype.map((item, cle) => {
                              return (
                                <Typography
                                  component="li"
                                  key={cle}
                                  style={
                                    item.ticket ? style.ticket : style.noticket
                                  }
                                >
                                  <span>{item.title}</span>
                                  {item.ticket && (
                                    <button
                                      style={{
                                        marginBottom: "10px",
                                        marginLeft: "5px",
                                      }}
                                      onClick={() =>
                                        interventionFunction(item.id)
                                      }
                                    >
                                      {item.intervention
                                        ? item.intervention
                                        : "Intervention"}
                                    </button>
                                  )}
                                </Typography>
                              );
                            })}
                          </ol>
                        </td>
                        <td>
                          <Fab
                            size="small"
                            color="primary"
                            onClick={() => addItem(index)}
                          >
                            <Add fontSize="small" />
                          </Fab>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
          <Popup open={open} setOpen={setOpen} title="Plainte">
            <AddPlainte />
          </Popup>
          <Popup open={openItem} setOpen={setOpenItem} title="Add Items">
            <ItemPlain plait_select={plainteSelect} />
          </Popup>
          <Popup
            open={openIntervention}
            setOpen={setOpenIntervention}
            title="Affecter une intervention"
          >
            <AddIntervention plainte={int_select} />
          </Popup>
        </>
      )}
    </div>
  );
}

const style = {
  ticket: {
    textDecoration: "underline",
    cursor: "pointer",
  },
  noticket: {
    textDecoration: "none",
  },
};
export default React.memo(Plainte);
