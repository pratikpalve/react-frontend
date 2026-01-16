// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './AuthPage.css';
// import axios from 'axios';
// import {
//   FiUser,
//   FiLock,
//   FiPhone,
//   FiCreditCard,
//   FiMail,
//   FiHome,
//   FiCalendar
// } from 'react-icons/fi'; // feather icons

// function AuthPage() {
//   const navigate = useNavigate();
//   const [mode, setMode] = useState('login');
//   const [formData, setFormData] = useState({
//     username: '',
//     password: '',
//     confirmPassword: '',
//     firstName: '',
//     lastName: '',
//     address: '',
//     phone: '',
//     aadhar: '',
//     email: '',
//     dob: ''
//   });
//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     let errorMsg = '';

//     if (name === 'firstName' || name === 'lastName') {
//       if (/[^a-zA-Z]/.test(value)) {
//         errorMsg = 'Only letters are allowed';
//       }
//     }

//     if (name === 'phone' || name === 'aadhar') {
//       if (/[^0-9]/.test(value)) {
//         errorMsg = 'Only digits are allowed';
//       }
//     }

//     setFormData({ ...formData, [name]: value });
//     setErrors({ ...errors, [name]: errorMsg });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (mode === 'signup') {
//       if (
//         !formData.password ||
//         !formData.confirmPassword ||
//         !formData.firstName ||
//         !formData.lastName ||
//         !formData.phone ||
//         !formData.aadhar ||
//         !formData.dob
//       ) {
//         alert('Please fill all required fields.');
//         return;
//       }

//       if (formData.password !== formData.confirmPassword) {
//         alert('Passwords do not match!');
//         return;
//       }

//       const signupData = { ...formData, username: formData.aadhar };

//       try {
//         await axios.post('http://localhost:8080/api/users/signup', signupData);
//         alert('Signup successful! Please login now.');
//         setFormData({
//           username: '',
//           password: '',
//           confirmPassword: '',
//           firstName: '',
//           lastName: '',
//           address: '',
//           phone: '',
//           aadhar: '',
//           email: '',
//           dob: ''
//         });
//         setMode('login');
//       } catch (error) {
//         console.error(error);
//         alert('Error while signing up. Possibly user with this Aadhar already exists');
//       }
//     } else {
//       if (!formData.username || !formData.password) {
//         alert('Please enter username and password.');
//         return;
//       }

//       if (formData.username === 'root' && formData.password === 'root') {
//         alert('Login successful!');
//         navigate('/dashboard');
//         return;
//       }

//       try {
//         const response = await axios.post('http://localhost:8080/api/users/login', {
//           username: formData.username,
//           password: formData.password
//         });

//         if (response.data === true) {
//           alert('Login successful!');
//           navigate('/dashboard');
//         } else {
//           alert('Invalid credentials!');
//         }
//       } catch (error) {
//         console.error(error);
//         alert('Error while logging in');
//       }
//     }
//   };

//   return (
//     <div className="container">
//       {/* Top buttons */}
//       <div className="top-buttons">
//         <button
//           onClick={() => setMode('login')}
//           className={`mode-button ${mode === 'login' ? 'active' : ''}`}
//         >
//           Login
//         </button>
//         <button
//           onClick={() => setMode('signup')}
//           className={`mode-button ${mode === 'signup' ? 'active' : ''}`}
//         >
//           Signup
//         </button>
//       </div>

//       <form onSubmit={handleSubmit} className="form">
//         <h2>{mode === 'login' ? 'Login' : 'Signup'}</h2>

//         {/* LOGIN MODE */}
//         {mode === 'login' && (
//           <>
//             <label className="label">
//               <FiCreditCard className="icon" /> Username (Aadhar Number) <span className="required">*</span>
//               <input
//                 type="text"
//                 name="username"
//                 value={formData.username}
//                 onChange={handleChange}
//                 className="input"
//               />
//             </label>

//             <label className="label">
//               <FiLock className="icon" /> Password <span className="required">*</span>
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className="input"
//               />
//             </label>
//           </>
//         )}

//         {/* SIGNUP MODE */}
//         {mode === 'signup' && (
//           <>
//             <label className="label">
//               <FiUser className="icon" /> Baby First Name <span className="required">*</span>
//               <input
//                 type="text"
//                 name="firstName"
//                 value={formData.firstName}
//                 onChange={handleChange}
//                 className="input"
//               />
//               {errors.firstName && <p className="error">{errors.firstName}</p>}
//             </label>

//             <label className="label">
//               <FiUser className="icon" /> Baby Last Name <span className="required">*</span>
//               <input
//                 type="text"
//                 name="lastName"
//                 value={formData.lastName}
//                 onChange={handleChange}
//                 className="input"
//               />
//               {errors.lastName && <p className="error">{errors.lastName}</p>}
//             </label>

//             <label className="label">
//               <FiUser className="icon" /> Baby Mother Name <span className="required">*</span>
//               <input
//                 type="text"
//                 name="lastName"
//                 value={formData.lastName}
//                 onChange={handleChange}
//                 className="input"
//               />
//               {errors.lastName && <p className="error">{errors.lastName}</p>}
//             </label>

//             <label className="label">
//               <FiCreditCard className="icon" /> Mother Aadhar Number <span className="required">*</span>
//               <input
//                 type="text"
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 maxLength="14"
//                 className="input"
//               />
//               {errors.phone && <p className="error">{errors.phone}</p>}
//             </label>

