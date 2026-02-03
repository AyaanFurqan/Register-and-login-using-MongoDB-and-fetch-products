import { useState } from 'react';

function RegisterForm() {
  // 1. Create states to hold input values

  const [name, setname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async (e) => {

    // 2. The "Integration" bit
    try {
      const response = await fetch('http://localhost:3000/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Tells backend you're sending JSON
        },
        body: JSON.stringify({ 
          name:name,
          email: email, 
          password: password 
        }),
      });

      const data = await response.json();

      

      if (response.ok) {
        alert("Registration Successful: " + data.message);
        console.log(data)
        
      } else {
        alert("Registration Failed: " + data.message);
      }
    } catch (error) {
      console.error("Connection error:", error);
    }
  };

  return (
    <div>
      <input 
        type="text" 
        placeholder="Name" 
        value={name}
        onChange={(e) => setname(e.target.value)} 
      />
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
      <button onClick={handleRegister} type="submit">Register</button>
    </div>
  );
}

export default RegisterForm;