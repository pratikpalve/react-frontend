// import React, { useState } from 'react';
// import './Patient.css';
// import { FiUser, FiLock, FiCreditCard, FiMail, FiHome, FiCalendar } from 'react-icons/fi';
// import axios from "axios";

// function SignupPage() {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     motherName: '',
//     motherAadhar: '',
//     fatherAadhar: '',
//     dob: '',
//     email: '',
//     address: '',
//     password: '',
//     confirmPassword: ''
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     let errorMsg = '';

//     // Validate letters
//     if (['firstName', 'lastName', 'motherName'].includes(name)) {
//       if (/[^a-zA-Z]/.test(value)) errorMsg = 'Only letters allowed';
//     }

//     // Validate numbers
//     if (['motherAadhar', 'fatherAadhar'].includes(name)) {
//       if (/[^0-9]/.test(value)) errorMsg = 'Only digits allowed';
//     }

//     setFormData({ ...formData, [name]: value });
//     setErrors({ ...errors, [name]: errorMsg });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Required fields
//     const requiredFields = [
//       "firstName",
//       "lastName",
//       "motherName",
//       "motherAadhar",
//       "fatherAadhar",
//       "dob",
//       "password",
//       "confirmPassword",
//     ];

//     for (let field of requiredFields) {
//       if (!formData[field]) {
//         alert("Please fill all required fields");
//         return;
//       }
//     }

//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }

//     try {
//       const response = await axios.post(
//         "http://localhost:8080/api/users/signup",
//         formData
//       );

//       alert("Account created successfully!");
//       setFormData({
//         firstName: "",
//         lastName: "",
//         motherName: "",
//         motherAadhar: "",
//         fatherAadhar: "",
//         dob: "",
//         email: "",
//         address: "",
//         password: "",
//         confirmPassword: "",
//       });
//     } catch (error) {
//       console.error(error);
//       alert("Error saving data. Please try again.");
//     }
//   };

//   return (
//     <div className="signup-container">
//       <div className="signup-card">
//         <h2 className="signup-title">Signup for VaxCare</h2>
//         <form onSubmit={handleSubmit} className="signup-form">

//           <div className="form-row">
//             <div className="form-group">
//               <label><FiUser className="icon" /> Baby First Name *</label>
//               <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} />
//               {errors.firstName && <p className="error">{errors.firstName}</p>}
//             </div>
//             <div className="form-group">
//               <label><FiUser className="icon" /> Baby Last Name *</label>
//               <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} />
//               {errors.lastName && <p className="error">{errors.lastName}</p>}
//             </div>
//           </div>

//           <div className="form-row">
//             <div className="form-group">
//               <label><FiUser className="icon" /> Mother Name *</label>
//               <input type="text" name="motherName" value={formData.motherName} onChange={handleChange} />
//               {errors.motherName && <p className="error">{errors.motherName}</p>}
//             </div>
//             <div className="form-group">
//               <label><FiCreditCard className="icon" /> Mother Aadhar *</label>
//               <input type="text" name="motherAadhar" value={formData.motherAadhar} onChange={handleChange} maxLength={14} />
//               {errors.motherAadhar && <p className="error">{errors.motherAadhar}</p>}
//             </div>
//           </div>

//           <div className="form-row">
//             <div className="form-group">
//               <label><FiCreditCard className="icon" /> Father Aadhar *</label>
//               <input type="text" name="fatherAadhar" value={formData.fatherAadhar} onChange={handleChange} maxLength={14} />
//               {errors.fatherAadhar && <p className="error">{errors.fatherAadhar}</p>}
//             </div>
//             <div className="form-group">
//               <label><FiCalendar className="icon" /> Date of Birth *</label>
//               <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
//             </div>
//           </div>

//           <div className="form-row">
//             <div className="form-group full-width">
//               <label><FiMail className="icon" /> Email (Optional)</label>
//               <input type="email" name="email" value={formData.email} onChange={handleChange} />
//             </div>
//           </div>

//           <div className="form-row">
//             <div className="form-group full-width">
//               <label><FiHome className="icon" /> Address (Optional)</label>
//               <input type="text" name="address" value={formData.address} onChange={handleChange} />
//             </div>
//           </div>

//           <div className="form-row">
//             <div className="form-group">
//               <label><FiLock className="icon" /> Password *</label>
//               <input type="password" name="password" value={formData.password} onChange={handleChange} />
//             </div>
//             <div className="form-group">
//               <label><FiLock className="icon" /> Confirm Password *</label>
//               <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
//             </div>
//           </div>

//           <button type="submit" className="submit-btn">Signup</button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default SignupPage;








