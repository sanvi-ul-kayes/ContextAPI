import React, { useState } from "react";
import UserContext from "./userContext";

const UserProviderContext = ({ children }) => {
  let [name, setName] = useState("");
  return (
    <UserContext.Provider value={{ name, setName }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProviderContext;
