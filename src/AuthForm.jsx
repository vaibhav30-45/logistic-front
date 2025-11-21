import React, { useState } from 'react'

export default function AuthForm() {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const isValidEmail = (email) => {
        // Simple regex for basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Signup Handler
    const handleSignupSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!name || !email || !password) {
            alert('All fields are required.');
            return;
        }

        if (!isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        if (password.length < 8) {
            alert('Password must be at least 8 characters long.');
            return;
        }

        try {
            const response = await fetch("http://localhost:4000/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, password }), 
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message || 'Signup successful!');
                setIsLogin(true); // Switch to login after successful signup
            } else {
                alert(data.message || 'Signup failed. Try again.');
            }
        } catch (error) {
            alert('Error connecting to the server.');
            console.error(error);
        }
    };

    // Login Handler
    const handleLoginSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            alert('Email and password are required.');
            return;
        }

        if (!isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        try {
            const response = await fetch('http://localhost:4000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message || 'Login successful!');
            } else {
                alert(data.message || 'Login failed. Check your credentials.');
            }
        } catch (error) {
            alert('Error connecting to the server.');
            console.error(error);
        }
    };
    return (
        <div className='container'>
            <div className='form-container'>
                <div className='form-toggle'>
                    <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}>Login</button>
                    <button className={!isLogin ? 'active' : ""} onClick={() => setIsLogin(false)}>SignUp</button>
                </div>
                {isLogin ? <>
                    <div className='form'>
                        <h2>Login Form</h2>
                        <input
                            type='email'
                            placeholder='Email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            type='password'
                            placeholder='Password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <a href='#'>Forgot Password</a>
                        <button onClick={handleLoginSubmit}>Login</button>
                        <p>Not a member? <a href='#' onClick={() => setIsLogin(false)}>SignUp now</a></p>
                    </div>
                </> : <>
                    <div className='form'>
                        <h2>SignUp Form</h2>
                        <input
                            type='text'
                            placeholder='name'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <input
                            type='email'
                            placeholder='Email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            type='password'
                            placeholder='Password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button onClick={handleSignupSubmit}>SignUp</button>
                    </div>
                </>}
            </div>
        </div>
    )
}
