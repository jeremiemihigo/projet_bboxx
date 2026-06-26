import { Save } from "@mui/icons-material";
import { Autocomplete, Button, TextField } from "@mui/material";
import { message } from "antd";
import axios from "axios";
import React from "react";
import { useSelector } from "react-redux";
import { communication, config } from "static/Lien";

function AddGroup({ groupSelect }) {
  const [messageApi, contextHolder] = message.useMessage();
  const success = (texte) => {
    navigator.clipboard.writeText(texte);
    messageApi.open({
      type: "success",
      content: " " + texte,
      duration: 2,
    });
  };
  const agentadmin = useSelector((state) => state.agentAdmin.agentAdmin);
  const [members, setMembers] = React.useState([]);
  const [sending, setSending] = React.useState(false);
  const [title, setTitle] = React.useState({ title: "", description: "" });
  const sendData = async (event) => {
    event.preventDefault();

    if (members.length === 0) return;
    setSending(true);
    try {
      const response = await axios.post(
        `${communication}/addGroup`,
        {
          id: groupSelect ? groupSelect.id : null,
          ...title,
          members: members.map((index) => index.codeAgent),
        },
        config
      );
      if (response.status === 200) {
        success("Done");
        setSending(false);
      }
    } catch (error) {
      console.log(error);
      setSending(false);
    }
  };
  React.useEffect(() => {
    if (groupSelect) {
      setTitle({
        title: groupSelect.title,
        description: groupSelect?.description,
      });
    }
  }, [groupSelect]);
  return (
    <div style={{ minWidth: "20rem", padding: "10px 0px" }}>
      {contextHolder}
      <div>
        <TextField
          onChange={(event) =>
            setTitle({ ...title, title: event.target.value })
          }
          label="Group title"
          value={title.title}
          variant="outlined"
          fullWidth
        />
      </div>
      <div style={{ marginTop: "10px" }}>
        <TextField
          onChange={(event) =>
            setTitle({ ...title, description: event.target.value })
          }
          label="Description"
          value={title.description}
          variant="outlined"
          fullWidth
        />
      </div>
      <div style={{ marginTop: "10px" }}>
        <Autocomplete
          multiple
          value={members}
          id="tags-outlined"
          onChange={(event, newValue) => {
            if (typeof newValue === "string") {
              setMembers({
                title: newValue,
              });
            } else if (newValue && newValue.inputValue) {
              // Create a new value from the user input
              setMembers({
                title: newValue.inputValue,
              });
            } else {
              setMembers(newValue);
            }
          }}
          options={agentadmin}
          getOptionLabel={(option) => option.nom}
          filterSelectedOptions
          renderInput={(params) => (
            <TextField
              {...params}
              label="Select a member"
              placeholder="Select a member"
            />
          )}
        />
      </div>
      <div style={{ marginTop: "10px" }}>
        <Button
          onClick={(event) => sendData(event)}
          color="primary"
          variant="contained"
          disabled={sending}
        >
          <Save fontSize="small" />{" "}
          <span style={{ marginLeft: "5px" }}>Save</span>
        </Button>
      </div>
    </div>
  );
}

export default AddGroup;
