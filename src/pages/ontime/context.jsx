/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { createContext } from "react";
export const CreateContexteOntime = createContext();

const ContextOntime = (props) => {
  const [data_settings, setDataSetting] = React.useState([]);
  const [data_ontime, setDataOntime] = React.useState([]);
  return (
    <CreateContexteOntime.Provider
      value={{
        setDataSetting,
        data_settings,
        data_ontime,
        setDataOntime,
      }}
    >
      {props.children}
    </CreateContexteOntime.Provider>
  );
};
export default React.memo(ContextOntime);
