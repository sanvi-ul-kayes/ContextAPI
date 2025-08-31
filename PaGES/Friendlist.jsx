import React, { useState } from "react";
import { useContext } from "react";
import UserContext from "../Context/userContext";

const Friendlist = () => {
  const [text, setText] = useState("");
  let { name, setName } = useContext(UserContext);
  const handleChange = (e) => {
    setText(e.target.value);
  };
  const handleSubmit = () => {
    setName(text);
  };

  return (
    <div className="mb-5">
      <input
        onChange={handleChange}
        className="border border-black bg-amber-200"
        type="text"
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default Friendlist;
