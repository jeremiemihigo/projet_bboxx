/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import axios from 'axios';
import LoadingImage from 'Control/Loading';
import { CreateContexteGlobal } from 'GlobalContext';
import React, { createContext } from 'react';
import { useSelector } from 'react-redux';
import { config, lien, lien_issue } from 'static/Lien';
export const CreateContexteTable = createContext();

const ContexteTable = (props) => {
  const [satSelect, setSatSelect] = React.useState('');
  const { socket, handleLogout } = React.useContext(CreateContexteGlobal);
  const [messages, setMessage] = React.useState();
  const [sending, setSending] = React.useState(false);
  const user = useSelector((state) => state.user.user);
  //
  const [select, setSelect] = React.useState(7);
  const [plainteSelect, setPlainteSelect] = React.useState('');
  const [adresse, setAdresse] = React.useState();
  const [historique, setHistorique] = React.useState({ appel: [], info: [] });
  const [shopSelect, setShopSelect] = React.useState('');
  const [otherItem, setOtherItem] = React.useState('');
  const [raisonOngoing, setRaisonOngoing] = React.useState('');

  const [item, setItem] = React.useState('');
  const [state, setState] = React.useState({
    codeclient: '',
    nomClient: '',
    contact: '',
    recommandation: '',
  });

  const annuler = () => {
    setState({
      codeclient: '',
      nomClient: '',
      contact: '',
      recommandation: '',
    });
    setShopSelect('');
    setOtherItem('');
    setAdresse();
    setPlainteSelect('');
    setItem('');
    setSelect(7);
    setHistorique({ appel: [], info: [] });
  };

  const onchange = (e) => {
    const { name, value } = e.target;
    setState({
      ...state,
      [name]: value,
    });
  };
  const sendEscalader = async (statut) => {
    try {
      setMessage();
      setSending(true);
      const data = {
        typePlainte: item?.title,
        codeclient: state.codeclient,
        plainteSelect: plainteSelect?.title,
        nomClient: state.nomClient,
        contact: state.contact,
        shop: shopSelect?.shop,
        statut,
        operation: 'backoffice',
        type: 'support',
      };
      if (statut === 'Downgrade') {
        data.downgrade = {
          kit: state?.kit_downgrade,
          num_synchro: state?.num_synchro_downgrade,
        };
      }
      if (statut === 'Customer Information') {
        data.adresse = {
          commune: state?.commune,
          quartier: state?.quartier,
          avenue: state?.avenue,
          reference: state?.reference,
          contact: state?.new_contact,
          sat: satSelect?.sat,
        };
      }
      if (statut === 'Regularisation') {
        data.regularisation = {
          jours: state?.jours,
          cu: state?.cu,
          date_coupure: state.date_coupure,
          raison: state?.raison_regul,
        };
      }
      if (statut === 'Repossession volontaire') {
        data.repo_volontaire = {
          num_synchro: state?.num_synchro_repo,
          materiel: state?.materiel_repo,
        };
      }
      if (statut === 'Upgrade') {
        data.upgrade = state?.materiel_upgr;
      }
      if (statut === 'Rafraichissement') {
        data.decodeur = state?.rafraichissement;
      }
      const response = await axios.post(
        lien_issue + '/escalader',
        data,
        config
      );
      if (response.status === 200) {
        setSending(false);
        annuler();
      } else {
        setSending(false);
        setMessage(response.data);
      }
    } catch (error) {
      setMessage(JSON.stringify(error));
    }
  };
  const [shop, setShop] = React.useState();
  const [loading, setLoading] = React.useState(true);
  const loadingShop = async () => {
    try {
      const response = await axios.get(lien + '/shop', config);
      if (response.status === 200) {
        setShop(response.data);
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      setLoading(true);
      await loadingShop();
    };
    initialize();
  }, []);
  const [nowCall, setNowCall] = React.useState();
  React.useEffect(() => {
    if (socket) {
      socket.on('plainte', (donner) => {
        setNowCall(donner);
      });
    }
  }, [socket]);
  const [client, setClient] = React.useState([]);
  const fetchAndAdd = () => {
    try {
      if (client && client.length > 0) {
        let i = _.filter(client, { idPlainte: nowCall.idPlainte });
        if (i.length > 0) {
          setClient(client.map((x) => (x._id === nowCall._id ? nowCall : x)));
          // let index = client.indexOf({ idPlainte: nowCall.idPlainte });
          // let lastValue = [...client];
          // lastValue[index] = nowCall;
          // setClient(lastValue);
        } else {
          setClient([...client, nowCall]);
        }
      } else {
        setClient(nowCall);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    try {
      if (nowCall) {
        if (user?.backOffice_plainte && nowCall?.operation === 'backoffice') {
          fetchAndAdd();
        } else {
          if (
            user?.fonction === 'superUser' ||
            (user?.fonction === 'admin' &&
              user?.valuefilter.includes(nowCall?.shop)) ||
            (user?.synchro_shop.length > 0 &&
              user?.synchro_shop.includes(nowCall?.shop)) ||
            (user?.plainte_callcenter && nowCall?.submitedBy === user?.nom)
          ) {
            fetchAndAdd();
          }
        }
      }
    } catch (error) {
      console.log(error);
    }
  }, [nowCall]);
  const [periode, setPeriode] = React.useState(
    localStorage.getItem('month') || 'this'
  );
  const loadingCustomer = async () => {
    try {
      const response = await axios.get(
        `${lien_issue}/client/${periode}`,
        config
      );
      if (response.status === 200) {
        setClient(response.data);
      } else {
        handleLogout();
      }
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    loadingCustomer();
  }, [periode]);
  return (
    <CreateContexteTable.Provider
      value={{
        onchange,
        sendEscalader,
        satSelect,
        setSatSelect,
        state,
        select,
        shop,
        setSelect,
        plainteSelect,
        setPlainteSelect,
        adresse,
        sending,
        setSending,
        setAdresse,
        historique,
        client,
        setClient,
        setState,
        setHistorique,
        //----------
        shopSelect,
        setShopSelect,
        messages,

        item,
        setItem,
        otherItem,
        setOtherItem,
        annuler: annuler,
        setRaisonOngoing,
        raisonOngoing,
        setPeriode,
        periode,
      }}
    >
      {loading ? <LoadingImage /> : props.children}
    </CreateContexteTable.Provider>
  );
};
export default React.memo(ContexteTable);