// import React, { useState, useEffect } from "react";
// import "./Patient.css";
// import {
//   FiUser,
//   FiLock,
//   FiCreditCard,
//   FiMail,
//   FiHome,
//   FiCalendar,
// } from "react-icons/fi";
// import axios from "axios";

// function SignupPage() {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     motherName: "",
//     motherAadhar: "",
//     fatherAadhar: "",
//     dob: "",
//     email: "",
//     address: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [patients, setPatients] = useState([]);
//   const [showForm, setShowForm] = useState(false);

//   // Fetch all patients on page load
//   useEffect(() => {
//     fetchPatients();
//   }, []);

//   const fetchPatients = async () => {
//     try {
//       const response = await axios.get("http://localhost:8080/api/users/all");
//       setPatients(response.data);
//     } catch (error) {
//       console.error("Error fetching patients:", error);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     let errorMsg = "";

//     if (["firstName", "lastName", "motherName"].includes(name)) {
//       if (/[^a-zA-Z]/.test(value)) errorMsg = "Only letters allowed";
//     }
//     if (["motherAadhar", "fatherAadhar"].includes(name)) {
//       if (/[^0-9]/.test(value)) errorMsg = "Only digits allowed";
//     }

//     setFormData({ ...formData, [name]: value });
//     setErrors({ ...errors, [name]: errorMsg });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const requiredFields = [
//       "firstName",
//       "lastName",
//       "motherName",
//       "motherAadhar",
//       "fatherAadhar",
//       "dob",
//       "password",
//       "confirmPassword",
//     ];

//     for (let field of requiredFields) {
//       if (!formData[field]) {
//         alert("Please fill all required fields");
//         return;
//       }
//     }

//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }

//     try {
//       await axios.post("http://localhost:8080/api/users/signup", formData);
//       alert("Account created successfully!");
//       setFormData({
//         firstName: "",
//         lastName: "",
//         motherName: "",
//         motherAadhar: "",
//         fatherAadhar: "",
//         dob: "",
//         email: "",
//         address: "",
//         password: "",
//         confirmPassword: "",
//       });
//       setShowForm(false); // hide form after submit
//       fetchPatients(); // refresh list
//     } catch (error) {
//       console.error(error);
//       alert("Error saving data. Please try again.");
//     }
//   };

//   return (
//     <div className="signup-container">
//       <h2 className="signup-title">Patients</h2>

//       {/* Patients list is now always first */}
     


//       {/* The button and the form are now grouped together, after the list */}
//       <button className="submit-btn" onClick={() => setShowForm(!showForm)}>
//         {showForm ? "Close Form" : "Add Baby"}
//       </button>

//       {/* The form will appear here, below the button, when showForm is true */}
//       {showForm && (
//         <div className="signup-card">
//           <h2 className="signup-title">Add Baby</h2>
//           <form onSubmit={handleSubmit} className="signup-form">
//             <div className="form-row">
//               <div className="form-group">
//                 <label>
//                   <FiUser className="icon" /> Baby First Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                 />
//                 {errors.firstName && (
//                   <p className="error">{errors.firstName}</p>
//                 )}
//               </div>
//               <div className="form-group">
//                 <label>
//                   <FiUser className="icon" /> Baby Last Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                 />
//                 {errors.lastName && (
//                   <p className="error">{errors.lastName}</p>
//                 )}
//               </div>
//             </div>

//             <div className="form-row">
//               <div className="form-group">
//                 <label>
//                   <FiUser className="icon" /> Mother Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="motherName"
//                   value={formData.motherName}
//                   onChange={handleChange}
//                 />
//                 {errors.motherName && (
//                   <p className="error">{errors.motherName}</p>
//                 )}
//               </div>
//               <div className="form-group">
//                 <label>
//                   <FiCreditCard className="icon" /> Mother Aadhar *
//                 </label>
//                 <input
//                   type="text"
//                   name="motherAadhar"
//                   value={formData.motherAadhar}
//                   onChange={handleChange}
//                   maxLength={14}
//                 />
//                 {errors.motherAadhar && (
//                   <p className="error">{errors.motherAadhar}</p>
//                 )}
//               </div>
//             </div>

