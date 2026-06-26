import { Typography } from "@mui/material";
import React from "react";
import Popup from "static/Popup";
import { CreateContexteAccess } from "../ContextAcces";
import Formulaire from "./Formulaire";

function Index() {
  const { agentadmin } = React.useContext(CreateContexteAccess);
  const agentadmins = agentadmin.filter(
    (x) => x.synchro_shop && x.synchro_shop.length > 0,
  );

  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <Typography
        component="p"
        onClick={() => setOpen(true)}
        style={{
          color: "blue",
          padding: "0px",
          margin: "10px 0px",
          cursor: "pointer",
        }}
      >
        Ajoutez
      </Typography>
      <table>
        <thead>
          <tr>
            <td>Staff</td>
            <td>Shop</td>
          </tr>
        </thead>
        <tbody>
          {agentadmins &&
            agentadmins.map((index) => {
              return (
                <tr key={index._id}>
                  <td>{index.nom}</td>
                  <td>
                    {index.synchro_shop.map((item, key) => {
                      return <span key={key}>{item}; </span>;
                    })}
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
      <Popup open={open} setOpen={setOpen} title="Add">
        <Formulaire />
      </Popup>
    </div>
  );
}

export default Index;
