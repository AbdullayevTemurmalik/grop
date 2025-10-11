import React from "react";
import "./Asadbek.css";

const Asadbek = () => {
  const services = [
    {
      id: 1,
      title: "Search engine optimization",
      bgColor: "bg-light",
      titleBg: "bg-green",
      icon: "seo-icon.svg",
    },
    {
      id: 2,
      title: "Pay-per-click advertising",
      bgColor: "bg-green",
      titleBg: "bg-green",
      icon: "ppc-icon.svg",
    },
    {
      id: 3,
      title: "Social Media Marketing",
      bgColor: "bg-dark",
      titleBg: "bg-white",
      icon: "smm-icon.svg",
    },
    {
      id: 4,
      title: "Email Marketing",
      bgColor: "bg-light",
      titleBg: "bg-green",
      icon: "email-icon.svg",
    },
    {
      id: 5,
      title: "Content Creation",
      bgColor: "bg-green",
      titleBg: "bg-white",
      icon: "content-icon.svg",
    },
    {
      id: 6,
      title: "Analytics and Tracking",
      bgColor: "bg-dark",
      titleBg: "bg-green",
      icon: "analytics-icon.svg",
    },
  ];

  return (
    <section className="services">
      <div className="services-header">
        <h2 className="services-title">Services</h2>
        <p className="services-description">
          At our digital marketing agency, we offer a range of services to help
          businesses grow and succeed online. These services include:
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div key={service.id} className={`service-card ${service.bgColor}`}>
            <div className="service-content">
              <h3 className={`service-name ${service.titleBg}`}>
                {service.title}
              </h3>
              <div className="service-icon"></div>
            </div>
            <button className="learn-more-btn">
              <span className="arrow-icon">↗</span>
              <span>Learn more</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Asadbek;
