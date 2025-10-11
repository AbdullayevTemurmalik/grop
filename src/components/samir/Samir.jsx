import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import "./Samir.css";
const Samir = () => {
  return (
    <div className="container">
      <div className="samir-wrap">
        <div className="samir-title">
          <h2>Our working Process</h2>
          <div>
            <p>Step-by-Step Guide to Achieving</p>
            <p>Your Business Goals</p>
          </div>
        </div>
        <div className="samir-info-wrap">
          <div className="samir-first">
            <div className="others-top">
              <div className="first-top">
                <h3 className="title-others">01</h3>
                <h4>Consultation</h4>
              </div>
              <div>
                <span>
                  <FaMinus className="icon-samir" />
                </span>
              </div>
            </div>
            <hr className="line" />
            <div className="others-bottom">
              <p>
                During the initial consultation, we will discuss your business
                goals and objectives, target audience, and current marketing
                efforts. This will allow us to understand your needs and tailor
                our services to best fit your requirements.
              </p>
            </div>
          </div>
          <div className="samir-others">
            <div className="samir-others-top">
              <h3>02</h3>
              <h4>Research and Strategy Development</h4>
            </div>
            <div>
              <span>
                <FaPlus className="icon-samir" />
              </span>
            </div>
          </div>
          <div className="samir-others">
            <div className="samir-others-top">
              <h3>03</h3>
              <h4>Implementation</h4>
            </div>
            <span>
              <FaPlus className="icon-samir" />
            </span>
          </div>
          <div className="samir-others">
            <div className="samir-others-top">
              <h3>04</h3>
              <h4>Monitoring and Optimizationt</h4>
            </div>
            <span>
              <FaPlus className="icon-samir" />
            </span>
          </div>
          <div className="samir-others">
            <div className="samir-others-top">
              <h3>05</h3>
              <h4>Reporting and Communication</h4>
            </div>
            <span>
              <FaPlus className="icon-samir" />
            </span>
          </div>
          <div className="samir-others">
            <div className="samir-others-top">
              <h3>06</h3>
              <h4>Continual Improvement</h4>
            </div>
            <span>
              <FaPlus className="icon-samir" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Samir;
