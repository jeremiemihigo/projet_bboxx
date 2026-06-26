/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { createContext, useState } from "react";
export const CreateContexteCommunication = createContext();

const ContextCommunication = (props) => {
  const [package_message, setPackageMessage] = useState([]);
  return (
    <CreateContexteCommunication.Provider
      value={{
        package_message,
        setPackageMessage,
      }}
    >
      {props.children}
    </CreateContexteCommunication.Provider>
  );
};
export default React.memo(ContextCommunication);
