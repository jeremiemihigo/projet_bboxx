import { CloseOutlined, NotificationOutlined } from "@ant-design/icons";
import {
  Badge,
  Box,
  ClickAwayListener,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Popper,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import PropTypes from "prop-types";
import React, { useEffect, useRef, useState } from "react";

import Transitions from "components/@extended/Transitions";
import MainCard from "components/MainCard";

import axios from "axios";
import moment from "moment";
import { communication, config } from "static/Lien";

function TabPanel({ children, value, index, ...other }) {
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && children}{" "}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

const returnNameAgent = (message) => {
  if (message.agent_terrain?.length > 0) return message.agent_terrain[0].nom;
  if (message.agent_admin?.length > 0) return message.agent_admin[0].nom;
  return "Agent";
};

// ==============================
// Notification Component
// ==============================
const NotificationCommunication = () => {
  const theme = useTheme();
  const matchesXs = useMediaQuery(theme.breakpoints.down("md"));

  const anchorRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [donner, setDonner] = useState([]);

  const loading = async () => {
    try {
      const response = await axios.get(communication + "/lastComment", config);
      if (response.status === 200) setDonner(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      await loading();
    };
    initialize();
  }, []);

  // UI
  return (
    <Box sx={{ flexShrink: 0, ml: 0.75 }}>
      <IconButton
        disableRipple
        color="secondary"
        ref={anchorRef}
        onClick={() => {
          setOpen((v) => !v);
        }}
        sx={{
          color: "text.primary",
          bgcolor: open ? "grey.300" : "grey.100",
        }}
      >
        <Badge badgeContent={donner.length} color="primary">
          <NotificationOutlined />
        </Badge>
      </IconButton>

      <Popper
        placement={matchesXs ? "bottom" : "bottom-end"}
        open={open}
        anchorEl={anchorRef.current}
        transition
        disablePortal
        popperOptions={{
          modifiers: [{ name: "offset", options: { offset: [0, 9] } }],
        }}
      >
        {({ TransitionProps }) => (
          <Transitions type="fade" in={open} {...TransitionProps}>
            <Paper
              sx={{
                boxShadow: theme.customShadows.z1,
                width: "100%",
                minWidth: 285,
                maxWidth: 420,
                [theme.breakpoints.down("md")]: { maxWidth: 285 },
              }}
            >
              <ClickAwayListener onClickAway={() => setOpen(false)}>
                <MainCard
                  title=""
                  elevation={0}
                  border={false}
                  content={false}
                  secondary={
                    <IconButton size="small" onClick={() => setOpen(false)}>
                      <CloseOutlined />
                    </IconButton>
                  }
                >
                  <List
                    sx={{
                      p: 2,
                      overflow: "auto",
                    }}
                  >
                    {donner.length > 0 &&
                      donner.map((index) => (
                        <React.Fragment key={index._id}>
                          <ListItemText
                            primary={
                              <Box
                                sx={{
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 0.5,
                                }}
                              >
                                <Box
                                  sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                  }}
                                >
                                  <Typography
                                    variant="subtitle2"
                                    sx={{
                                      fontWeight: "bold",
                                      color: "rgb(0, 169, 224)",
                                    }}
                                  >
                                    {returnNameAgent(index)}
                                  </Typography>
                                  <Typography variant="caption">
                                    {moment(index.createdAt).fromNow()}
                                  </Typography>
                                </Box>

                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: 700,
                                    fontSize: "13px",
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                  }}
                                >
                                  {index.title_mail}
                                </Typography>

                                <Typography sx={{ textAlign: "justify" }}>
                                  {index.content}
                                </Typography>
                              </Box>
                            }
                          />
                          <Divider sx={{ my: 1 }} />
                        </React.Fragment>
                      ))}

                    <ListItemButton sx={{ textAlign: "center" }}>
                      <ListItemText primary={<Typography></Typography>} />
                    </ListItemButton>
                  </List>
                </MainCard>
              </ClickAwayListener>
            </Paper>
          </Transitions>
        )}
      </Popper>
    </Box>
  );
};

export default React.memo(NotificationCommunication);
