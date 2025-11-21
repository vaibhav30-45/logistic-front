import React from 'react'
import companyLogo from '../src/assets/company-logo.jpg';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
    let navigate = useNavigate();

    return (
        <nav className="navbar">
            <div className="logo">
                <img src={companyLogo} alt="Company Logo" className="logo-img" />
            </div>
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/fleet">Fleet</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
            <button onClick={() =>{
                navigate('/login');
            }}
            className='btn login-btn'>Login</button>
        </nav>
    )
}
