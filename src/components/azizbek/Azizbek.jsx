import "./Azizbek.css";
import logo_1 from "../../assets/logo-1.png";
import logo_2 from "../../assets/logo-2.png";
import logo_3 from "../../assets/logo-3.png";
import logo_4 from "../../assets/logo-4.png";
import logo_5 from "../../assets/logo-5.png";
import logo_6 from "../../assets/logo-6.png";

import heroImg from "../../assets/hero-imgs.png";
const Azizbek = () => {
  return (
    <div>
      <div className="hero-section ">
        <div className="container hero-inside">
          <div className="hero-left">
            <h1 className="hero-title">
              Navigating the digital landscape for success
            </h1>
            <p className="hero-text">
              Our digital marketing agency helps businesses grow and succeed
              online through a range of services including SEO, PPC, social
              media marketing, and content creation.
            </p>
            <button className="hero-btn">Book a consultation</button>
          </div>
          <div className="hero-right">
            <img src={heroImg} alt="hero img" className="hero-img" />
          </div>
        </div>
        <div className="container hero-bottom">
          <img src={logo_1} alt="hero logo" className="hero-bottom-img" />
          <img src={logo_2} alt="hero logo" className="hero-bottom-img" />
          <img src={logo_3} alt="hero logo" className="hero-bottom-img" />
          <img src={logo_4} alt="hero logo" className="hero-bottom-img" />
          <img src={logo_5} alt="hero logo" className="hero-bottom-img" />
          <img src={logo_6} alt="hero logo" className="hero-bottom-img" />
        </div>
      </div>
    </div>
  );
};

export default Azizbek;
