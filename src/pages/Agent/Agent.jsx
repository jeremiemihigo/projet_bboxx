/* eslint-disable react/prop-types */
import { Edit, Save } from "@mui/icons-material";
import { Button, CircularProgress, Grid, TextField } from "@mui/material";
import AutoComplement from "Control/AutoComplet";
import SimpleBackdrop from "Control/Backdrop";
import LoadingImage from "Control/Loading";
import DirectionSnackbar from "Control/SnackBar";
import axios from "axios";
import _ from "lodash";
import React from "react";
import { config, lien } from "static/Lien";
const label = [
  { id: 1, title: "Technicien (TECH)", value: "tech" },
  { id: 2, title: "Agent (SA)", value: "agent" },
  { id: 3, title: "Zonal_Business_Manager", value: "ZBM" },
  { id: 4, title: "Process_Officer", value: "PO" },
  { id: 5, title: "RS", value: "RS" },
  { id: 6, title: "Shop_Manager", value: "SM" },
  { id: 7, title: "Team_leader", value: "TL" },
  { id: 8, title: "Stagiaire", value: "stagiaire" },
  { id: 8, title: "Agent_de_recouvrement_(AR)", value: "AR" },
  { id: 9, title: "Shop_Assistante", value: "shop_assistante" },
  { id: 10, title: "Account manager", value: "Account_Manager" },
];
function AddAgent({ data, setAgent, agents }) {
  const [errorAlert, setErrorAlert] = React.useState();
  const [information, setInformation] = React.useState({
    zone: [],
    agentadmin: [],
  });
  const { zone, agentAdmin } = information;
  const [load, setLoad] = React.useState(true);
  const loadingZone = async () => {
    try {
      const response = await axios.get(lien + "/loadingInformation", config);
      if (response.status === 200) {
        setInformation(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      setLoad(true);
      await loadingZone();
    };
    initialize();
  }, []);
  const [values, setValue] = React.useState({
    nom: "",
    telephone: "",
    codeAgent: "",
  });
  const [idvm, setIDvm] = React.useState("");
  const [valueRegionSelect, setValueRegionSelect] = React.useState("");
  const [valueShopSelect, setValueShopSelect] = React.useState("");
  const [fonction, setFonction] = React.useState("");
  // eslint-disable-next-line no-unused-vars
  const { nom, telephone, codeAgent } = values;
  const onChange = (e) => {
    const { name, value } = e.target;
    setValue({
      ...values,
      [name]: value,
    });
  };
  React.useEffect(() => {
    if (data) {
      setValue({ ...data });
      let f = label.filter((x) => x.value === data.fonction)[0];
      setFonction(f);
      let select = _.filter(zone.zone, { idZone: data.codeZone });
      setValueRegionSelect(select[0]);
      if (data?.shop.length > 0) {
        setValueShopSelect(data?.shop[0]);
      } else {
        setValueShopSelect("");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const [open, setOpen] = React.useState(false);

  const send = async (e) => {
    e.preventDefault();
    setLoad(true);
    setErrorAlert("");
    try {
      //nom, codeAgent, fonction, telephone, idZone, idShop
      let donner = {
        nom,
        telephone,
        idvm: idvm !== "" ? idvm?.codeAgent : "",
        fonction: fonction?.value,
        codeAgent,
        idZone: valueRegionSelect?.idZone,
        idShop: valueShopSelect?.idShop,
      };
      const response = await axios.post(lien + "/postAgent", donner, config);
      if (response.status === 200) {
        setAgent([response.data, ...agents]);
        setValue({
          nom: "",
          telephone: "",
          codeAgent: "",
        });
        setIDvm("");
        setValueRegionSelect("");
        setValueShopSelect("");
        setOpen(true);
        setLoad(false);
      } else {
        setErrorAlert(response.data);
        setLoad(false);
      }

      // eslint-disable-next-line no-empty
    } catch (error) {
      setErrorAlert(error.message);
      setLoad(false);
    }
  };

  const sendUpdate = async () => {
    console.log(valueRegionSelect, agents);
    try {
      if (
        valueRegionSelect.idZone !== valueShopSelect.idZone &&
        !["ZBM", "PO"].includes(fonction?.value)
      ) {
        setErrorAlert(
          `le shop << ${valueShopSelect.shop} >> n'est pas de la region << ${valueRegionSelect.denomination} >>`,
        );
        setOpen(true);
      } else {
        setLoad(true);
        let donner = {
          nom,
          telephone,
          idvm: idvm !== "" ? idvm?.codeAgent : "",
          fonction: fonction?.value,
          codeAgent,
          _id: data._id,
          idZone: valueRegionSelect?.idZone,
          idShop: ["ZBM", "PO"].includes(fonction?.value)
            ? ""
            : valueShopSelect?.idShop,
        };

        const response = await axios.put(lien + "/updateAgent", donner, config);
        console.log(response, agents);
        if (response.status === 200) {
          const update = agents.map((x) =>
            x._id === response.data._id ? response.data : x,
          );
          setAgent(update);
          setLoad(false);
        } else {
          setErrorAlert(JSON.stringify(response.data));
          setLoad(false);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div style={{ padding: "10px", width: "23rem" }}>
      {load ? (
        <LoadingImage />
      ) : (
        <>
          <SimpleBackdrop open={load} title="Please wait..." />

          {errorAlert && (
            <DirectionSnackbar
              message={errorAlert}
              open={open}
              setOpen={setOpen}
            />
          )}
          <div>
            <Grid sx={{ marginTop: "10px", marginBottom: "10px" }}>
              <AutoComplement
                value={fonction}
                setValue={setFonction}
                options={label}
                title="Fonction"
                propr="title"
              />
            </Grid>
          </div>
          <div>
            <TextField
              className="textField"
              onChange={onChange}
              value={nom}
              label="Noms"
              name="nom"
              autoComplete="off"
              fullWidth
            />
          </div>
          <div style={{ margin: "10px 0px" }}>
            <TextField
              className="textField"
              onChange={onChange}
              value={telephone}
              label="telephone"
              name="telephone"
              autoComplete="on"
              fullWidth
            />
          </div>
          <div style={{ margin: "10px 0px" }}>
            <TextField
              className="textField"
              onChange={onChange}
              value={codeAgent}
              label="code de l'agent"
              name="codeAgent"
              autoComplete="off"
              fullWidth
            />
          </div>
          <>
            <Grid sx={{ marginTop: "10px" }}>
              {zone && zone.length > 0 && (
                <AutoComplement
                  value={valueRegionSelect}
                  setValue={setValueRegionSelect}
                  options={zone}
                  title="Regions"
                  propr="denomination"
                />
              )}
            </Grid>
            {!["PO", "ZBM"].includes(fonction?.value) && valueRegionSelect && (
              <Grid sx={{ marginTop: "10px" }}>
                {valueRegionSelect !== "" && valueRegionSelect !== null && (
                  <AutoComplement
                    value={valueShopSelect}
                    setValue={setValueShopSelect}
                    options={valueRegionSelect && valueRegionSelect.shop}
                    title="Shop"
                    propr="shop"
                  />
                )}
              </Grid>
            )}
          </>
          <p style={{ textAlign: "justify" }}>
            This field is mandatory for staff to link the Visit Household
            account to their default tracker account.
          </p>
          <div style={{ margin: "10px 0px" }}>
            <AutoComplement
              value={idvm}
              setValue={setIDvm}
              options={agentAdmin}
              title="Connect to"
              propr="nom"
            />
          </div>
          <Button
            variant="contained"
            fullWidth
            disabled={load}
            style={{ marginTop: "15px" }}
            onClick={data ? (e) => sendUpdate(e) : (e) => send(e)}
          >
            {load && <CircularProgress color="inherit" size={20} />}
            {data ? <Edit fontSize="small" /> : <Save />}
            <span style={{ marginLeft: "10px" }}>
              {data ? "Modifier" : "Enregistrer"}
            </span>
          </Button>
        </>
      )}
    </div>
  );
}

export default AddAgent;
