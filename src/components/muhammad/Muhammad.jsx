import React from "react";
import "./Muhammad.css";
import myImage from "./image/logo.svg";
const Muhammad = () => {
  return (
    <div className="container">
      <div className='nav-wrap'>
        <div className="nav-logo">
          <img src={myImage} alt="" />
        </div>
        <nav className="nav-navi">
          <ul>
            <li>
              <a href="">About us</a>
            </li>
            <li>
              <a href="">Services</a>
            </li>
            <li>
              <a href="">Use Cases</a>
            </li>
            <li>
              <a href="">Pricing</a>
            </li>
            <li>
              <a href="">Blog</a>
            </li>
          </ul>
        </nav>
        <div className="nav-btn">
          <button>Request a quote</button>
        </div>
      </div>
    </div>
  );
};

export default Muhammad;
