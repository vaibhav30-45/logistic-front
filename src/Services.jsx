import React, { useEffect, useState } from 'react';
import './Services.css';

const Services = () => {
  const [services, setServices] = useState([]); // store data from backend
  const [loading, setLoading] = useState(true); // show loading spinner/text
  const [error, setError] = useState(null); // show error if API fails

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch("http://localhost:4000/service");
        console.log(response.json);
        if (!response.ok) {
          throw new Error("Failed to fetch services");
        }
        const data = await response.json();
        setServices(data.data); 
      } catch (err) {
        console.error(err);
        setError("Error fetching services. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return <p className="loading-text">Loading services...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  return (
    <section className="services-section">
      <div className="services-container">
        <h2>Our Services</h2>
        <p>Explore our range of AI-powered logistics services designed to simplify your supply chain.</p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="icon">{service.title}</div>
              <h3>Price : {service.price} ₹</h3>
              <p>{service.description}</p>
              <div className="buttons">
                <button className="learn-btn">Learn More</button>
                <button className="book-btn">Book Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
