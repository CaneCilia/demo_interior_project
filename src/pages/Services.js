// Services.js
import React, { useState } from 'react';
import './Services.css'; // We'll add custom styles separately

const services = [
  {
    title: 'E-Services',
    image: '/public/service.jpg',
    description: 'Access a range of electronic support services including live chat, remote help, and online bookings.',
  },
  {
    title: 'Product Validator',
    image: '/images/validator.jpg',
    description: 'Verify the authenticity of your Samsung product and avoid counterfeit issues.',
  },
  {
    title: 'Warranty & Registration',
    image: '/images/warranty.jpg',
    description: 'Register your Samsung device and claim your warranty for eligible products.',
  },
  {
    title: 'Software & Drivers',
    image: '/images/software.jpg',
    description: 'Download latest drivers, firmware, and software updates for your devices.',
  },
  {
    title: 'Security Panel',
    image: '/images/security.jpg',
    description: 'Manage device security, firmware integrity, and Samsung Knox configuration.',
  },
  {
    title: 'Spares & Availability',
    image: '/images/spares.jpg',
    description: 'Check the availability of genuine Samsung spare parts and accessories.',
  },
];

const Services = () => {
  const [activeCard, setActiveCard] = useState(null);

  const handleCardClick = (index) => {
    setActiveCard(activeCard === index ? null : index);
  };

  return (
    <div className="services-container">
      <h1>Samsung Product Services</h1>
      <p>Explore our services to enhance your product experience.</p>
      <div className="card-grid">
        {services.map((service, index) => (
          <div
            key={index}
            className={`service-card ${activeCard === index ? 'active' : ''}`}
            onClick={() => handleCardClick(index)}
          >
            <img src={service.image} alt={service.title} className="card-image" />
            <h3>{service.title}</h3>
            {activeCard === index && <p className="card-description">{service.description}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
