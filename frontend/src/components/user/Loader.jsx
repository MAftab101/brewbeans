import React from "react";

const Loader = ({ message = "Loading..." }) => {
  return (
    <div className="loader-container">
      <div className="loader-spinner"></div>
      <h3 className="loader-brand">BrewBeans</h3>
      <p className="loader-message">{message}</p>
    </div>
  );
};

export default Loader;
