import React from 'react'
import { useState } from 'react';

const Login = () => {

// 1. Create states to hold input values
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handlelogin = async (e) => {
    e.preventDefault(); // Prevents the page from refreshing

    // 2. The "Integration" bit
    try {
      const response = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Tells backend you're sending JSON
        },
        credentials:'include',
        body: JSON.stringify({ 
          email: email, 
          password: password 
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login Successful: " + data.message);
      } else {
        alert("Login  Failed: " + data.message);
      }
    } catch (error) {
      console.error("Connection error:", error);
    }
  };

  return (
    <div>
      <div>
      <input 
        type="email" 
        placeholder="Email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)} 
      />
      <input 
        type="password" 
        placeholder="Password" 
        value={password}
        onChange={(e) => setPassword(e.target.value)} 
      />
      <button onClick={handlelogin} type="submit">Register</button>
    </div>
    </div>
  )
}

export default Login;