//             <label className="label">
//               <FiCreditCard className="icon" /> Father Aadhar Number <span className="required">*</span>
//               <input
//                 type="text"
//                 name="aadhar"
//                 value={formData.aadhar}
//                 onChange={handleChange}
//                 maxLength="12"
//                 className="input"
//               />
//               {errors.aadhar && <p className="error">{errors.aadhar}</p>}
//             </label>

//             <label className="label">
//               <FiCalendar className="icon" /> Date of Birth <span className="required">*</span>
//               <input
//                 type="date"
//                 name="dob"
//                 value={formData.dob}
//                 onChange={handleChange}
//                 className="input"
//               />
//             </label>

//             <label className="label">
//               <FiMail className="icon" /> Email (Optional)
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="input"
//               />
//             </label>

//             <label className="label">
//               <FiHome className="icon" /> Address (Optional)
//               <input
//                 type="text"
//                 name="address"
//                 value={formData.address}
//                 onChange={handleChange}
//                 className="input"
//               />
//             </label>

//             <label className="label">
//               <FiLock className="icon" /> Password <span className="required">*</span>
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className="input"
//               />
//             </label>

//             <label className="label">
//               <FiLock className="icon" /> Confirm Password <span className="required">*</span>
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 className="input"
//               />
//             </label>
//           </>
//         )}

//         <button type="submit" className="submit-button">
//           {mode === 'login' ? 'Login' : 'Signup'}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default AuthPage;




// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./AuthPage.css";
// import axios from "axios";
// import { FiCreditCard, FiLock } from "react-icons/fi";

// function AuthPage() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.username || !formData.password) {
//       alert("Please enter username and password.");
//       return;
//     }

//     if (formData.username === "root" && formData.password === "root") {
//       alert("Login successful!");
//       navigate("/dashboard");
//       return;
//     }

//     try {
//       const response = await axios.post(
//         "http://localhost:8080/api/users/login",
//         {
//           username: formData.username,
//           password: formData.password,
//         }
//       );

//       if (response.data === true) {
//         alert("Login successful!");
//         navigate("/dashboard");
//       } else {
//         alert("Invalid credentials!");
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Error while logging in");
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form onSubmit={handleSubmit} className="auth-form">
//         <h2 className="form-title">Login</h2>

//         <div className="input-group">
//           <FiCreditCard className="input-icon" />
//           <input
//             type="text"
//             name="username"
//             placeholder="Aadhar Number"
//             value={formData.username}
//             onChange={handleChange}
//             className="input-field"
//           />
//         </div>

//         <div className="input-group">
//           <FiLock className="input-icon" />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={formData.password}
//             onChange={handleChange}
//             className="input-field"
//           />
//         </div>

//         <button type="submit" className="submit-button">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

// export default AuthPage;




// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./AuthPage.css";
// import axios from "axios";
// import { FiCreditCard, FiLock } from "react-icons/fi";

// function AuthPage() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.username || !formData.password) {
//       alert("Please enter username and password.");
//       return;
//     }

//     // Case 1: root login
//     if (formData.username === "root" && formData.password === "root") {
//       alert("Login successful!");
//       navigate("/dashboard");
//       return;
//     }

//     // Case 2: normal user login (Father Aadhar)
//     try {
//       const response = await axios.post(
//         "http://localhost:8080/api/users/login",
//         {
//           userId: formData.username, // sending fatherAadhar
//           password: formData.password,
//         }
//       );

//       if (response.data === true) {
//         alert("Login successful!");
//         navigate("/user-profile", { state: { userId: formData.username } });
//       } else {
//         alert("Invalid credentials!");
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Error while logging in");
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form onSubmit={handleSubmit} className="auth-form">
//         <h2 className="form-title">Login</h2>

//         <div className="input-group">
//           <FiCreditCard className="input-icon" />
//           <input
//             type="text"
//             name="username"
//             placeholder="Aadhar Number"
//             value={formData.username}
//             onChange={handleChange}
//             className="input-field"
//           />
//         </div>

//         <div className="input-group">
//           <FiLock className="input-icon" />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={formData.password}
//             onChange={handleChange}
//             className="input-field"
//           />
//         </div>

//         <button type="submit" className="submit-button">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

// export default AuthPage;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AuthPage.css";
import axios from "axios";
import { FiCreditCard, FiLock } from "react-icons/fi";

function AuthPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.password) {
      alert("Please enter username and password.");
      return;
    }

    // Admin login
    if (formData.username === "root" && formData.password === "root") {
      alert("Login successful!");
      localStorage.setItem("adminLoggedIn", "true");
      navigate("/dashboard");
      return;
    }

    // Normal user login via backend
    try {
     const response = await axios.post(
  "http://localhost:8080/api/users/login",
  {
    fatherAadhar: formData.username, // value typed in username input
    password: formData.password
  }
);


      if (response.data === true) {
        alert("Login successful!");
        localStorage.setItem("userLoggedIn", "true");
        localStorage.setItem("userId", formData.username);
        navigate("/user-profile");
      } else {
        alert("Invalid credentials!");
      }
    } catch (error) {
      console.error(error);
      alert("Error while logging in");
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2 className="form-title">Login</h2>

        <div className="input-group">
          <FiCreditCard className="input-icon" />
          <input
            type="text"
            name="username"
            placeholder="Father Aadhar Number"
            value={formData.username}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        <div className="input-group">
          <FiLock className="input-icon" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        <button type="submit" className="submit-button">
          Login
        </button>
      </form>
    </div>
  );
}

export default AuthPage;
