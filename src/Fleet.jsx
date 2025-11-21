import React, { useEffect, useState } from 'react';
import './Fleet.css';
import { useNavigate } from "react-router-dom";
import BookTransport from './BookTransport.jsx';

const Services = () => {
  const [services, setFleets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const navigate = useNavigate();

  useEffect(() => {
    const fetchFleets = async () => {
      try {
        const response = await fetch("http://localhost:4000/fleet");
        if (!response.ok) {
          throw new Error("Failed to fetch fleets");
        }
        const data = await response.json();
        setFleets(data.data); 
      } catch (err) {
        console.error(err);
        setError("Error fetching services. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchFleets();
  }, []);

  if (loading) {
    return <p className="loading-text">Loading fleets...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  return (
    <section className="services-section">
      <div className="services-container">
        <h2>Fleets</h2>
        <p>Explore our logistics Fleets.</p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="icon">{service.vehicleName}</div>
              <h3>Type : {service.vehicleType}</h3>
              <p><strong>Capacity : {service.capacity}</strong></p>
              <p><strong>Availability : {service.availability ? 'Available' : 'Not Available'}</strong></p>
              <p><strong>Price : {service.pricePerKm}/km</strong></p>
              <div className="buttons">
                {/* <button className="learn-btn">Get Quote</button> */}
                <button
  className="book-btn"
  onClick={() => navigate(`/book-transport/${service._id}`)}
>
  Book Transport
</button>


              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
