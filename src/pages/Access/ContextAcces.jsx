/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import LoadingImage from "Control/Loading";
import React, { createContext } from "react";
import { config, lien } from "static/Lien";
export const CreateContexteAccess = createContext();

const ContexteAccess = (props) => {
  const [agentadmin, setInformations] = React.useState([]);
  const [load, setLoad] = React.useState(true);

  const loadingInformation = async () => {
    try {
      const response = await axios.get(lien + "/readAgentAdmin", config);

      if (response.status === 200) {
        setInformations(response.data);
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

  return (
    <CreateContexteAccess.Provider value={{ agentadmin }}>
      {load ? <LoadingImage /> : props.children}
    </CreateContexteAccess.Provider>
  );
};
export default React.memo(ContexteAccess);
