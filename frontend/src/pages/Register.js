// import React, { useState } from 'react';
// import axios from 'axios';

// const Register = () => {
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     department: '',
//     password: '',
//     isSenior: false
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post('/api/auth/register', formData);
//       alert(res.data.message);
//     } catch (error) {
//       alert(error.response?.data?.message || 'Registration failed');
//     }
//   };

//   return (
//     <div style={{ maxWidth: '400px', margin: '0 auto' }}>
//       <h2>Register</h2>
//       <form onSubmit={handleSubmit}>
//         <input name="fullName" type="text" placeholder="Full Name" onChange={handleChange} required /><br />
//         <input name="email" type="email" placeholder="Email" onChange={handleChange} required /><br />
//         <input name="department" type="text" placeholder="Department" onChange={handleChange} required /><br />
//         <input name="password" type="password" placeholder="Password" onChange={handleChange} required /><br />
//         <label>
//           <input type="checkbox" name="isSenior" onChange={handleChange} />
//           I am a senior
//         </label><br />
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// };

// export default Register;

 
import React, { useState } from 'react';
import axios from 'axios';
import './Register.css';

const Register = () => {
   const [formData, setFormData] = useState({
     fullName: '',
     email: '',
     department: '',
     password: '',
     isSenior: false
   });

   const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/register', formData);
      alert(res.data.message);
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="register-container">
      <div className="register-left">
        <h2>Welcome Back!</h2>
        <p>To keep connected with us please login with your personal info</p>
        <a href="/login">
          <button className="signin-btn">SIGN IN</button>
        </a>
      </div>

      <div className="register-right">
        <h2>Create Account</h2>
        <div className="social-icons">
          <i className="fab fa-facebook-f"></i>
          <i className="fab fa-google-plus-g"></i>
          <i className="fab fa-linkedin-in"></i>
        </div>
        <p className="or-text">or use your email for registration</p>

        <form onSubmit={handleSubmit} className="register-form">
          <input name="fullName" type="text" placeholder="Full Name" onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
          <input name="department" type="text" placeholder="Department" onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
          <label className="checkbox-label">
            <input type="checkbox" name="isSenior" onChange={handleChange} />
            I am a senior
          </label>
          <button type="submit" className="signup-btn">SIGN UP</button>
        </form>
      </div>
    </div>
  );
};

export default Register;