//             <div className="form-row">
//               <div className="form-group">
//                 <label>
//                   <FiCreditCard className="icon" /> Father Aadhar *
//                 </label>
//                 <input
//                   type="text"
//                   name="fatherAadhar"
//                   value={formData.fatherAadhar}
//                   onChange={handleChange}
//                   maxLength={14}
//                 />
//                 {errors.fatherAadhar && (
//                   <p className="error">{errors.fatherAadhar}</p>
//                 )}
//               </div>
//               <div className="form-group">
//                 <label>
//                   <FiCalendar className="icon" /> Date of Birth *
//                 </label>
//                 <input
//                   type="date"
//                   name="dob"
//                   value={formData.dob}
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             <div className="form-row">
//               <div className="form-group full-width">
//                 <label>
//                   <FiMail className="icon" /> Email (Optional)
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             <div className="form-row">
//               <div className="form-group full-width">
//                 <label>
//                   <FiHome className="icon" /> Address (Optional)
//                 </label>
//                 <input
//                   type="text"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             <div className="form-row">
//               <div className="form-group">
//                 <label>
//                   <FiLock className="icon" /> Password *
//                 </label>
//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                 />
//               </div>
//               <div className="form-group">
//                 <label>
//                   <FiLock className="icon" /> Confirm Password *
//                 </label>
//                 <input
//                   type="password"
//                   name="confirmPassword"
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             <button type="submit" className="submit-btn">
//               Save Baby
//             </button>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// }

// export default SignupPage;






import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiLock,
  FiCreditCard,
  FiMail,
  FiHome,
  FiCalendar,
} from "react-icons/fi";
import axios from "axios";
import "./Patient.css";

function SignupPage() {
  const { id } = useParams(); // patient id (if editing)
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    motherName: "",
    motherAadhar: "",
    fatherAadhar: "",
    dob: "",
    email: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  //  Fetch patient data if editing
  useEffect(() => {
    if (id) {
      setLoading(true);
      axios
        .get(`http://localhost:8080/api/users/${id}`)
        .then((res) => {
          setFormData({
            ...res.data,
            confirmPassword: res.data.password, // auto-fill confirm password
          });
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching patient:", err);
          setLoading(false);
        });
    }
  }, [id]);

  //  Input change handler with validation
  const handleChange = (e) => {
    const { name, value } = e.target;
    let errorMsg = "";

    if (["firstName", "lastName", "motherName"].includes(name)) {
      if (/[^a-zA-Z]/.test(value)) errorMsg = "Only letters allowed";
    }
    if (["motherAadhar", "fatherAadhar"].includes(name)) {
      if (/[^0-9]/.test(value)) errorMsg = "Only digits allowed";
    }

    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: errorMsg });
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredFields = [
      "firstName",
      "lastName",
      "motherName",
      "motherAadhar",
      "fatherAadhar",
      "dob",
      "password",
      "confirmPassword",
    ];

    for (let field of requiredFields) {
      if (!formData[field]) {
        alert("Please fill all required fields");
        return;
      }
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      if (id) {
        // Update existing patient
        await axios.put(
          `http://localhost:8080/api/users/${id}`,
          formData
        );
        alert("Patient updated successfully!");
      } else {
        // Create new patient
        await axios.post(
          "http://localhost:8080/api/users/signup",
          formData
        );
        alert("Account created successfully!");
      }

      navigate("/patients"); // go back to patients list
    } catch (error) {
      console.error(error);
      alert("Error saving data. Please try again.");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="signup-container">
      <h2 className="signup-title">
        {id ? "Edit Patient" : "Add Baby"}
      </h2>

      <div className="signup-card">
        <form onSubmit={handleSubmit} className="signup-form">
          <div className="form-row">
            <div className="form-group">
              <label>
                <FiUser className="icon" /> Baby First Name *
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
              {errors.firstName && (
                <p className="error">{errors.firstName}</p>
              )}
            </div>
            <div className="form-group">
              <label>
                <FiUser className="icon" /> Baby Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
              {errors.lastName && (
                <p className="error">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>
                <FiUser className="icon" /> Mother Name *
              </label>
              <input
                type="text"
                name="motherName"
                value={formData.motherName}
                onChange={handleChange}
              />
              {errors.motherName && (
                <p className="error">{errors.motherName}</p>
              )}
            </div>
            <div className="form-group">
              <label>
                <FiCreditCard className="icon" /> Mother Aadhar *
              </label>
              <input
                type="text"
                name="motherAadhar"
                value={formData.motherAadhar}
                onChange={handleChange}
                maxLength={14}
              />
              {errors.motherAadhar && (
                <p className="error">{errors.motherAadhar}</p>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>
                <FiCreditCard className="icon" /> Father Aadhar *
              </label>
              <input
                type="text"
                name="fatherAadhar"
                value={formData.fatherAadhar}
                onChange={handleChange}
                maxLength={14}
              />
              {errors.fatherAadhar && (
                <p className="error">{errors.fatherAadhar}</p>
              )}
            </div>
            <div className="form-group">
              <label>
                <FiCalendar className="icon" /> Date of Birth *
              </label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label>
                <FiMail className="icon" /> Email (Optional)
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label>
                <FiHome className="icon" /> Address (Optional)
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>
                <FiLock className="icon" /> Password *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>
                <FiLock className="icon" /> Confirm Password *
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="submit-btn">
            {id ? "Update Patient" : "Save Baby"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignupPage;
