/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { createContext, useState } from "react";
export const CreateContexte = createContext();

const ContexteAll = (props) => {
  // const navigation = useNavigate();
  // const LogOut = () => {
  //   navigation("/login", { replace: true });
  // };

  const [demande, setDemande] = useState();
  const [user, setUser] = useState();
  const [update, setUpdate] = useState();
  const [chat, setChat] = useState();

  return (
    <CreateContexte.Provider
      value={{
        //LogOut,
        user,
        setUser,
        demande,
        setDemande,
        update,
        setUpdate,
        chat,
        setChat,
      }}
    >
      {props.children}
    </CreateContexte.Provider>
  );
};
export default React.memo(ContexteAll);
