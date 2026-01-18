import React from "react";
import "./sign.css"

const Field = ({ type, placeholder, name, value, onChange, error, isValid }) => {
  let validationClass = "";
  if (error) {
    validationClass = "is-invalid";
  } else if (isValid) {
    validationClass = "is-valid";
  }

  return (
    <div className="mb-3 w-100">
      <input 
        name={name}
        type={type} 
        required
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`form-control ${validationClass}`}
      />
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
};

export default Field;