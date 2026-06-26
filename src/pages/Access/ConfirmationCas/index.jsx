import axios from "axios";
import LoadingImage from "Control/Loading";
import _ from "lodash";
import React from "react";
import { useSelector } from "react-redux";
import { config, lien } from "static/Lien";
import Popup from "static/Popup";
import { Typography } from "../../../../node_modules/@mui/material/index";
import Formulaire from "./Formulaire";

function Index() {
  const agentadmin = useSelector((state) =>
    state.agentAdmin?.agentAdmin.filter(
      (x) => x.validateShop && x.validateShop.length > 0,
    ),
  );
  const [load, setLoad] = React.useState(true);
  const [shop, setShop] = React.useState([]);
  const loadingInformation = async () => {
    try {
      const response = await axios.get(lien + "/shop", config);
      if (response.status === 200) {
        setShop(response.data);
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
  const returnshop = (id) => {
    if (_.filter(shop, { idShop: id }).length > 0) {
      return _.filter(shop, { idShop: id })[0].shop;
    } else {
      return "";
    }
  };
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      {load ? (
        <LoadingImage />
      ) : (
        <>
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
              {agentadmin &&
                shop &&
                agentadmin.map((index) => {
                  return (
                    <tr key={index._id}>
                      <td>{index.nom}</td>
                      <td>
                        {index.validateShop.map((item, key) => {
                          return <span key={key}>{returnshop(item)}; </span>;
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
        </>
      )}
    </div>
  );
}

export default Index;
