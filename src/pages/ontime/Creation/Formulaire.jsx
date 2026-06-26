import { Save } from "@mui/icons-material";
import { Button, Grid, TextField } from "@mui/material";
import axios from "axios";
import AutoComplement from "Control/AutoComplet";
import LoadingImage from "Control/Loading";
import DirectionSnackbar from "Control/SnackBar";
import React from "react";
import { config, lien, lien_ontime } from "static/Lien";
import Selected from "static/Select";
import { CreateContexteOntime } from "../context";

const typeBonusData = [
  { title: "Ontime only bonus", value: "Ontime only bonus" },
  { title: "Cash discount bonus", value: "Cash discount bonus" },
];
function Formulaire() {
  const { data_ontime, setDataOntime } = React.useContext(CreateContexteOntime);
  const [type_bonus, setTypeBonus] = React.useState("");
  const [message, setMessage] = React.useState("");

  const [listeBonus, setListeBonus] = React.useState([]);
  const [num_ticket, setNumTicket] = React.useState("");
  const [initiale, setInitiale] = React.useState({
    customer_id: "",
    customer_name: "",
    shop: "",
    num_ticket: "",
    days: "",
    daily_rate: "",
    //somme
    montant_restant: "",
    montant_payer: "",
    mp: "",
    tot_paid_to_date: "",
    dp: "",
    duree_contrat: "",
    //tot_due
    //gap
    product_name: "",
  });
  const onchange = (event) => {
    const { name, value } = event.target;
    setInitiale({
      ...initiale,
      [name]: value,
    });
  };
  const inputs = [
    { title: "Customer_id", name: "customer_id" },
    { title: "Customer_name", name: "customer_name" },
    { title: "Shop", name: "shop" },
  ];
  const inputOntime = [
    { title: "Days", name: "days" },
    { title: "Daily_rate", name: "daily_rate" },
    { title: "Montant restant", name: "montant_restant" },
    { title: "Montant payer", name: "montant_payer" },
    { title: "MP", name: "mp", type: "number" },
    { title: "Tot_paid_to_date", name: "tot_paid_to_date", type: "number" },
    { title: "DP", name: "dp", type: "number" },
    { title: "Duree_contrat", name: "duree_contrat", type: "number" },
    { title: "Product_name", name: "product_name", type: "text" },
  ];
  const [load, setLoad] = React.useState(false);
  const sendData = async () => {
    try {
      setLoad(true);
      const response = await axios.post(
        `${lien_ontime}/addCustomer`,
        {
          ...initiale,
          type_bonus,
          num_ticket: num_ticket.num_ticket,
        },
        config
      );

      if (response.status === 200) {
        setDataOntime([response.data, ...data_ontime]);
      } else {
        setMessage(response.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoad(false);
    }
  };
  const loading = async () => {
    try {
      const result = await axios.get(`${lien_ontime}/readTicket`, config);
      if (result.status === 200) {
        setListeBonus(result.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    if (type_bonus === "Ontime only bonus") {
      setLoad(true);
      const initialize = async () => {
        await loading();
        setLoad(false);
      };
      initialize();
    } else {
      setListeBonus([]);
      setNumTicket("");
    }
  }, [type_bonus]);

  const readInformations = async () => {
    try {
      setMessage("");
      setLoad(true);
      const response = await axios.get(
        `${lien}/customer/${initiale.customer_id}`
      );
      if (response.status === 200) {
        const donner = response.data.info;
        setInitiale({
          ...initiale,
          customer_name: donner.nomClient,
          shop: donner.shop.shop,
          customer_id: donner.customer,
        });
      } else {
        setMessage("No information found");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoad(false);
    }
  };
  const fecthEnter = (e) => {
    console.log(e.key);
    if (e.key === "Enter") {
      readInformations();
    }
  };
  return (
    <>
      {message && <DirectionSnackbar message={message} />}
      {load ? (
        <LoadingImage type="Loading" />
      ) : (
        <Grid style={{ minWidth: "20rem" }} container>
          {inputs.map((index, key) => {
            return (
              <Grid key={key} item lg={6} sx={{ padding: "5px" }}>
                <TextField
                  name={index.name}
                  fullWidth
                  onKeyUp={(e) => fecthEnter(e)}
                  onChange={(e) => onchange(e)}
                  label={index.title}
                  value={initiale[index.name]}
                />
              </Grid>
            );
          })}
          <Grid item lg={6} sx={{ padding: "5px" }}>
            <Selected
              label="Type"
              data={typeBonusData}
              value={type_bonus}
              setValue={setTypeBonus}
            />
          </Grid>

          {type_bonus === "Ontime only bonus" ? (
            <>
              <Grid item lg={6} sx={{ padding: "5px" }}>
                <AutoComplement
                  title="Ticket"
                  propr="designation"
                  options={listeBonus}
                  value={num_ticket}
                  setValue={setNumTicket}
                />
              </Grid>

              {inputOntime.map((index, key) => {
                return (
                  <Grid key={key} item lg={6} sx={{ padding: "5px" }}>
                    <TextField
                      fullWidth
                      name={index.name}
                      onChange={(e) => onchange(e)}
                      type={index.type ? index.type : "number"}
                      label={index.title}
                      value={initiale[index.name]}
                    />
                  </Grid>
                );
              })}
              <Grid
                item
                lg={6}
                sx={{
                  padding: "5px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                {initiale.days !== "" && initiale.daily_rate !== "" && (
                  <div>
                    <p style={{ padding: "0px", margin: "0px" }}>Somme</p>
                    <p
                      style={{
                        padding: "0px",
                        margin: "0px",
                        fontWeight: "bolder",
                        fontSize: "15px",
                      }}
                    >
                      $
                      {parseInt(initiale.days) *
                        parseFloat(initiale.daily_rate)}
                    </p>
                  </div>
                )}
                {initiale.mp !== "" &&
                  initiale.duree_contrat !== "" &&
                  initiale.dp !== "" && (
                    <div>
                      <p style={{ padding: "0px", margin: "0px" }}>Tot due</p>
                      <p
                        style={{
                          padding: "0px",
                          margin: "0px",
                          fontWeight: "bolder",
                          fontSize: "15px",
                        }}
                      >
                        {parseInt(initiale.mp) *
                          parseFloat(initiale.duree_contrat) +
                          parseFloat(initiale.dp)}
                      </p>
                    </div>
                  )}
                {initiale.mp !== "" &&
                  initiale.duree_contrat !== "" &&
                  initiale.dp !== "" &&
                  initiale.tot_paid_to_date !== "" && (
                    <div>
                      <p style={{ padding: "0px", margin: "0px" }}>Gap</p>
                      <p
                        style={{
                          padding: "0px",
                          margin: "0px",
                          fontWeight: "bolder",
                          fontSize: "15px",
                        }}
                      >
                        {parseInt(initiale.mp) *
                          parseFloat(initiale.duree_contrat) +
                          parseFloat(initiale.dp) -
                          parseFloat(initiale.tot_paid_to_date)}
                      </p>
                    </div>
                  )}
              </Grid>
            </>
          ) : (
            <Grid item lg={6} sx={{ padding: "5px" }}>
              <TextField
                name="num_ticket"
                onChange={(e) => setNumTicket(e.target.value)}
                label="Raison"
                fullWidth
                value={num_ticket}
              />
            </Grid>
          )}

          <Grid item lg={6} sx={{ padding: "5px" }}>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={() => sendData()}
            >
              <Save /> Save
            </Button>
          </Grid>
        </Grid>
      )}
    </>
  );
}

export default Formulaire;
