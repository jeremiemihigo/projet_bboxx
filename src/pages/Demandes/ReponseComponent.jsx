/* eslint-disable react/prop-types */
import { Edit, Save } from "@mui/icons-material";
import SearchIcon from "@mui/icons-material/Search";
import {
  Alert,
  Backdrop,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  Grid,
  TextField,
} from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import axios from "axios";
import AutoComplement from "Control/AutoComplet";
import LoadingImage from "Control/Loading";
import DirectionSnackbar from "Control/SnackBar";
import { CreateContexteGlobal } from "GlobalContext";
import React, { useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { postReponse } from "Redux/Reponses";
import { config, lien, sat } from "static/Lien";

function ReponsesComponent({ update }) {
  const [info, setInfo] = React.useState({ regions: [], shops: [] });
  const { regions, shops } = info;
  const [load, setLoad] = React.useState(true);
  const dispatch = useDispatch();
  const [valueRegionSelect, setValueRegionSelect] = React.useState("");
  const [valueShopSelect, setValueShopSelect] = React.useState("");
  const [fetching, setFeching] = React.useState(false);
  const [intial, setInitial] = React.useState({
    codeCu: "",
    codeClient: "",
    consExpDays: "",
    nomClient: "",
    engagement: "",
    id_account_manager: "",
  });

  const loadInformationAdmin = async () => {
    try {
      const response = await axios.get(`${lien}/loadInformationAdmin`, config);
      if (response.status === 200) {
        setInfo({ shops: response.data.shop, regions: response.data.region });
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      setLoad(true);
      await loadInformationAdmin();
    };
    initialize();
  }, []);
  const onChange = (e) => {
    const { name, value } = e.target;
    setInitial({
      ...intial,
      [name]: value,
    });
  };
  const { demande, resetData } = useContext(CreateContexteGlobal);
  const { codeCu, codeClient, engagement, consExpDays, nomClient } = intial;
  let [status, setStatut] = React.useState({ payement: "", statut: "" });
  const { payement, statut } = status;
  const [message, setMessage] = React.useState("");
  const [openSnack, setOpenSnack] = React.useState(false);
  const [satselect, setSatselect] = React.useState("");

  function reset() {
    try {
      setInitial({
        codeCu: "",
        codeClient: "",
        consExpDays: "",
        nomClient: "",
      });
      setStatut({ payement: "", statut: "" });
      setValueRegionSelect("");
      setValueShopSelect("");
    } catch (error) {
      console.log(error);
    }
  }
  React.useEffect(() => {
    reset();
  }, [resetData]);

  const reponse = useSelector((state) => state.reponse);
  const [boxes, setBoxes] = React.useState("");

  const checkStatut = (chiffre) => {
    setBoxes("");
    setInitial({
      ...intial,
      consExpDays: chiffre,
    });
    let statut = "";
    let payement = "";
    if (chiffre >= 0) {
      statut = "installed";
      payement = "normal";
    }
    if (chiffre >= -30 && chiffre <= -1) {
      statut = "installed";
      payement = "expired";
    }
    if (chiffre >= -44 && chiffre <= -31) {
      statut = "installed";
      payement = "defaulted";
    }
    if (chiffre <= -45) {
      statut = "pending repossession";
      payement = "defaulted";
    }
    if (isNaN(chiffre)) {
      statut = "";
      payement = "";
    }
    setStatut({ payement, statut });
    return { payement, statut };
  };
  const userConnect = useSelector((state) => state.user?.user);

  const reponseData = async () => {
    if (!satselect || satselect === "") {
      setMessage("Veuillez renseigner le SAT");
      setOpenSnack(true);
    } else {
      if (
        codeClient.trim().length !== 12 ||
        !codeClient.toUpperCase().trim().startsWith("BDRC")
      ) {
        setMessage("Le code client n'est pas conforme");
        setOpenSnack(true);
      } else {
        if (
          demande &&
          !["PO", "ZBM"].includes(demande.agent.fonction) &&
          demande.agent.idShop !== valueShopSelect.idShop
        ) {
          setMessage(
            "Y a pas une conformité entre le shop du client et celui de l'agent",
          );
          setOpenSnack(true);
        } else {
          const datass = {
            idDemande: demande.idDemande,
            engagement,
            codeClient: codeClient.toUpperCase().trim(),
            codeCu: codeCu.trim(),
            codeAgent: userConnect?.codeAgent,
            clientStatut: statut,
            PayementStatut: payement,
            consExpDays: consExpDays.trim(),
            nomClient,
            idZone: valueShopSelect.idZone,
            idShop: valueShopSelect.idShop,
            fonctionAgent: demande.agent.fonction,
            codeAgentDemandeur: demande.codeAgent,
            _idDemande: demande._id,
            nomAgentSave: userConnect?.nom,
            createdAt: demande?.createdAt,
            nomDemandeur: demande.agent.nom,
            satSelect: satselect.nom_SAT,
            statut:
              demande.agent.fonction === "Account_Manager"
                ? satselect.nom_SAT.toUpperCase() !== demande.sat.toUpperCase()
                  ? "PENDING"
                  : "APPROVED"
                : "APPROVED",
            demande: {
              typeImage: demande.typeImage,
              numero: demande.numero,
              commune: demande.commune,
              updatedAt: demande.updatedAt,
              statut: demande.statut,
              sector: demande.sector,
              jours: demande?.jours,
              itemswap: demande?.itemswap,
              lot: demande.lot,
              cell: demande.cell,
              file: demande.file,
              reference: demande.reference,
              sat: demande.sat,
              raison: demande.raison,
            },
            type: demande.type,
            coordonnee: {
              longitude: demande.coordonnes.longitude,
              latitude: demande.coordonnes.latitude,
              altitude: demande.coordonnes.altitude,
            },
          };

          navigator.clipboard.writeText("");
          // console.log(datass);
          // const response = await axios.post(lien + '/reponsedemande', datass, config);
          // console.log(response);
          dispatch(postReponse(datass));

          // socket.emit('reponse', datass);
        }
      }
    }
  };
  React.useEffect(() => {
    if (reponse.postDemande === "success") {
      reset();
    }
  }, [reponse]);
  const modifier = async () => {
    setOpenSnack(false);
    const response = await axios.put(
      lien + "/reponse",
      {
        idReponse: update._id,
        data: {
          codeclient: codeClient,
          nomClient,
          codeCu,
          clientStatut: statut,
          PayementStatut: payement,
          consExpDays,
          idZone: valueRegionSelect.idZone,
          idShop: valueShopSelect.idShop,
        },
      },
      config,
    );
    if (response.status === 200) {
      setMessage("Done");
      setOpenSnack(true);
      reset();
    }
  };
  React.useEffect(() => {
    if (update) {
      let valeur = {
        consExpDays: update.consExpDays,
        codeClient: update.codeclient,
        codeCu: update.codeCu,
      };
      checkStatut(update.consExpDays);
      setInitial({
        ...intial,
        ...valeur,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [update]);

  const functioncheckBox = (valueItem, e) => {
    e.preventDefault();
    setBoxes(valueItem);
    if (valueItem === "inactive") {
      setStatut({ payement: "terminated", statut: "inactive" });
    } else {
      setStatut({
        payement: "pending fulfliment",
        statut: "pending activation",
      });
    }
  };
  const [patience, setPatience] = React.useState(false);
  const fetchCustomer = async () => {
    try {
      if (!fetching) {
        let clients =
          codeClient.trim().length === 12
            ? codeClient.toUpperCase().trim()
            : codeClient.length === 8
            ? "BDRC" + codeClient.trim()
            : "";
        if (clients !== "") {
          setFeching(true);
          const response = await axios.get(`${lien}/customer/${clients}`);
          if (response.status === 200) {
            const { info } = response.data;
            setInitial({
              ...intial,
              codeCu: info.customer_cu,
              nomClient: info.nomClient,
              consExpDays: "",
              codeClient: clients,
              engagement: info.engagement,
              id_account_manager: info.id_account_manager,
            });
            let zone = regions.filter((x) => x._id === info.region._id);
            setSatselect(
              sat.filter(
                (x) =>
                  x.nom_SAT.toUpperCase().trim() ===
                  info.sat.toUpperCase().trim(),
              )[0],
            );
            setFeching(false);
            setValueShopSelect(info.shop);
            setValueRegionSelect(zone[0]);

            setPatience(false);
          } else {
            setMessage(
              "Tu peux chercher ses informations dans pulse " + clients,
            );
            setOpenSnack(true);
            setFeching(false);
            setPatience(false);
            setInitial({
              ...intial,
              codeCu: "",
              nomClient: "",
              consExpDays: "",
            });
            setValueRegionSelect("");
            setValueShopSelect("");
          }
        }
      } else {
        setPatience(true);
      }
    } catch (error) {
      console.log(error);
      setFeching(false);
    } finally {
      setFeching(false);
    }
  };
  const fecthEnter = (e) => {
    if (e.keyCode === 13) {
      fetchCustomer();
    }
  };
  const postReponseEnter = (e) => {
    if (e.keyCode === 13) {
      reponseData();
    }
  };
  const nothing = () => {};

  const reponseState = useSelector((state) => state.reponse);

  return (
    <>
      {load ? (
        <LoadingImage />
      ) : (
        <>
          <Grid>
            {reponseState.postDemande === "rejected" && (
              <Alert variant="filled" severity="error">
                {reponseState.postDemandeError}
              </Alert>
            )}
            {reponseState.postDemande === "pending" && (
              <Backdrop
                sx={{
                  color: "#fff",
                  zIndex: (theme) => theme.zIndex.drawer + 1,
                }}
                open={true}
              >
                <div>
                  <p
                    style={{
                      textAlign: "center",
                      margin: "0px",
                      padding: "0px",
                    }}
                  >
                    Please wait...
                  </p>
                </div>
              </Backdrop>
            )}
            {patience && (
              <Backdrop
                sx={{
                  color: "#fff",
                  zIndex: (theme) => theme.zIndex.drawer + 1,
                }}
                open={true}
              >
                <div>
                  <p
                    style={{
                      textAlign: "center",
                      margin: "0px",
                      padding: "0px",
                    }}
                  >
                    Veuillez patientez la recherche des informations du client{" "}
                    {codeClient}
                  </p>
                </div>
              </Backdrop>
            )}

            {openSnack && (
              <DirectionSnackbar
                message={message}
                open={openSnack}
                setOpen={setOpenSnack}
              />
            )}
            <Grid container>
              <Grid item lg={10} xs={10}>
                <TextField
                  style={{ marginTop: "10px" }}
                  onChange={(e) => onChange(e)}
                  name="codeClient"
                  onKeyUp={(e) => fecthEnter(e)}
                  autoComplete="off"
                  fullWidth
                  value={codeClient}
                  label="Code du Client"
                />
              </Grid>
              <Grid
                item
                lg={2}
                xs={2}
                sx={{
                  display: "flex",
                  cursor: "pointer",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {fetching ? (
                  <CircularProgress size={15} />
                ) : (
                  <SearchIcon
                    onClick={(e) => fetchCustomer(e)}
                    fontSize="small"
                  />
                )}
              </Grid>
            </Grid>

            <TextField
              style={{ marginTop: "10px" }}
              onChange={(e) => onChange(e)}
              name="nomClient"
              autoComplete="off"
              fullWidth
              value={nomClient}
              label="Nom du Client"
            />
            <TextField
              style={{ marginTop: "10px" }}
              onChange={(e) => onChange(e)}
              value={codeCu}
              name="codeCu"
              autoComplete="off"
              fullWidth
              label="Code CU"
            />
            <Grid container>
              <Grid
                item
                lg={6}
                sm={6}
                xs={12}
                sx={{ marginTop: "10px", paddingRight: "3px" }}
              >
                {shops && (
                  <AutoComplement
                    value={valueShopSelect}
                    setValue={setValueShopSelect}
                    options={shops}
                    title="Shop"
                    propr="shop"
                  />
                )}
              </Grid>
              <Grid
                item
                lg={6}
                sm={6}
                xs={12}
                sx={{ marginTop: "10px", paddingRight: "3px" }}
              >
                {valueShopSelect && (
                  <AutoComplement
                    value={satselect}
                    setValue={setSatselect}
                    options={sat.filter(
                      (x) =>
                        x.shop.toUpperCase() ===
                        valueShopSelect.shop.toUpperCase(),
                    )}
                    title="SAT"
                    propr="nom_SAT"
                  />
                )}
              </Grid>
            </Grid>

            <div className="expiredDate">
              <TextField
                onChange={(e) => checkStatut(e.target.value)}
                style={{ marginTop: "10px" }}
                name="consExpDays"
                autoComplete="off"
                fullWidth
                onKeyUp={!update ? (e) => postReponseEnter(e) : () => nothing()}
                value={consExpDays}
                label="consExpDays"
              />
            </div>

            <Box sx={{ display: "flex" }}>
              <FormControl component="fieldset" variant="standard">
                <FormGroup>
                  <FormControlLabel
                    onClick={(e) => functioncheckBox("inactive", e)}
                    control={
                      <Checkbox
                        name="inactive"
                        checked={boxes === "inactive"}
                      />
                    }
                    label="Inactive"
                  />
                </FormGroup>
              </FormControl>
              <FormControl component="fieldset" variant="standard">
                <FormGroup>
                  <FormControlLabel
                    onClick={(e) => functioncheckBox("pending", e)}
                    control={
                      <Checkbox name="pending" checked={boxes === "pending"} />
                    }
                    label="Pending activation"
                  />
                </FormGroup>
              </FormControl>
            </Box>
            <Grid container>
              <Grid item lg={6} sx={{ paddingRight: "3px" }}>
                <TextField
                  style={{ marginTop: "10px" }}
                  onChange={(e) => {
                    e.preventDefault();
                    setStatut({
                      ...status,
                      statut: e.target.value,
                    });
                  }}
                  name="statut"
                  autoComplete="off"
                  disabled
                  fullWidth
                  value={statut}
                  label="Statut du client"
                />
              </Grid>
              <Grid item lg={6} sx={{ paddingRight: "3px" }}>
                {" "}
                <TextField
                  style={{ marginTop: "10px" }}
                  onChange={(e) => {
                    e.preventDefault();
                    setStatut({
                      ...status,
                      payement: e.target.value,
                    });
                  }}
                  name="payement"
                  disabled
                  autoComplete="off"
                  fullWidth
                  value={payement}
                  label="Statut Payement"
                />
              </Grid>
            </Grid>

            <div style={{ marginTop: "10px" }}>
              <Button
                disabled={!demande && !update ? true : false}
                fullWidth
                variant="contained"
                color="primary"
                onClick={
                  update
                    ? () => modifier()
                    : (e) => {
                        e.preventDefault();
                        reponseData();
                      }
                }
              >
                {update ? <Edit fontSize="small" /> : <Save fontSize="small" />}{" "}
                <span style={{ marginLeft: "10px" }}>
                  {" "}
                  {update ? "Update" : "Save"}
                </span>
              </Button>
            </div>
          </Grid>
        </>
      )}
    </>
  );
}
export default React.memo(ReponsesComponent);
