import React, { useContext } from "react";
import UserContext from "../Context/userContext";

const GroupList = () => {
  let { name } = useContext(UserContext);
  return (
    <div className=" border border-gray-50 bg-gray-600 text-white ">{name}</div>
  );
};

export default GroupList;
