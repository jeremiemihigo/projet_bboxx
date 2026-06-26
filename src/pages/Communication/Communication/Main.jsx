import { Mail } from "@mui/icons-material";
import { Badge, Button, Grid, Tooltip, Typography } from "@mui/material";
import axios from "axios";
import LoadingImage from "Control/Loading";
import _ from "lodash";
import React from "react";
import { communication, config } from "static/Lien";
import { CreateContexteCommunication } from "./context";
import Communication from "./Message";
import MailEditor from "./outlook";
import "./outlookMailStyle.css";
import ReturnIcon from "./returnIcon";

function Main() {
  const [select, setSelect] = React.useState(0);
  const { package_message, setPackageMessage } = React.useContext(
    CreateContexteCommunication,
  );
  const [load, setLoad] = React.useState(true);
  const loading = async () => {
    try {
      const result = await axios.get(`${communication}/readMessages`, config);
      if (result.status === 200) {
        setPackageMessage(result.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      await loading();
      setLoad(false);
    };
    initialize();
  }, []);
  function stripHtml(html) {
    const temp = document.createElement("div");
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || "";
  }
  const [message_select, setMessage_select] = React.useState();

  return (
    <Grid container>
      <Grid item lg={3} xs={12} sx={{ padding: "5px" }}>
        <Button
          onClick={() => setSelect(0)}
          fullWidth
          variant="contained"
          sx={{ marginBottom: "10px" }}
          color="primary"
        >
          <Mail fontSize="small" />{" "}
          <span style={{ marginLeft: "5px" }}>New_message</span>
        </Button>

        {load ? (
          <div style={{ marginTop: "10px" }}>
            <LoadingImage />
          </div>
        ) : (
          package_message.map((index, key) => {
            return (
              <Grid
                key={key}
                className={
                  message_select && message_select.idMail === index.idMail
                    ? "select_message"
                    : "not_select"
                }
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",

                  borderRadius: "0px 0px 10px 10px",
                  margin: "12px 1",
                  padding: "16px",
                  boxShadow: "0 1px 6px rgba(60,72,130,0.07)",
                  border: "1px solid #e0e0e0",
                  transition: "box-shadow 0.2s",
                  cursor: "pointer",
                }}
                onClick={() => {
                  setMessage_select(index);
                  setSelect(1);
                }}
              >
                <Badge
                  badgeContent={index.taille}
                  color="primary"
                  sx={{ marginRight: "10px" }}
                >
                  <Typography
                    noWrap
                    style={{
                      fontWeight: 400,
                      width: "99%",
                      fontSize: "16px",
                      color: "#161927",
                    }}
                  >
                    {index.object}
                  </Typography>
                </Badge>

                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ color: "#40455b", fontSize: "14px" }}>
                    {index.last_message
                      ? _.take(index.last_message.content, 150)
                      : stripHtml(index.content).length > 150
                      ? _.take(stripHtml(index.content), 150)
                      : stripHtml(index.content)}
                  </span>
                </div>
                {index.filename.length > 0 && (
                  <Grid className="imagefile" container>
                    {_.take(index.filename, 2).map((item) => {
                      return (
                        <Grid
                          key={item._id}
                          item
                          lg={6}
                          sx={{ padding: "2px" }}
                        >
                          <div className="file">
                            <div className="file_image">
                              <ReturnIcon originalname={item.originalname} />
                            </div>
                            <Tooltip title={item.originalname}>
                              <Typography component="p" noWrap>
                                {item.originalname}
                              </Typography>
                            </Tooltip>
                          </div>
                        </Grid>
                      );
                    })}
                  </Grid>
                )}
              </Grid>
            );
          })
        )}
      </Grid>
      <Grid item lg={9} xs={12} sx={{ padding: "5px" }}>
        {select === 1 && message_select && (
          <Communication concerne={message_select} />
        )}
        {select === 0 && <MailEditor />}
      </Grid>
    </Grid>
  );
}

export default Main;
