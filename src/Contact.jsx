import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [message, setMessage] = useState('')

    const validateEmail = (email) => {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(email);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !email || !phone || !message) {
            alert('Please fill in all fields.');
            return;
        }

        if (!validateEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        try {
            const response = await fetch("http://localhost:4000/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, phone, message }),
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message || "Contact form submitted successfully!");
                // clear form
                setName('');
                setEmail('');
                setPhone('');
                setMessage('');
            } else {
                alert(data.message || "Something went wrong!");
            }

        } catch (err) {
            console.error("Error:", err);
            alert("Server error! Please try again later.");
        }
    };

    return (
        <section className="contact-section">
            <div className="contact-container">
                <h2>Contact Us</h2>
                <p>Have any questions or feedback? We’d love to hear from you!</p>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => { setName(e.target.value) }}
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => { setEmail(e.target.value) }}
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone</label>
                        <input
                            type="text"
                            placeholder="Enter your phone number"
                            value={phone}
                            onChange={(e) => { setPhone(e.target.value) }}
                        />
                    </div>

                    <div className="form-group">
                        <label>Message</label>
                        <textarea
                            rows="5"
                            placeholder="Write your message..."
                            value={message}
                            onChange={(e) => { setMessage(e.target.value) }}
                        />
                    </div>

                    <button type="submit">
                        Send
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Contact