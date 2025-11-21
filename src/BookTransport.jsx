import React, { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./BookTransport.css";   // <-- Add CSS file

const BookTransport = () => {
  const { vehicleId } = useParams();

  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    pickupLocation: "",
    dropLocation: "",
    distanceKm: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, vehicleId };
      const res = await axios.post("http://localhost:4000/booking", payload);

      alert("Booking created successfully!");

      // 🔥 CLEAR FORM
      setForm({
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        pickupLocation: "",
        dropLocation: "",
        distanceKm: "",
      });

    } catch (error) {
      console.error(error);
      alert("Error creating booking");
    }
  };

  return (
    <div className="booking-container">
      <h2>Book Transport</h2>

      <form className="booking-form" onSubmit={handleSubmit}>
        <input value={form.customerName} name="customerName" placeholder="Your Name" onChange={handleChange} />
        <input value={form.customerEmail} name="customerEmail" placeholder="Email" onChange={handleChange} />
        <input value={form.customerPhone} name="customerPhone" placeholder="Phone" onChange={handleChange} />
        <input value={form.pickupLocation} name="pickupLocation" placeholder="Pickup Location" onChange={handleChange} />
        <input value={form.dropLocation} name="dropLocation" placeholder="Drop Location" onChange={handleChange} />
        <input value={form.distanceKm} name="distanceKm" placeholder="Distance in KM" onChange={handleChange} />

        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
};

export default BookTransport;
