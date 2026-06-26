/* eslint-disable react/prop-types */
import { TextField, Typography } from "@mui/material";
import { message } from "antd";
import axios from "axios";
import ConfirmDialog from "Control/ControlDialog";
import React from "react";
import { useSelector } from "react-redux";
import { config, lien } from "static/Lien";
import Popup from "static/Popup";
import AddFeedback from "./AddFeedback";

function FeedbackComponent({ demande, update }) {
  const user = useSelector((state) => state.user?.user);
  const [open, setOpen] = React.useState(false);
  const [load, setLoad] = React.useState(true);
  const [feedback, setFeedback] = React.useState();
  const [confirmDialog, setConfirmDialog] = React.useState({
    isOpen: false,
    title: "",
    subTitle: "",
  });

  const sendReclamation = async (reclamation) => {
    try {
      setConfirmDialog({
        ...confirmDialog,
        isOpen: false,
      });
      let visite = demande || update;
      const data = {
        _id: visite._id,
        message: reclamation.title,
        concerne: reclamation.concerne ? reclamation.concerne : "agent",
        sender: "co",
        idDemande: visite.idDemande,
        codeAgent: user?.codeAgent,
        agent: visite?.codeAgent,
      };
      const response = await axios.post(lien + "/reclamation", data);
      if (response.status === 200) {
        return;
      }
    } catch (error) {
      console.log(error);
    }
  };
  const [filterFn, setFilterFn] = React.useState({
    fn: (items) => {
      return items;
    },
  });
  const handleChanges = (e) => {
    let target = e.target.value.toLowerCase();
    setFilterFn({
      fn: (items) => {
        if (target === "") {
          return items;
        } else {
          return items.filter((x) =>
            x.title.toUpperCase().includes(e.target.value.toUpperCase()),
          );
        }
      },
    });
  };
  const [messageApi, contextHolder] = message.useMessage();
  const success = (texte, type) => {
    navigator.clipboard.writeText(texte);
    messageApi.open({
      type: "" + type,
      content: "" + texte,
      duration: 2,
    });
  };
  const suppression = async (id) => {
    try {
      const response = await axios.post(
        lien + "/deleteOneItem",
        { id },
        config,
      );
      if (response.status === 200) {
        success("Opération effectuée", "success");
      } else {
        success("Error " + response.data, "warning");
      }
    } catch (error) {
      success("Error " + error, "warning");
    }
  };

  const loadingPeriodes = async () => {
    try {
      const response = await axios.get(lien + "/readParametre", config);
      if (response.status === 200) {
        setFeedback(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      setLoad(true);
      await loadingPeriodes();
      setLoad(false);
    };
    initialize();
  }, []);
  return (
    <>
      {contextHolder}
      {user && user.fonction === "superUser" && (
        <Typography
          component="p"
          sx={{
            fontSize: "12px",
            cursor: "pointer",
            color: "blue",
            fontWeight: 800,
          }}
          onClick={() => setOpen(true)}
        >
          Add feedback
        </Typography>
      )}

      <div>
        <>
          <TextField
            onChange={(e) => handleChanges(e)}
            style={{ marginTop: "10px" }}
            name="filter"
            autoComplete="off"
            fullWidth
            label="Filter feedback"
          />
        </>
        {load && <p style={{ textAlign: "center" }}>Loading...</p>}
        {!load && (
          <div style={{ height: "70vh", overflow: "auto" }}>
            <table>
              <tbody>
                {feedback &&
                  feedback[0]?.feedbackvm &&
                  feedback[0]?.feedbackvm.length > 0 &&
                  filterFn.fn(feedback[0]?.feedbackvm).map((index, key) => {
                    return (
                      <tr
                        key={key}
                        onClick={() => {
                          setConfirmDialog({
                            isOpen: true,
                            title: index.title,
                            onConfirm: () => {
                              sendReclamation(index);
                            },
                          });
                        }}
                      >
                        <td>
                          <Typography
                            component="p"
                            sx={{ fontSize: "12px", cursor: "pointer" }}
                          >
                            {index.title}{" "}
                            <span style={{ fontWeight: "bolder" }}>
                              {index.concerne ? index.concerne : "agent"}
                            </span>
                          </Typography>
                          {user && user.fonction === "superUser" && (
                            <Typography
                              onClick={() => suppression(index._id)}
                              component="span"
                              style={{
                                color: "red",
                                cursor: "pointer",
                                fontSize: "10px",
                                fontWeight: "bolder",
                                marginLeft: "5px",
                              }}
                            >
                              Delete
                            </Typography>
                          )}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Popup open={open} setOpen={setOpen} title="Add feedback">
        <AddFeedback />
      </Popup>
      <ConfirmDialog
        confirmDialog={confirmDialog}
        setConfirmDialog={setConfirmDialog}
      />
    </>
  );
}
export default React.memo(FeedbackComponent);
