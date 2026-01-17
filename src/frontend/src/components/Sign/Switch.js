import React from 'react';
import { useNavigate } from 'react-router-dom';
import "./sign.css";

const Switch = ({ text, oppAction }) => {
  const navigate = useNavigate();
  
  return (
    <button 
        type="button" 
        onClick={() => navigate(`/${oppAction}`)} 
        className="link-btn"
    > 
        {text} 
    </button> 
  );
};

export default Switch;