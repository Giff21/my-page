import React from "react";
import "./Footer.css";
import BckgroundImage from "../BckgroundImage/BckgroundImage";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <BckgroundImage />
      <div className="footer-left"></div>

      <div className="footer-center">
        <p> date : {new Date().getFullYear()} </p>
      </div>

      <div className="footer-right"></div>
    </footer>
  );
};
export default Footer;
