// import React, { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import axios from "axios";
// import "./UserProfile.css";

// function UserProfile() {
//   const location = useLocation();
//   const { userId } = location.state; // Father Aadhar
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const response = await axios.get(
//           `http://localhost:8080/api/users/${userId}`
//         );
//         setUser(response.data);
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     fetchUser();
//   }, [userId]);

//   if (!user) return <p>Loading user details...</p>;

//   return (
//     <div className="userprofile-container">
//       <h2>Hello, {user.firstName} {user.lastName}!</h2>
//       <p>Mother Name: {user.motherName}</p>
//       <p>Mother Aadhar: {user.motherAadhar}</p>
//       <p>Father Aadhar: {user.fatherAadhar}</p>
//       <p>Date of Birth: {user.dob}</p>
//       <p>Email: {user.email}</p>
//       <p>Address: {user.address}</p>
//     </div>
//   );
// }

// export default UserProfile;


// import React, { useState } from 'react';
// import './UserProfile.css';

// const UserProfile = () => {
//   const [activeUser, setActiveUser] = useState('user1');
//   const [isEditing, setIsEditing] = useState(false);
//   const [userData, setUserData] = useState({
//     user1: {
//       name: 'John Doe',
//       email: 'john.doe@example.com',
//       phone: '+1 (555) 123-4567',
//       address: '123 Main St, New York, NY',
//       dateOfBirth: '1990-05-15',
//       profileImage: '👨‍💼'
//     },
//     user2: {
//       name: 'Sarah Wilson',
//       email: 'sarah.wilson@example.com',
//       phone: '+1 (555) 987-6543',
//       address: '456 Oak Ave, Los Angeles, CA',
//       dateOfBirth: '1988-12-20',
//       profileImage: '👩‍⚕️'
//     }
//   });

//   const [vaccinationData, setVaccinationData] = useState({
//     user1: {
//       completed: [
//         {
//           id: 1,
//           name: 'COVID-19 Vaccine',
//           dose: 'Booster Shot',
//           date: '2024-01-15',
//           location: 'City Medical Center',
//           status: 'completed'
//         },
//         {
//           id: 2,
//           name: 'Flu Vaccine',
//           dose: 'Annual Dose',
//           date: '2023-11-20',
//           location: 'Local Pharmacy',
//           status: 'completed'
//         }
//       ],
//       upcoming: [
//         {
//           id: 3,
//           name: 'Tetanus Booster',
//           dose: 'TDAP',
//           date: '2024-06-15',
//           location: 'Community Health Clinic',
//           status: 'scheduled'
//         },
//         {
//           id: 4,
//           name: 'Travel Vaccines',
//           dose: 'Multiple',
//           date: '2024-08-01',
//           location: 'Travel Clinic',
//           status: 'pending'
//         }
//       ]
//     },
//     user2: {
//       completed: [
//         {
//           id: 1,
//           name: 'COVID-19 Vaccine',
//           dose: 'Primary Series',
//           date: '2023-12-10',
//           location: 'Health Plus Center',
//           status: 'completed'
//         }
//       ],
//       upcoming: [
//         {
//           id: 2,
//           name: 'HPV Vaccine',
//           dose: 'Second Dose',
//           date: '2024-04-20',
//           location: 'Women\'s Health Clinic',
//           status: 'scheduled'
//         }
//       ]
//     }
//   });

//   const handleInputChange = (field, value) => {
//     setUserData(prev => ({
//       ...prev,
//       [activeUser]: {
//         ...prev[activeUser],
//         [field]: value
//       }
//     }));
//   };

//   const handleSave = () => {
//     setIsEditing(false);
//     // Here you would typically save to backend
//   };

//   const currentUser = userData[activeUser];
//   const currentVaccinations = vaccinationData[activeUser];

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <h1>Vaccination Tracker</h1>
//         <div className="user-switcher">
//           <button 
//             className={`user-btn ${activeUser === 'user1' ? 'active' : ''}`}
//             onClick={() => setActiveUser('user1')}
//           >
//             <span className="user-icon">👨‍💼</span>
//             John
//           </button>
//           <button 
//             className={`user-btn ${activeUser === 'user2' ? 'active' : ''}`}
//             onClick={() => setActiveUser('user2')}
//           >
//             <span className="user-icon">👩‍⚕️</span>
//             Sarah
//           </button>
//           <button className="add-user-btn">
//             <span className="icon">+</span>
//             Add Google Account
//           </button>
//         </div>
//       </div>

//       <div className="profile-content">
//         {/* Left Side - User Info */}
//         <div className="user-info-section">
//           <div className="profile-card">
//             <div className="profile-header-card">
//               <div className="avatar-large">
//                 {currentUser.profileImage}
//               </div>
//               <div className="profile-actions">
//                 <button 
//                   className="edit-btn"
//                   onClick={() => setIsEditing(!isEditing)}
//                 >
//                   {isEditing ? 'Cancel' : 'Edit Profile'}
//                 </button>
//                 {isEditing && (
//                   <button className="save-btn" onClick={handleSave}>
//                     Save Changes
//                   </button>
//                 )}
//               </div>
//             </div>

//             <div className="info-grid">
//               <div className="info-item">
//                 <label>Full Name</label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     value={currentUser.name}
//                     onChange={(e) => handleInputChange('name', e.target.value)}
//                     className="edit-input"
//                   />
//                 ) : (
//                   <p>{currentUser.name}</p>
//                 )}
//               </div>

//               <div className="info-item">
//                 <label>Email Address</label>
//                 {isEditing ? (
//                   <input
//                     type="email"
//                     value={currentUser.email}
//                     onChange={(e) => handleInputChange('email', e.target.value)}
//                     className="edit-input"
//                   />
//                 ) : (
//                   <p>{currentUser.email}</p>
//                 )}
//               </div>

//               <div className="info-item">
//                 <label>Phone Number</label>
//                 {isEditing ? (
//                   <input
//                     type="tel"
//                     value={currentUser.phone}
//                     onChange={(e) => handleInputChange('phone', e.target.value)}
//                     className="edit-input"
//                   />
//                 ) : (
//                   <p>{currentUser.phone}</p>
//                 )}
//               </div>

//               <div className="info-item">
//                 <label>Address</label>
//                 {isEditing ? (
//                   <textarea
//                     value={currentUser.address}
//                     onChange={(e) => handleInputChange('address', e.target.value)}
//                     className="edit-input"
//                     rows="2"
//                   />
//                 ) : (
//                   <p>{currentUser.address}</p>
//                 )}
//               </div>

//               <div className="info-item">
//                 <label>Date of Birth</label>
//                 {isEditing ? (
//                   <input
//                     type="date"
//                     value={currentUser.dateOfBirth}
//                     onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
//                     className="edit-input"
//                   />
//                 ) : (
//                   <p>{new Date(currentUser.dateOfBirth).toLocaleDateString()}</p>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Vaccination Tracking */}
//         <div className="vaccination-section">
//           {/* Completed Vaccinations */}
//           <div className="vaccination-card completed">
//             <div className="card-header">
//               <h2>✅ Completed Vaccinations</h2>
//               <span className="count-badge">
//                 {currentVaccinations.completed.length}
//               </span>
//             </div>
            
//             <div className="vaccination-list">
//               {currentVaccinations.completed.map(vaccine => (
//                 <div key={vaccine.id} className="vaccine-item completed">
//                   <div className="vaccine-icon">💉</div>
//                   <div className="vaccine-details">
//                     <h3>{vaccine.name}</h3>
//                     <p className="vaccine-dose">{vaccine.dose}</p>
//                     <p className="vaccine-date">
//                       Completed: {new Date(vaccine.date).toLocaleDateString()}
//                     </p>
//                     <p className="vaccine-location">{vaccine.location}</p>
//                   </div>
//                   <div className="status-badge completed">
//                     Completed
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Upcoming Vaccinations */}
//           <div className="vaccination-card upcoming">
//             <div className="card-header">
//               <h2>📅 Upcoming Vaccinations</h2>
//               <span className="count-badge">
//                 {currentVaccinations.upcoming.length}
//               </span>
//             </div>
            
//             <div className="vaccination-list">
//               {currentVaccinations.upcoming.map(vaccine => (
//                 <div key={vaccine.id} className="vaccine-item upcoming">
//                   <div className="vaccine-icon">🩺</div>
//                   <div className="vaccine-details">
//                     <h3>{vaccine.name}</h3>
//                     <p className="vaccine-dose">{vaccine.dose}</p>
//                     <p className="vaccine-date">
//                       Scheduled: {new Date(vaccine.date).toLocaleDateString()}
//                     </p>
//                     <p className="vaccine-location">{vaccine.location}</p>
//                   </div>
//                   <div className="status-badge upcoming">
//                     {vaccine.status === 'scheduled' ? 'Scheduled' : 'Pending'}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserProfile;







// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./UserProfile.css";

// const UserProfile = () => {
//   const [children, setChildren] = useState([]);
//   const [activeChild, setActiveChild] = useState(null);
//   const [vaccinations, setVaccinations] = useState({ completed: [], upcoming: [] });
//   const [isEditing, setIsEditing] = useState(false);

//   const fatherAadhar = localStorage.getItem("userId"); // set during login

//   // Fetch children of logged-in user
//   useEffect(() => {
//     if (fatherAadhar) {
//       axios
//         .get(`http://localhost:8080/api/users/${fatherAadhar}/children`)
//         .then((res) => {
//           setChildren(res.data);
//           if (res.data.length > 0) {
//             setActiveChild(res.data[0]); // select first child by default
//             fetchVaccinations(res.data[0].id);
//           }
//         })
//         .catch((err) => console.error("Error fetching children:", err));
//     }
//   }, [fatherAadhar]);

//   // Fetch vaccination records of a child
// const fetchVaccinations = (userId) => {
//   axios
//     .get(`http://localhost:8080/api/vaccinations/user/${userId}`)
//     .then((res) => setVaccinations(res.data))
//     .catch((err) => console.error("Error fetching vaccinations:", err));
// };

//   const handleInputChange = (field, value) => {
//     setActiveChild((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleSave = () => {
//     setIsEditing(false);
//     // Save updated child profile to backend
//     axios
//       .put(`http://localhost:8080/api/users/children/${activeChild.id}`, activeChild)
//       .then(() => alert("Profile updated successfully!"))
//       .catch((err) => console.error("Error updating profile:", err));
//   };

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <h1>Vaccination Tracker</h1>
//         <div className="user-switcher">
//           {children.map((child) => (
//             <button
//               key={child.id}
//               className={`user-btn ${activeChild?.id === child.id ? "active" : ""}`}
//               onClick={() => {
//                 setActiveChild(child);
//                 fetchVaccinations(child.id);
//               }}
//             >
//               <span className="user-icon">{child.profileImage || "👶"}</span>
//               {child.name}
//             </button>
//           ))}
//           <button className="add-user-btn">
//             <span className="icon">+</span>
//             Add Google Account
//           </button>
//         </div>
//       </div>

//       {activeChild && (
//         <div className="profile-content">
//           {/* Left Side - Child Info */}
//           <div className="user-info-section">
//             <div className="profile-card">
//               <div className="profile-header-card">
//                 <div className="avatar-large">{activeChild.profileImage || "👶"}</div>
//                 <div className="profile-actions">
//                   <button
//                     className="edit-btn"
//                     onClick={() => setIsEditing(!isEditing)}
//                   >
//                     {isEditing ? "Cancel" : "Edit Profile"}
//                   </button>
//                   {isEditing && (
//                     <button className="save-btn" onClick={handleSave}>
//                       Save Changes
//                     </button>
//                   )}
//                 </div>
//               </div>

//               <div className="info-grid">
//                 <div className="info-item">
//                   <label>Full Name</label>
//                   {isEditing ? (
//                     <input
//                       type="text"
//                       value={activeChild.name}
//                       onChange={(e) => handleInputChange("name", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.name}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Email Address</label>
//                   {isEditing ? (
//                     <input
//                       type="email"
//                       value={activeChild.email}
//                       onChange={(e) => handleInputChange("email", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.email}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Phone Number</label>
//                   {isEditing ? (
//                     <input
//                       type="tel"
//                       value={activeChild.phone}
//                       onChange={(e) => handleInputChange("phone", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.phone}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Address</label>
//                   {isEditing ? (
//                     <textarea
//                       value={activeChild.address}
//                       onChange={(e) =>
//                         handleInputChange("address", e.target.value)
//                       }
//                       className="edit-input"
//                       rows="2"
//                     />
//                   ) : (
//                     <p>{activeChild.address}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Date of Birth</label>
//                   {isEditing ? (
//                     <input
//                       type="date"
//                       value={activeChild.dateOfBirth}
//                       onChange={(e) =>
//                         handleInputChange("dateOfBirth", e.target.value)
//                       }
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>
//                       {new Date(activeChild.dateOfBirth).toLocaleDateString()}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Vaccination Tracking */}
//           <div className="vaccination-section">
//             {/* Completed */}
//             <div className="vaccination-card completed">
//               <div className="card-header">
//                 <h2>✅ Completed Vaccinations</h2>
//                 <span className="count-badge">
//                   {vaccinations.completed.length}
//                 </span>
//               </div>

//               <div className="vaccination-list">
//                 {vaccinations.completed.map((vaccine) => (
//                   <div key={vaccine.id} className="vaccine-item completed">
//                     <div className="vaccine-icon">💉</div>
//                     <div className="vaccine-details">
//                       <h3>{vaccine.name}</h3>
//                       <p className="vaccine-dose">{vaccine.dose}</p>
//                       <p className="vaccine-date">
//                         Completed:{" "}
//                         {new Date(vaccine.date).toLocaleDateString()}
//                       </p>
//                       <p className="vaccine-location">{vaccine.location}</p>
//                     </div>
//                     <div className="status-badge completed">Completed</div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Upcoming */}
//             <div className="vaccination-card upcoming">
//               <div className="card-header">
//                 <h2>📅 Upcoming Vaccinations</h2>
//                 <span className="count-badge">
//                   {vaccinations.upcoming.length}
//                 </span>
//               </div>

//               <div className="vaccination-list">
//                 {vaccinations.upcoming.map((vaccine) => (
//                   <div key={vaccine.id} className="vaccine-item upcoming">
//                     <div className="vaccine-icon">🩺</div>
//                     <div className="vaccine-details">
//                       <h3>{vaccine.name}</h3>
//                       <p className="vaccine-dose">{vaccine.dose}</p>
//                       <p className="vaccine-date">
//                         Scheduled: {new Date(vaccine.date).toLocaleDateString()}
//                       </p>
//                       <p className="vaccine-location">{vaccine.location}</p>
//                     </div>
//                     <div className="status-badge upcoming">
//                       {vaccine.status === "scheduled"
//                         ? "Scheduled"
//                         : "Pending"}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserProfile;














// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./UserProfile.css";

// const UserProfile = () => {
//   const [children, setChildren] = useState([]);
//   const [activeChild, setActiveChild] = useState(null);
//   const [vaccinations, setVaccinations] = useState({ completed: [], upcoming: [] });
//   const [isEditing, setIsEditing] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fatherAadhar = localStorage.getItem("userId");

//   // Fetch children of logged-in user
//   useEffect(() => {
//     if (fatherAadhar) {
//       setLoading(true);
//       axios
//         .get(`http://localhost:8080/api/users/${fatherAadhar}/children`)
//         .then((res) => {
//           setChildren(res.data);
//           if (res.data.length > 0) {
//             setActiveChild(res.data[0]);
//             fetchVaccinations(res.data[0].id);
//           }
//         })
//         .catch((err) => {
//           console.error("Error fetching children:", err);
//           setError("Failed to load children data");
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [fatherAadhar]);

//   // Fetch vaccination records of a child
// const fetchVaccinations = async (childId) => {
//   if (!childId) return;

//   setLoading(true);
//   setError(null);

//   try {
//     const res = await axios.get(`http://localhost:8080/api/vaccinations/user/${childId}`);
//     const completed = res.data.filter(v => v.completed);
//     const upcoming = res.data.filter(v => !v.completed);

//     setVaccinations({ completed, upcoming });
//   } catch (err) {
//     console.error("Error fetching vaccinations:", err);
//     setError("Failed to load vaccination data");
//   } finally {
//     setLoading(false);
//   }
// };


//   const handleInputChange = (field, value) => {
//     setActiveChild((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleSave = () => {
//     if (!activeChild?.id) return;

//     setIsEditing(false);
//     setLoading(true);
    
//     axios
//       .put(`http://localhost:8080/api/users/children/${activeChild.id}`, activeChild)
//       .then(() => {
//         alert("Profile updated successfully!");
//         setError(null);
//       })
//       .catch((err) => {
//         console.error("Error updating profile:", err);
//         setError("Failed to update profile");
//       })
//       .finally(() => setLoading(false));
//   };


// const handleChildSelect = (child) => {
//   setActiveChild(child);
//   fetchVaccinations(child.id);
// };



//   if (loading && children.length === 0) {
//     return <div className="loading">Loading...</div>;
//   }

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <h1>Vaccination Tracker</h1>
        
//         {error && (
//           <div className="error-message">
//             {error}
//             <button onClick={() => setError(null)}>×</button>
//           </div>
//         )}

//  <div className="user-switcher">
//   {children.map((child) => (
//     <button
//       key={child.id}
//       className={`user-btn ${activeChild?.id === child.id ? "active" : ""}`}
//       onClick={() => handleChildSelect(child)}
//     >
//       <span className="user-icon">{child.profileImage || "👶"}</span>
//       {child.name}
//     </button>
//   ))}
// </div>



//       </div>

//       {activeChild && (
//         <div className="profile-content">
//           {/* Left Side - Child Info */}
//           <div className="user-info-section">
//             <div className="profile-card">
//               <div className="profile-header-card">
//                 <div className="avatar-large">{activeChild.profileImage || "👶"}</div>
//                 <div className="profile-actions">
//                   <button
//                     className="edit-btn"
//                     onClick={() => setIsEditing(!isEditing)}
//                     disabled={loading}
//                   >
//                     {isEditing ? "Cancel" : "Edit Profile"}
//                   </button>
//                   {isEditing && (
//                     <button 
//                       className="save-btn" 
//                       onClick={handleSave}
//                       disabled={loading}
//                     >
//                       {loading ? "Saving..." : "Save Changes"}
//                     </button>
//                   )}
//                 </div>
//               </div>

//               <div className="info-grid">
//                 <div className="info-item">
//                   <label>Full Name</label>
//                   {isEditing ? (
//                     <input
//                       type="text"
//                       value={activeChild.name || ""}
//                       onChange={(e) => handleInputChange("name", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.name}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Email Address</label>
//                   {isEditing ? (
//                     <input
//                       type="email"
//                       value={activeChild.email || ""}
//                       onChange={(e) => handleInputChange("email", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.email}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Phone Number</label>
//                   {isEditing ? (
//                     <input
//                       type="tel"
//                       value={activeChild.phone || ""}
//                       onChange={(e) => handleInputChange("phone", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.phone}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Address</label>
//                   {isEditing ? (
//                     <textarea
//                       value={activeChild.address || ""}
//                       onChange={(e) => handleInputChange("address", e.target.value)}
//                       className="edit-input"
//                       rows="2"
//                     />
//                   ) : (
//                     <p>{activeChild.address}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Date of Birth</label>
//                   {isEditing ? (
//                     <input
//                       type="date"
//                       value={activeChild.dateOfBirth || ""}
//                       onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>
//                       {activeChild.dateOfBirth 
//                         ? new Date(activeChild.dateOfBirth).toLocaleDateString()
//                         : "Not set"
//                       }
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Vaccination Tracking */}
//           <div className="vaccination-section">
//             {loading ? (
//               <div className="loading">Loading vaccinations...</div>
//             ) : (
//               <>
//                 {/* Completed */}
//                 <div className="vaccination-card completed">
//                   <div className="card-header">
//                     <h2>✅ Completed Vaccinations</h2>
//                     <span className="count-badge">
//                       {vaccinations.completed?.length || 0}
//                     </span>
//                   </div>

//                   <div className="vaccination-list">
//                     {vaccinations.completed?.length > 0 ? (
//                       vaccinations.completed.map((vaccine) => (
//                         <div key={vaccine.id} className="vaccine-item completed">
//                           <div className="vaccine-icon">💉</div>
//                           <div className="vaccine-details">
//                             <h3>{vaccine.name}</h3>
//                             <p className="vaccine-dose">{vaccine.dose}</p>
//                             <p className="vaccine-date">
//                               Completed:{" "}
//                               {new Date(vaccine.date).toLocaleDateString()}
//                             </p>
//                             <p className="vaccine-location">{vaccine.location}</p>
//                           </div>
//                           <div className="status-badge completed">Completed</div>
//                         </div>
//                       ))
//                     ) : (
//                       <p className="no-data">No completed vaccinations</p>
//                     )}
//                   </div>
//                 </div>

//                 {/* Upcoming */}
//                 <div className="vaccination-card upcoming">
//                   <div className="card-header">
//                     <h2>📅 Upcoming Vaccinations</h2>
//                     <span className="count-badge">
//                       {vaccinations.upcoming?.length || 0}
//                     </span>
//                   </div>

//                   <div className="vaccination-list">
//                     {vaccinations.upcoming?.length > 0 ? (
//                       vaccinations.upcoming.map((vaccine) => (
//                         <div key={vaccine.id} className="vaccine-item upcoming">
//                           <div className="vaccine-icon">🩺</div>
//                           <div className="vaccine-details">
//                             <h3>{vaccine.name}</h3>
//                             <p className="vaccine-dose">{vaccine.dose}</p>
//                             <p className="vaccine-date">
//                               Scheduled: {new Date(vaccine.date).toLocaleDateString()}
//                             </p>
//                             <p className="vaccine-location">{vaccine.location}</p>
//                           </div>
//                           <div className="status-badge upcoming">
//                             {vaccine.status === "scheduled"
//                               ? "Scheduled"
//                               : "Pending"}
//                           </div>
//                         </div>
//                       ))
//                     ) : (
//                       <p className="no-data">No upcoming vaccinations</p>
//                     )}
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserProfile;














// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./UserProfile.css";

// const UserProfile = () => {
//   const [children, setChildren] = useState([]);
//   const [activeChild, setActiveChild] = useState(null);
//   const [vaccinations, setVaccinations] = useState({ 
//     completed: [], 
//     upcoming: [],
//     pending: [] 
//   });
//   const [isEditing, setIsEditing] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fatherAadhar = localStorage.getItem("userId");

//   // WHO Vaccination Schedule based on birth date
//   const whoVaccinationSchedule = [
//     { name: "BCG (Tuberculosis)", daysAfterBirth: 0, code: "BCG" },
//     { name: "Hepatitis B - Birth dose", daysAfterBirth: 0, code: "HEPB-0" },
//     { name: "OPV-0 (Polio)", daysAfterBirth: 0, code: "OPV-0" },
//     { name: "DTwP-1", daysAfterBirth: 42, code: "DTWP-1" },
//     { name: "Hib-1", daysAfterBirth: 42, code: "HIB-1" },
//     { name: "Hepatitis B-1", daysAfterBirth: 42, code: "HEPB-1" },
//     { name: "IPV-1", daysAfterBirth: 42, code: "IPV-1" },
//     { name: "PCV-1", daysAfterBirth: 42, code: "PCV-1" },
//     { name: "RV-1 (Rotavirus)", daysAfterBirth: 42, code: "RV-1" },
//     { name: "DTwP-2", daysAfterBirth: 70, code: "DTWP-2" },
//     { name: "Hib-2", daysAfterBirth: 70, code: "HIB-2" },
//     { name: "Hepatitis B-2", daysAfterBirth: 70, code: "HEPB-2" },
//     { name: "IPV-2", daysAfterBirth: 70, code: "IPV-2" },
//     { name: "PCV-2", daysAfterBirth: 70, code: "PCV-2" },
//     { name: "RV-2 (Rotavirus)", daysAfterBirth: 70, code: "RV-2" },
//     { name: "DTwP-3", daysAfterBirth: 98, code: "DTWP-3" },
//     { name: "Hib-3", daysAfterBirth: 98, code: "HIB-3" },
//     { name: "Hepatitis B-3", daysAfterBirth: 98, code: "HEPB-3" },
//     { name: "IPV-3", daysAfterBirth: 98, code: "IPV-3" },
//     { name: "PCV-3", daysAfterBirth: 98, code: "PCV-3" },
//     { name: "RV-3 (Rotavirus)", daysAfterBirth: 98, code: "RV-3" },
//     { name: "Measles-1", daysAfterBirth: 270, code: "MEASLES-1" },
//     { name: "MMR-1", daysAfterBirth: 270, code: "MMR-1" },
//     { name: "Vitamin A-1", daysAfterBirth: 270, code: "VITA-1" },
//     { name: "JE-1 (Japanese Encephalitis)", daysAfterBirth: 270, code: "JE-1" },
//     { name: "Measles-2", daysAfterBirth: 540, code: "MEASLES-2" },
//     { name: "MMR-2", daysAfterBirth: 540, code: "MMR-2" },
//     { name: "Vitamin A-2", daysAfterBirth: 540, code: "VITA-2" },
//     { name: "JE-2 (Japanese Encephalitis)", daysAfterBirth: 540, code: "JE-2" },
//     { name: "DPT Booster-1", daysAfterBirth: 540, code: "DPT-B1" },
//     { name: "IPV Booster", daysAfterBirth: 540, code: "IPV-B" },
//     { name: "Typhoid Conjugate Vaccine", daysAfterBirth: 540, code: "TYPHOID" }
//   ];

//   // Fetch children of logged-in user
//   useEffect(() => {
//     if (fatherAadhar) {
//       setLoading(true);
//       axios
//         .get(`http://localhost:8080/api/users/${fatherAadhar}/children`)
//         .then((res) => {
//           setChildren(res.data);
//           if (res.data.length > 0) {
//             setActiveChild(res.data[0]);
//             fetchVaccinations(res.data[0].id);
//           }
//         })
//         .catch((err) => {
//           console.error("Error fetching children:", err);
//           setError("Failed to load children data");
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [fatherAadhar]);

//   // Calculate pending vaccinations based on birth date
//   const calculatePendingVaccinations = (childBirthDate, completedVaccinations = []) => {
//     if (!childBirthDate) return [];

//     const birthDate = new Date(childBirthDate);
//     const currentDate = new Date();
    
//     const pendingVaccines = whoVaccinationSchedule.map(vaccine => {
//       const dueDate = new Date(birthDate);
//       dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);
      
//       const isCompleted = completedVaccinations.some(
//         completed => completed.code === vaccine.code || 
//         completed.name?.includes(vaccine.name.split(' ')[0])
//       );
      
//       const isOverdue = dueDate < currentDate && !isCompleted;
//       const isToday = dueDate.toDateString() === currentDate.toDateString() && !isCompleted;
//       const isUpcoming = dueDate > currentDate && !isCompleted;

//       return {
//         ...vaccine,
//         dueDate: dueDate,
//         isOverdue,
//         isToday,
//         isUpcoming,
//         isCompleted,
//         id: vaccine.code,
//         dose: "",
//         location: "Recommended Location",
//         status: isCompleted ? "completed" : isOverdue ? "overdue" : isToday ? "today" : "upcoming"
//       };
//     });

//     return pendingVaccines.filter(vaccine => !vaccine.isCompleted);
//   };

//   // Fetch vaccination records of a child
//   const fetchVaccinations = async (childId) => {
//     if (!childId) return;

//     setLoading(true);
//     setError(null);

//     try {
//       const res = await axios.get(`http://localhost:8080/api/vaccinations/user/${childId}`);
//       const completed = res.data.filter(v => v.completed);
//       const upcoming = res.data.filter(v => !v.completed);
      
//       // Get child data to calculate pending vaccinations
//       const child = children.find(c => c.id === childId) || activeChild;
//       const pending = calculatePendingVaccinations(child?.dateOfBirth, completed);

//       setVaccinations({ 
//         completed, 
//         upcoming,
//         pending 
//       });
//     } catch (err) {
//       console.error("Error fetching vaccinations:", err);
//       setError("Failed to load vaccination data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (field, value) => {
//     setActiveChild((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleSave = () => {
//     if (!activeChild?.id) return;

//     setIsEditing(false);
//     setLoading(true);
    
//     axios
//       .put(`http://localhost:8080/api/users/children/${activeChild.id}`, activeChild)
//       .then(() => {
//         alert("Profile updated successfully!");
//         setError(null);
//         // Refresh vaccinations after profile update
//         fetchVaccinations(activeChild.id);
//       })
//       .catch((err) => {
//         console.error("Error updating profile:", err);
//         setError("Failed to update profile");
//       })
//       .finally(() => setLoading(false));
//   };

//   const handleChildSelect = (child) => {
//     setActiveChild(child);
//     fetchVaccinations(child.id);
//   };

//   // Filter pending vaccinations by status
//   const getOverdueVaccinations = () => {
//     return vaccinations.pending.filter(v => v.isOverdue);
//   };

//   const getTodayVaccinations = () => {
//     return vaccinations.pending.filter(v => v.isToday);
//   };

//   const getUpcomingVaccinations = () => {
//     return vaccinations.pending.filter(v => v.isUpcoming && !v.isToday && !v.isOverdue);
//   };

//   // Get all pending vaccinations (overdue + today + upcoming)
//   const getAllPendingVaccinations = () => {
//     return vaccinations.pending;
//   };

//   if (loading && children.length === 0) {
//     return <div className="loading">Loading...</div>;
//   }

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <h1>Vaccination Tracker</h1>
        
//         {error && (
//           <div className="error-message">
//             {error}
//             <button onClick={() => setError(null)}>×</button>
//           </div>
//         )}

//         <div className="user-switcher">
//           {children.map((child) => (
//             <button
//               key={child.id}
//               className={`user-btn ${activeChild?.id === child.id ? "active" : ""}`}
//               onClick={() => handleChildSelect(child)}
//             >
//               <span className="user-icon">{child.profileImage || "👶"}</span>
//               {child.name}
//             </button>
//           ))}
//         </div>
//       </div>

//       {activeChild && (
//         <div className="profile-content">
//           {/* Left Side - Child Info */}
//           <div className="user-info-section">
//             <div className="profile-card">
//               <div className="profile-header-card">
//                 <div className="avatar-large">{activeChild.profileImage || "👶"}</div>
//                 <div className="profile-actions">
//                   <button
//                     className="edit-btn"
//                     onClick={() => setIsEditing(!isEditing)}
//                     disabled={loading}
//                   >
//                     {isEditing ? "Cancel" : "Edit Profile"}
//                   </button>
//                   {isEditing && (
//                     <button 
//                       className="save-btn" 
//                       onClick={handleSave}
//                       disabled={loading}
//                     >
//                       {loading ? "Saving..." : "Save Changes"}
//                     </button>
//                   )}
//                 </div>
//               </div>

//               <div className="info-grid">
//                 <div className="info-item">
//                   <label>Full Name</label>
//                   {isEditing ? (
//                     <input
//                       type="text"
//                       value={activeChild.name || ""}
//                       onChange={(e) => handleInputChange("name", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.name}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Email Address</label>
//                   {isEditing ? (
//                     <input
//                       type="email"
//                       value={activeChild.email || ""}
//                       onChange={(e) => handleInputChange("email", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.email}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Phone Number</label>
//                   {isEditing ? (
//                     <input
//                       type="tel"
//                       value={activeChild.phone || ""}
//                       onChange={(e) => handleInputChange("phone", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.phone}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Address</label>
//                   {isEditing ? (
//                     <textarea
//                       value={activeChild.address || ""}
//                       onChange={(e) => handleInputChange("address", e.target.value)}
//                       className="edit-input"
//                       rows="2"
//                     />
//                   ) : (
//                     <p>{activeChild.address}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Date of Birth</label>
//                   {isEditing ? (
//                     <input
//                       type="date"
//                       value={activeChild.dateOfBirth || ""}
//                       onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>
//                       {activeChild.dateOfBirth 
//                         ? new Date(activeChild.dateOfBirth).toLocaleDateString()
//                         : "Not set"
//                       }
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Vaccination Tracking */}
//           <div className="vaccination-section">
//             {loading ? (
//               <div className="loading">Loading vaccinations...</div>
//             ) : (
//               <>
//                 {/* Pending Vaccinations - All in one section */}
//                 <div className="vaccination-card pending">
//                   <div className="card-header">
//                     <h2>⏳ Pending Vaccinations</h2>
//                     <span className="count-badge pending-badge">
//                       {getAllPendingVaccinations().length}
//                     </span>
//                   </div>

//                   <div className="vaccination-list">
//                     {getAllPendingVaccinations().length > 0 ? (
//                       getAllPendingVaccinations().map((vaccine) => (
//                         <div key={vaccine.id} className={`vaccine-item pending ${vaccine.isOverdue ? 'overdue' : ''} ${vaccine.isToday ? 'today' : ''}`}>
//                           <div className="vaccine-icon">
//                             {vaccine.isOverdue ? '🚨' : vaccine.isToday ? '⭐' : '🩺'}
//                           </div>
//                           <div className="vaccine-details">
//                             <h3>{vaccine.name}</h3>
//                             <p className="vaccine-dose">{vaccine.dose}</p>
//                             <p className="vaccine-date">
//                               Due: {vaccine.dueDate.toLocaleDateString()}
//                               {vaccine.isOverdue && <span className="overdue-indicator"> - OVERDUE</span>}
//                               {vaccine.isToday && <span className="today-indicator"> - DUE TODAY</span>}
//                             </p>
//                             <p className="vaccine-location">{vaccine.location}</p>
//                           </div>
//                           <div className={`status-badge ${vaccine.isOverdue ? 'overdue' : vaccine.isToday ? 'today' : 'upcoming'}`}>
//                             {vaccine.isOverdue ? 'Overdue' : vaccine.isToday ? 'Due Today' : 'Upcoming'}
//                           </div>
//                         </div>
//                       ))
//                     ) : (
//                       <p className="no-data">No pending vaccinations</p>
//                     )}
//                   </div>
//                 </div>

//                 {/* Completed Vaccinations */}
//                 <div className="vaccination-card completed">
//                   <div className="card-header">
//                     <h2>✅ Completed Vaccinations</h2>
//                     <span className="count-badge">
//                       {vaccinations.completed?.length || 0}
//                     </span>
//                   </div>

//                   <div className="vaccination-list">
//                     {vaccinations.completed?.length > 0 ? (
//                       vaccinations.completed.map((vaccine) => (
//                         <div key={vaccine.id} className="vaccine-item completed">
//                           <div className="vaccine-icon">💉</div>
//                           <div className="vaccine-details">
//                             <h3>{vaccine.name}</h3>
//                             <p className="vaccine-dose">{vaccine.dose}</p>
//                             <p className="vaccine-date">
//                               Completed:{" "}
//                               {new Date(vaccine.date).toLocaleDateString()}
//                             </p>
//                             <p className="vaccine-location">{vaccine.location}</p>
//                           </div>
//                           <div className="status-badge completed">Completed</div>
//                         </div>
//                       ))
//                     ) : (
//                       <p className="no-data">No completed vaccinations</p>
//                     )}
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserProfile;













// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./UserProfile.css";

// const UserProfile = () => {
//   const [children, setChildren] = useState([]);
//   const [activeChild, setActiveChild] = useState(null);
//   const [vaccinations, setVaccinations] = useState({ 
//     completed: [], 
//     upcoming: [],
//     pending: [] 
//   });
//   const [isEditing, setIsEditing] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fatherAadhar = localStorage.getItem("userId");

//   // Fetch children of logged-in user
//   useEffect(() => {
//     if (fatherAadhar) {
//       setLoading(true);
//       axios
//         .get(`http://localhost:8080/api/users/${fatherAadhar}/children`)
//         .then((res) => {
//           setChildren(res.data);
//           if (res.data.length > 0) {
//             setActiveChild(res.data[0]);
//             fetchVaccinations(res.data[0].id);
//           }
//         })
//         .catch((err) => {
//           console.error("Error fetching children:", err);
//           setError("Failed to load children data");
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [fatherAadhar]);

//   // Fetch vaccination records of a child
//   const fetchVaccinations = async (childId) => {
//     if (!childId) return;

//     setLoading(true);
//     setError(null);

//     try {
//       const res = await axios.get(`http://localhost:8080/api/vaccinations/user/${childId}`);
//       const completed = res.data.filter(v => v.completed);
//       const upcoming = res.data.filter(v => !v.completed);
//       const pending = res.data.filter(v => v.status === "pending"); // ✅ pending filter

//       setVaccinations({ 
//         completed, 
//         upcoming,
//         pending 
//       });
//     } catch (err) {
//       console.error("Error fetching vaccinations:", err);
//       setError("Failed to load vaccination data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (field, value) => {
//     setActiveChild((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleSave = () => {
//     if (!activeChild?.id) return;

//     setIsEditing(false);
//     setLoading(true);
    
//     axios
//       .put(`http://localhost:8080/api/users/children/${activeChild.id}`, activeChild)
//       .then(() => {
//         alert("Profile updated successfully!");
//         setError(null);
//         fetchVaccinations(activeChild.id); // refresh after update
//       })
//       .catch((err) => {
//         console.error("Error updating profile:", err);
//         setError("Failed to update profile");
//       })
//       .finally(() => setLoading(false));
//   };

//   const handleChildSelect = (child) => {
//     setActiveChild(child);
//     fetchVaccinations(child.id);
//   };

//   if (loading && children.length === 0) {
//     return <div className="loading">Loading...</div>;
//   }

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <h1>Vaccination Tracker</h1>
        
//         {error && (
//           <div className="error-message">
//             {error}
//             <button onClick={() => setError(null)}>×</button>
//           </div>
//         )}

//         <div className="user-switcher">
//           {children.map((child) => (
//             <button
//               key={child.id}
//               className={`user-btn ${activeChild?.id === child.id ? "active" : ""}`}
//               onClick={() => handleChildSelect(child)}
//             >
//               <span className="user-icon">{child.profileImage || "👶"}</span>
//               {child.name}
//             </button>
//           ))}
//         </div>
//       </div>

//       {activeChild && (
//         <div className="profile-content">
//           {/* Left Side - Child Info */}
//           <div className="user-info-section">
//             <div className="profile-card">
//               <div className="profile-header-card">
//                 <div className="avatar-large">{activeChild.profileImage || "👶"}</div>
//                 <div className="profile-actions">
//                   <button
//                     className="edit-btn"
//                     onClick={() => setIsEditing(!isEditing)}
//                     disabled={loading}
//                   >
//                     {isEditing ? "Cancel" : "Edit Profile"}
//                   </button>
//                   {isEditing && (
//                     <button 
//                       className="save-btn" 
//                       onClick={handleSave}
//                       disabled={loading}
//                     >
//                       {loading ? "Saving..." : "Save Changes"}
//                     </button>
//                   )}
//                 </div>
//               </div>

//               <div className="info-grid">
//                 <div className="info-item">
//                   <label>Full Name</label>
//                   {isEditing ? (
//                     <input
//                       type="text"
//                       value={activeChild.name || ""}
//                       onChange={(e) => handleInputChange("name", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.name}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Email Address</label>
//                   {isEditing ? (
//                     <input
//                       type="email"
//                       value={activeChild.email || ""}
//                       onChange={(e) => handleInputChange("email", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.email}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Phone Number</label>
//                   {isEditing ? (
//                     <input
//                       type="tel"
//                       value={activeChild.phone || ""}
//                       onChange={(e) => handleInputChange("phone", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.phone}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Address</label>
//                   {isEditing ? (
//                     <textarea
//                       value={activeChild.address || ""}
//                       onChange={(e) => handleInputChange("address", e.target.value)}
//                       className="edit-input"
//                       rows="2"
//                     />
//                   ) : (
//                     <p>{activeChild.address}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Date of Birth</label>
//                   {isEditing ? (
//                     <input
//                       type="date"
//                       value={activeChild.dateOfBirth || ""}
//                       onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>
//                       {activeChild.dateOfBirth 
//                         ? new Date(activeChild.dateOfBirth).toLocaleDateString()
//                         : "Not set"
//                       }
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Vaccination Tracking */}
//           <div className="vaccination-section">
//             {loading ? (
//               <div className="loading">Loading vaccinations...</div>
//             ) : (
//               <>
//                 {/* Pending Vaccinations */}
//                 <div className="vaccination-card pending">
//                   <div className="card-header">
//                     <h2>⏳ Pending Vaccinations</h2>
//                     <span className="count-badge">
//                       {vaccinations.pending?.length || 0}
//                     </span>
//                   </div>

//                   <div className="vaccination-list">
//                     {vaccinations.pending?.length > 0 ? (
//                       vaccinations.pending.map((vaccine) => (
//                         <div key={vaccine.id} className="vaccine-item pending">
//                           <div className="vaccine-icon">⏳</div>
//                           <div className="vaccine-details">
//                             <h3>{vaccine.name}</h3>
//                             <p className="vaccine-dose">{vaccine.dose}</p>
//                             <p className="vaccine-location">{vaccine.location}</p>
//                           </div>
//                           <div className="status-badge pending">Pending</div>
//                         </div>
//                       ))
//                     ) : (
//                       <p className="no-data">No pending vaccinations</p>
//                     )}
//                   </div>
//                 </div>

//                 {/* Completed Vaccinations */}
//                 <div className="vaccination-card completed">
//                   <div className="card-header">
//                     <h2>✅ Completed Vaccinations</h2>
//                     <span className="count-badge">
//                       {vaccinations.completed?.length || 0}
//                     </span>
//                   </div>

//                   <div className="vaccination-list">
//                     {vaccinations.completed?.length > 0 ? (
//                       vaccinations.completed.map((vaccine) => (
//                         <div key={vaccine.id} className="vaccine-item completed">
//                           <div className="vaccine-icon">💉</div>
//                           <div className="vaccine-details">
//                             <h3>{vaccine.name}</h3>
//                             <p className="vaccine-dose">{vaccine.dose}</p>
//                             <p className="vaccine-date">
//                               Completed:{" "}
//                               {new Date(vaccine.date).toLocaleDateString()}
//                             </p>
//                             <p className="vaccine-location">{vaccine.location}</p>
//                           </div>
//                           <div className="status-badge completed">Completed</div>
//                         </div>
//                       ))
//                     ) : (
//                       <p className="no-data">No completed vaccinations</p>
//                     )}
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserProfile;










// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./UserProfile.css";

// const whoVaccinationSchedule = [
//   { name: "BCG (Tuberculosis)", daysAfterBirth: 0, code: "BCG" },
//   { name: "Hepatitis B - Birth dose", daysAfterBirth: 0, code: "HEPB-0" },
//   { name: "OPV-0 (Polio)", daysAfterBirth: 0, code: "OPV-0" },
//   { name: "DTwP-1", daysAfterBirth: 42, code: "DTWP-1" },
//   { name: "Hib-1", daysAfterBirth: 42, code: "HIB-1" },
//   { name: "Hepatitis B-1", daysAfterBirth: 42, code: "HEPB-1" },
//   { name: "IPV-1", daysAfterBirth: 42, code: "IPV-1" },
//   { name: "PCV-1", daysAfterBirth: 42, code: "PCV-1" },
//   { name: "RV-1 (Rotavirus)", daysAfterBirth: 42, code: "RV-1" },
//   { name: "DTwP-2", daysAfterBirth: 70, code: "DTWP-2" },
//   { name: "Hib-2", daysAfterBirth: 70, code: "HIB-2" },
//   { name: "Hepatitis B-2", daysAfterBirth: 70, code: "HEPB-2" },
//   { name: "IPV-2", daysAfterBirth: 70, code: "IPV-2" },
//   { name: "PCV-2", daysAfterBirth: 70, code: "PCV-2" },
//   { name: "RV-2 (Rotavirus)", daysAfterBirth: 70, code: "RV-2" },
//   { name: "DTwP-3", daysAfterBirth: 98, code: "DTWP-3" },
//   { name: "Hib-3", daysAfterBirth: 98, code: "HIB-3" },
//   { name: "Hepatitis B-3", daysAfterBirth: 98, code: "HEPB-3" },
//   { name: "IPV-3", daysAfterBirth: 98, code: "IPV-3" },
//   { name: "PCV-3", daysAfterBirth: 98, code: "PCV-3" },
//   { name: "RV-3 (Rotavirus)", daysAfterBirth: 98, code: "RV-3" },
//   { name: "Measles-1", daysAfterBirth: 270, code: "MEASLES-1" },
//   { name: "MMR-1", daysAfterBirth: 270, code: "MMR-1" },
//   { name: "Vitamin A-1", daysAfterBirth: 270, code: "VITA-1" },
//   { name: "JE-1 (Japanese Encephalitis)", daysAfterBirth: 270, code: "JE-1" },
//   { name: "Measles-2", daysAfterBirth: 540, code: "MEASLES-2" },
//   { name: "MMR-2", daysAfterBirth: 540, code: "MMR-2" },
//   { name: "Vitamin A-2", daysAfterBirth: 540, code: "VITA-2" },
//   { name: "JE-2 (Japanese Encephalitis)", daysAfterBirth: 540, code: "JE-2" },
//   { name: "DPT Booster-1", daysAfterBirth: 540, code: "DPT-B1" },
//   { name: "IPV Booster", daysAfterBirth: 540, code: "IPV-B" },
//   { name: "Typhoid Conjugate Vaccine", daysAfterBirth: 540, code: "TYPHOID" }
// ];

// const UserProfile = () => {
//   const [children, setChildren] = useState([]);
//   const [activeChild, setActiveChild] = useState(null);
//   const [vaccinations, setVaccinations] = useState({ 
//     completed: [], 
//     upcoming: [], 
//     pending: [] 
//   });
//   const [isEditing, setIsEditing] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fatherAadhar = localStorage.getItem("userId");

//   useEffect(() => {
//     if (fatherAadhar) {
//       setLoading(true);
//       axios
//         .get(`http://localhost:8080/api/users/${fatherAadhar}/children`)
//         .then((res) => {
//           setChildren(res.data);
//           if (res.data.length > 0) {
//             setActiveChild(res.data[0]);
//             fetchVaccinations(res.data[0]);
//           }
//         })
//         .catch((err) => {
//           console.error("Error fetching children:", err);
//           setError("Failed to load children data");
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [fatherAadhar]);

//   const fetchVaccinations = async (child) => {
//     if (!child) return;

//     setLoading(true);
//     setError(null);

//     try {
//       const res = await axios.get(`http://localhost:8080/api/vaccinations/user/${child.id}`);
//       const completed = res.data.filter(v => v.completed);

//       // Pending calculation based on WHO schedule
//       const birthDate = new Date(child.dateOfBirth || child.dob);
//       const currentDate = new Date();

//       const pending = whoVaccinationSchedule
//         .map(vaccine => {
//           const dueDate = new Date(birthDate);
//           dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);

//           const isCompleted = completed.some(c => c.vaccineName === vaccine.code);

//           return {
//             ...vaccine,
//             id: vaccine.code,
//             dueDate,
//             isCompleted
//           };
//         })
//         .filter(v => !v.isCompleted && v.dueDate <= currentDate);

//       const upcoming = res.data.filter(v => !v.completed);

//       setVaccinations({ completed, upcoming, pending });

//     } catch (err) {
//       console.error("Error fetching vaccinations:", err);
//       setError("Failed to load vaccination data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (field, value) => {
//     setActiveChild((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleSave = () => {
//     if (!activeChild?.id) return;

//     setIsEditing(false);
//     setLoading(true);
    
//     axios
//       .put(`http://localhost:8080/api/users/children/${activeChild.id}`, activeChild)
//       .then(() => {
//         alert("Profile updated successfully!");
//         setError(null);
//         fetchVaccinations(activeChild); // refresh after update
//       })
//       .catch((err) => {
//         console.error("Error updating profile:", err);
//         setError("Failed to update profile");
//       })
//       .finally(() => setLoading(false));
//   };

//   const handleChildSelect = (child) => {
//     setActiveChild(child);
//     fetchVaccinations(child);
//   };

//   if (loading && children.length === 0) return <div className="loading">Loading...</div>;

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <h1>Vaccination Tracker</h1>
//         {error && <div className="error-message">{error} <button onClick={() => setError(null)}>×</button></div>}
//         <div className="user-switcher">
//           {children.map((child) => (
//             <button
//               key={child.id}
//               className={`user-btn ${activeChild?.id === child.id ? "active" : ""}`}
//               onClick={() => handleChildSelect(child)}
//             >
//               <span className="user-icon">{child.profileImage || "👶"}</span>
//               {child.name}
//             </button>
//           ))}
//         </div>
//       </div>

//       {activeChild && (
//         <div className="profile-content">
//           {/* Left Side - Child Info */}
//           <div className="user-info-section">
//             <div className="profile-card">
//               <div className="profile-header-card">
//                 <div className="avatar-large">{activeChild.profileImage || "👶"}</div>
//                 <div className="profile-actions">
//                   <button
//                     className="edit-btn"
//                     onClick={() => setIsEditing(!isEditing)}
//                     disabled={loading}
//                   >
//                     {isEditing ? "Cancel" : "Edit Profile"}
//                   </button>
//                   {isEditing && (
//                     <button 
//                       className="save-btn" 
//                       onClick={handleSave}
//                       disabled={loading}
//                     >
//                       {loading ? "Saving..." : "Save Changes"}
//                     </button>
//                   )}
//                 </div>
//               </div>

//               <div className="info-grid">
//                 <div className="info-item">
//                   <label>Full Name</label>
//                   {isEditing ? (
//                     <input
//                       type="text"
//                       value={activeChild.name || ""}
//                       onChange={(e) => handleInputChange("name", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.name}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Email Address</label>
//                   {isEditing ? (
//                     <input
//                       type="email"
//                       value={activeChild.email || ""}
//                       onChange={(e) => handleInputChange("email", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.email}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Phone Number</label>
//                   {isEditing ? (
//                     <input
//                       type="tel"
//                       value={activeChild.phone || ""}
//                       onChange={(e) => handleInputChange("phone", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>{activeChild.phone}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Address</label>
//                   {isEditing ? (
//                     <textarea
//                       value={activeChild.address || ""}
//                       onChange={(e) => handleInputChange("address", e.target.value)}
//                       className="edit-input"
//                       rows="2"
//                     />
//                   ) : (
//                     <p>{activeChild.address}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Date of Birth</label>
//                   {isEditing ? (
//                     <input
//                       type="date"
//                       value={activeChild.dateOfBirth || ""}
//                       onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
//                       className="edit-input"
//                     />
//                   ) : (
//                     <p>
//                       {activeChild.dateOfBirth 
//                         ? new Date(activeChild.dateOfBirth).toLocaleDateString()
//                         : "Not set"
//                       }
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Vaccination Tracking */}
//           <div className="vaccination-section">
//             {loading ? (
//               <div className="loading">Loading vaccinations...</div>
//             ) : (
//               <>
//                 {/* Pending Vaccinations */}
//                 <div className="vaccination-card pending">
//                   <div className="card-header">
//                     <h2>⏳ Pending Vaccinations</h2>
//                     <span className="count-badge">{vaccinations.pending?.length || 0}</span>
//                   </div>
//                   <div className="vaccination-list">
//                     {vaccinations.pending.length > 0 ? (
//                       vaccinations.pending.map((vaccine) => (
//                         <div key={vaccine.id} className="vaccine-item pending">
//                           <div className="vaccine-icon">⏳</div>
//                           <div className="vaccine-details">
//                             <h3>{vaccine.name}</h3>
//                             <p className="vaccine-due">Due: {vaccine.dueDate.toLocaleDateString()}</p>
//                           </div>
//                           <div className="status-badge pending">Pending</div>
//                         </div>
//                       ))
//                     ) : (
//                       <p className="no-data">No pending vaccinations</p>
//                     )}
//                   </div>
//                 </div>

//                 {/* Completed Vaccinations */}
//                 <div className="vaccination-card completed">
//                   <div className="card-header">
//                     <h2>✅ Completed Vaccinations</h2>
//                     <span className="count-badge">{vaccinations.completed?.length || 0}</span>
//                   </div>
//                   <div className="vaccination-list">
//                     {vaccinations.completed?.length > 0 ? (
//                       vaccinations.completed.map((vaccine) => (
//                         <div key={vaccine.id} className="vaccine-item completed">
//                           <div className="vaccine-icon">💉</div>
//                           <div className="vaccine-details">
//                             <h3>{vaccine.name}</h3>
//                             <p className="vaccine-dose">{vaccine.dose}</p>
//                             <p className="vaccine-date">
//                               Completed: {new Date(vaccine.date).toLocaleDateString()}
//                             </p>
//                           </div>
//                           <div className="status-badge completed">Completed</div>
//                         </div>
//                       ))
//                     ) : (
//                       <p className="no-data">No completed vaccinations</p>
//                     )}
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserProfile;












// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./UserProfile.css";

// // WHO Vaccination Schedule
// const whoVaccinationSchedule = [
//   { name: "BCG (Tuberculosis)", daysAfterBirth: 0, code: "BCG" },
//   { name: "Hepatitis B - Birth dose", daysAfterBirth: 0, code: "HEPB-0" },
//   { name: "OPV-0 (Polio)", daysAfterBirth: 0, code: "OPV-0" },
//   { name: "DTwP-1", daysAfterBirth: 42, code: "DTWP-1" },
//   { name: "Hib-1", daysAfterBirth: 42, code: "HIB-1" },
//   { name: "Hepatitis B-1", daysAfterBirth: 42, code: "HEPB-1" },
//   { name: "IPV-1", daysAfterBirth: 42, code: "IPV-1" },
//   { name: "PCV-1", daysAfterBirth: 42, code: "PCV-1" },
//   { name: "RV-1 (Rotavirus)", daysAfterBirth: 42, code: "RV-1" },
//   { name: "DTwP-2", daysAfterBirth: 70, code: "DTWP-2" },
//   { name: "Hib-2", daysAfterBirth: 70, code: "HIB-2" },
//   { name: "Hepatitis B-2", daysAfterBirth: 70, code: "HEPB-2" },
//   { name: "IPV-2", daysAfterBirth: 70, code: "IPV-2" },
//   { name: "PCV-2", daysAfterBirth: 70, code: "PCV-2" },
//   { name: "RV-2 (Rotavirus)", daysAfterBirth: 70, code: "RV-2" },
//   { name: "DTwP-3", daysAfterBirth: 98, code: "DTWP-3" },
//   { name: "Hib-3", daysAfterBirth: 98, code: "HIB-3" },
//   { name: "Hepatitis B-3", daysAfterBirth: 98, code: "HEPB-3" },
//   { name: "IPV-3", daysAfterBirth: 98, code: "IPV-3" },
//   { name: "PCV-3", daysAfterBirth: 98, code: "PCV-3" },
//   { name: "RV-3 (Rotavirus)", daysAfterBirth: 98, code: "RV-3" },
//   { name: "Measles-1", daysAfterBirth: 270, code: "MEASLES-1" },
//   { name: "MMR-1", daysAfterBirth: 270, code: "MMR-1" },
//   { name: "Vitamin A-1", daysAfterBirth: 270, code: "VITA-1" },
//   { name: "JE-1 (Japanese Encephalitis)", daysAfterBirth: 270, code: "JE-1" },
//   { name: "Measles-2", daysAfterBirth: 540, code: "MEASLES-2" },
//   { name: "MMR-2", daysAfterBirth: 540, code: "MMR-2" },
//   { name: "Vitamin A-2", daysAfterBirth: 540, code: "VITA-2" },
//   { name: "JE-2 (Japanese Encephalitis)", daysAfterBirth: 540, code: "JE-2" },
//   { name: "DPT Booster-1", daysAfterBirth: 540, code: "DPT-B1" },
//   { name: "IPV Booster", daysAfterBirth: 540, code: "IPV-B" },
//   { name: "Typhoid Conjugate Vaccine", daysAfterBirth: 540, code: "TYPHOID" }
// ];

// const UserProfile = () => {
//   const [children, setChildren] = useState([]);
//   const [activeChild, setActiveChild] = useState(null);
//   const [vaccinations, setVaccinations] = useState({
//     completed: [],
//     pending: []
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fatherAadhar = localStorage.getItem("userId");

//   useEffect(() => {
//     if (!fatherAadhar) return;

//     setLoading(true);
//     axios.get(`http://localhost:8080/api/users/${fatherAadhar}/children`)
//       .then(res => {
//         setChildren(res.data);
//         if (res.data.length > 0) {
//           setActiveChild(res.data[0]);
//           fetchVaccinations(res.data[0]);
//         }
//       })
//       .catch(err => {
//         console.error("Error fetching children:", err);
//         setError("Failed to load children data");
//       })
//       .finally(() => setLoading(false));
//   }, [fatherAadhar]);

//   const fetchVaccinations = async (child) => {
//     if (!child?.id) return;

//     setLoading(true);
//     setError(null);

//     try {
//       const res = await axios.get(`http://localhost:8080/api/vaccinations/user/${child.id}`);
//       const completed = res.data.filter(v => v.completed);

//       // Only pending vaccines that are not completed
//       const pending = recalcPendingVaccinations(child, completed);

//       setVaccinations({ completed, pending });
//     } catch (err) {
//       console.error("Error fetching vaccinations:", err);
//       setError("Failed to load vaccination data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const recalcPendingVaccinations = (child, completedVaccines) => {
//     if (!child) return [];
//     const birthDate = new Date(child.dateOfBirth || child.dob);
//     const currentDate = new Date();

//     // Create a set of completed vaccine codes for quick lookup
//     const completedCodes = new Set(completedVaccines.map(v => v.vaccineName || v.code));

//     return whoVaccinationSchedule
//       .map(vaccine => {
//         const dueDate = new Date(birthDate);
//         dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);

//         return {
//           ...vaccine,
//           id: vaccine.code,
//           dueDate,
//           isCompleted: completedCodes.has(vaccine.code)
//         };
//       })
//       .filter(v => !v.isCompleted && v.dueDate <= currentDate); // Only pending vaccines
//   };

//   const handleChildSelect = (child) => {
//     setActiveChild(child);
//     fetchVaccinations(child);
//   };

//   if (loading && children.length === 0) return <div className="loading">Loading...</div>;

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <h1>Vaccination Tracker</h1>

//         {activeChild && (
//           <h2 className="active-child-name">Current Baby: {activeChild.name}</h2>
//         )}

//         {error && (
//           <div className="error-message">
//             {error} <button onClick={() => setError(null)}>×</button>
//           </div>
//         )}

//         <div className="user-switcher">
//           {children.map(child => (
//             <button
//               key={child.id}
//               className={`user-btn ${activeChild?.id === child.id ? "active" : ""}`}
//               onClick={() => handleChildSelect(child)}
//             >
//               <span className="user-icon">{child.profileImage || "👶"}</span>
//               {child.name}
//             </button>
//           ))}
//         </div>
//       </div>

//       {activeChild && (
//         <div className="profile-content">

//           {/* Left Side - User Info */}
//           <div className="user-info-section">
//             <div className="profile-card">
//               <div className="profile-header-card">
//                 <div className="avatar-large">{activeChild.profileImage || "👶"}</div>
//               </div>
//               <div className="info-grid">
//                 <div className="info-item">
//                   <label>Full Name</label>
//                   <p>{activeChild.name}</p>
//                 </div>
//                 <div className="info-item">
//                   <label>Email</label>
//                   <p>{activeChild.email}</p>
//                 </div>
//                 <div className="info-item">
//                   <label>Phone</label>
//                   <p>{activeChild.phone}</p>
//                 </div>
//                 <div className="info-item">
//                   <label>Address</label>
//                   <p>{activeChild.address}</p>
//                 </div>
//                 <div className="info-item">
//                   <label>Date of Birth</label>
//                   <p>
//                     {activeChild.dateOfBirth
//                       ? new Date(activeChild.dateOfBirth).toLocaleDateString()
//                       : "Not set"}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
          

//           {/* Right Side - Vaccinations */}
//           <div className="vaccination-section">
//             {/* Pending Vaccinations */}
//             <div className="vaccination-card pending">
//               <div className="card-header">
//                 <h2>⏳ Pending Vaccinations</h2>
//                 <span className="count-badge">{vaccinations.pending?.length || 0}</span>
//               </div>
//               <div className="vaccination-list">
//                 {vaccinations.pending?.length > 0 ? (
//                   vaccinations.pending.map(v => (
//                     <div key={v.id} className="vaccine-item pending">
//                       <div className="vaccine-icon">⏳</div>
//                       <div className="vaccine-details">
//                         <h3>{v.name}</h3>
//                         <p className="vaccine-dose">{v.dose}</p>
//                         <p className="vaccine-location">{v.location}</p>
//                       </div>
//                       <div className="status-badge pending">Pending</div>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="no-data">No pending vaccinations</p>
//                 )}
//               </div>
//             </div>

//             {/* Completed Vaccinations */}
//             <div className="vaccination-card completed">
//               <div className="card-header">
//                 <h2>✅ Completed Vaccinations</h2>
//                 <span className="count-badge">{vaccinations.completed?.length || 0}</span>
//               </div>
//               <div className="vaccination-list">
//                 {vaccinations.completed?.length > 0 ? (
//                   vaccinations.completed.map(v => (
//                     <div key={v.id} className="vaccine-item completed">
//                       <div className="vaccine-icon">💉</div>
//                       <div className="vaccine-details">
//                         <h3>{v.name}</h3>
//                         <p className="vaccine-dose">{v.dose}</p>
//                         <p className="vaccine-date">
//                           Completed: {new Date(v.date).toLocaleDateString()}
//                         </p>
//                         <p className="vaccine-location">{v.location}</p>
//                       </div>
//                       <div className="status-badge completed">Completed</div>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="no-data">No completed vaccinations</p>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserProfile;






// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./UserProfile.css";

// // WHO Vaccination Schedule
// const whoVaccinationSchedule = [
//   { name: "BCG (Tuberculosis)", daysAfterBirth: 0, code: "BCG" },
//   { name: "Hepatitis B - Birth dose", daysAfterBirth: 0, code: "HEPB-0" },
//   { name: "OPV-0 (Polio)", daysAfterBirth: 0, code: "OPV-0" },
//   { name: "DTwP-1", daysAfterBirth: 42, code: "DTWP-1" },
//   { name: "Hib-1", daysAfterBirth: 42, code: "HIB-1" },
//   { name: "Hepatitis B-1", daysAfterBirth: 42, code: "HEPB-1" },
//   { name: "IPV-1", daysAfterBirth: 42, code: "IPV-1" },
//   { name: "PCV-1", daysAfterBirth: 42, code: "PCV-1" },
//   { name: "RV-1 (Rotavirus)", daysAfterBirth: 42, code: "RV-1" },
//   { name: "DTwP-2", daysAfterBirth: 70, code: "DTWP-2" },
//   { name: "Hib-2", daysAfterBirth: 70, code: "HIB-2" },
//   { name: "Hepatitis B-2", daysAfterBirth: 70, code: "HEPB-2" },
//   { name: "IPV-2", daysAfterBirth: 70, code: "IPV-2" },
//   { name: "PCV-2", daysAfterBirth: 70, code: "PCV-2" },
//   { name: "RV-2 (Rotavirus)", daysAfterBirth: 70, code: "RV-2" },
//   { name: "DTwP-3", daysAfterBirth: 98, code: "DTWP-3" },
//   { name: "Hib-3", daysAfterBirth: 98, code: "HIB-3" },
//   { name: "Hepatitis B-3", daysAfterBirth: 98, code: "HEPB-3" },
//   { name: "IPV-3", daysAfterBirth: 98, code: "IPV-3" },
//   { name: "PCV-3", daysAfterBirth: 98, code: "PCV-3" },
//   { name: "RV-3 (Rotavirus)", daysAfterBirth: 98, code: "RV-3" },
//   { name: "Measles-1", daysAfterBirth: 270, code: "MEASLES-1" },
//   { name: "MMR-1", daysAfterBirth: 270, code: "MMR-1" },
//   { name: "Vitamin A-1", daysAfterBirth: 270, code: "VITA-1" },
//   { name: "JE-1 (Japanese Encephalitis)", daysAfterBirth: 270, code: "JE-1" },
//   { name: "Measles-2", daysAfterBirth: 540, code: "MEASLES-2" },
//   { name: "MMR-2", daysAfterBirth: 540, code: "MMR-2" },
//   { name: "Vitamin A-2", daysAfterBirth: 540, code: "VITA-2" },
//   { name: "JE-2 (Japanese Encephalitis)", daysAfterBirth: 540, code: "JE-2" },
//   { name: "DPT Booster-1", daysAfterBirth: 540, code: "DPT-B1" },
//   { name: "IPV Booster", daysAfterBirth: 540, code: "IPV-B" },
//   { name: "Typhoid Conjugate Vaccine", daysAfterBirth: 540, code: "TYPHOID" }
// ];

// const UserProfile = () => {
//   const [children, setChildren] = useState([]);
//   const [activeChild, setActiveChild] = useState(null);
//   const [vaccinations, setVaccinations] = useState({ completed: [], pending: [] });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fatherAadhar = localStorage.getItem("userId");

//   useEffect(() => {
//     if (!fatherAadhar) return;
//     fetchChildren();
//   }, [fatherAadhar]);

//   const fetchChildren = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get("http://localhost:8080/api/users/all");
//       const allPatients = response.data;
//       const filtered = allPatients.filter((p) => p.fatherAadhar === fatherAadhar);

//       setChildren(filtered);
//       if (filtered.length > 0) {
//         setActiveChild(filtered[0]);
//         fetchVaccinations(filtered[0]);
//       }
//     } catch (err) {
//       console.error("Error fetching children:", err);
//       setError("Failed to load children data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchVaccinations = async (child) => {
//     if (!child?.id) return;
//     setLoading(true);
//     setError(null);

//     try {
//       const res = await axios.get(`http://localhost:8080/api/vaccinations/user/${child.id}`);
//       const completed = res.data.filter((v) => v.completed);
//       const pending = recalcPendingVaccinations(child, completed);
//       setVaccinations({ completed, pending });
//     } catch (err) {
//       console.error("Error fetching vaccinations:", err);
//       setError("Failed to load vaccination data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const recalcPendingVaccinations = (child, completedVaccines) => {
//     if (!child) return [];
//     const birthDate = new Date(child.dob || child.dateOfBirth);
//     const currentDate = new Date();
//     const completedCodes = new Set(completedVaccines.map((v) => v.vaccineName || v.code));

//     return whoVaccinationSchedule
//       .map((vaccine) => {
//         const dueDate = new Date(birthDate);
//         dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);

//         return {
//           ...vaccine,
//           id: vaccine.code,
//           dueDate,
//           isCompleted: completedCodes.has(vaccine.code),
//         };
//       })
//       .filter((v) => !v.isCompleted && v.dueDate <= currentDate);
//   };

//   const handleChildSelect = (child) => {
//     setActiveChild(child);
//     fetchVaccinations(child);
//   };

//   if (loading && children.length === 0) return <div className="loading">Loading...</div>;

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <h1>Vaccination Tracker</h1>

//         {activeChild && (
//           <h2 className="active-child-name">
//             Current Baby: {activeChild.firstName} {activeChild.lastName}
//           </h2>
//         )}

//         {error && (
//           <div className="error-message">
//             {error} <button onClick={() => setError(null)}>×</button>
//           </div>
//         )}

//         <div className="user-switcher">
//           {children.map((child) => (
//             <button
//               key={child.id}
//               className={`user-btn ${activeChild?.id === child.id ? "active" : ""}`}
//               onClick={() => handleChildSelect(child)}
//             >
//               <span className="user-icon">{child.firstName?.charAt(0) || "👶"}</span>
//               {child.firstName} {child.lastName}
//             </button>
//           ))}
//         </div>
//       </div>

//       {activeChild && (
//         <div className="profile-content">
//           {/* Left Side - Only Name, DOB, Phone */}
//           <div className="user-info-section">
//             <div className="profile-card">
//               <div className="profile-header-card">
//                 <div className="avatar-large">{activeChild.firstName?.charAt(0) || "👶"}</div>
//               </div>
//               <div className="info-grid">
//                 <div className="info-item">
//                   <label>Full Name</label>
//                   <p>{activeChild.firstName} {activeChild.lastName}</p>
//                 </div>
//                 <div className="info-item">
//                   <label>Phone</label>
//                   <p>{activeChild.phone || "Not Provided"}</p>
//                 </div>
//                 <div className="info-item">
//                   <label>Date of Birth</label>
//                   <p>
//                     {activeChild.dob
//                       ? new Date(activeChild.dob).toLocaleDateString()
//                       : "Not set"}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Vaccinations */}
//           <div className="vaccination-section">
//             {/* Pending Vaccinations */}
//             <div className="vaccination-card pending">
//               <div className="card-header">
//                 <h2>⏳ Pending Vaccinations</h2>
//                 <span className="count-badge">{vaccinations.pending?.length || 0}</span>
//               </div>
//               <div className="vaccination-list">
//                 {vaccinations.pending?.length > 0 ? (
//                   vaccinations.pending.map((v) => (
//                     <div key={v.id} className="vaccine-item pending">
//                       <div className="vaccine-icon">⏳</div>
//                       <div className="vaccine-details">
//                         <h3>{v.name}</h3>
//                         <p className="vaccine-dose">{v.dose}</p>
//                         <p className="vaccine-location">{v.location}</p>
//                       </div>
//                       <div className="status-badge pending">Pending</div>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="no-data">No pending vaccinations</p>
//                 )}
//               </div>
//             </div>

//             {/* Completed Vaccinations */}
//             <div className="vaccination-card completed">
//               <div className="card-header">
//                 <h2>✅ Completed Vaccinations</h2>
//                 <span className="count-badge">{vaccinations.completed?.length || 0}</span>
//               </div>
//               <div className="vaccination-list">
//                 {vaccinations.completed?.length > 0 ? (
//                   vaccinations.completed.map((v) => (
//                     <div key={v.id} className="vaccine-item completed">
//                       <div className="vaccine-icon">💉</div>
//                       <div className="vaccine-details">
//                         <h3>{v.name}</h3>
//                         <p className="vaccine-dose">{v.dose}</p>
//                         <p className="vaccine-date">
//                           Completed: {new Date(v.date).toLocaleDateString()}
//                         </p>
//                         <p className="vaccine-location">{v.location}</p>
//                       </div>
//                       <div className="status-badge completed">Completed</div>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="no-data">No completed vaccinations</p>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserProfile;




// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./UserProfile.css";

// // WHO Vaccination Schedule
// const whoVaccinationSchedule = [
//   { name: "BCG (Tuberculosis)", daysAfterBirth: 0, code: "BCG" },
//   { name: "Hepatitis B - Birth dose", daysAfterBirth: 0, code: "HEPB-0" },
//   { name: "OPV-0 (Polio)", daysAfterBirth: 0, code: "OPV-0" },
//   { name: "DTwP-1", daysAfterBirth: 42, code: "DTWP-1" },
//   { name: "Hib-1", daysAfterBirth: 42, code: "HIB-1" },
//   { name: "Hepatitis B-1", daysAfterBirth: 42, code: "HEPB-1" },
//   { name: "IPV-1", daysAfterBirth: 42, code: "IPV-1" },
//   { name: "PCV-1", daysAfterBirth: 42, code: "PCV-1" },
//   { name: "RV-1 (Rotavirus)", daysAfterBirth: 42, code: "RV-1" },
//   { name: "DTwP-2", daysAfterBirth: 70, code: "DTWP-2" },
//   { name: "Hib-2", daysAfterBirth: 70, code: "HIB-2" },
//   { name: "Hepatitis B-2", daysAfterBirth: 70, code: "HEPB-2" },
//   { name: "IPV-2", daysAfterBirth: 70, code: "IPV-2" },
//   { name: "PCV-2", daysAfterBirth: 70, code: "PCV-2" },
//   { name: "RV-2 (Rotavirus)", daysAfterBirth: 70, code: "RV-2" },
//   { name: "DTwP-3", daysAfterBirth: 98, code: "DTWP-3" },
//   { name: "Hib-3", daysAfterBirth: 98, code: "HIB-3" },
//   { name: "Hepatitis B-3", daysAfterBirth: 98, code: "HEPB-3" },
//   { name: "IPV-3", daysAfterBirth: 98, code: "IPV-3" },
//   { name: "PCV-3", daysAfterBirth: 98, code: "PCV-3" },
//   { name: "RV-3 (Rotavirus)", daysAfterBirth: 98, code: "RV-3" },
//   { name: "Measles-1", daysAfterBirth: 270, code: "MEASLES-1" },
//   { name: "MMR-1", daysAfterBirth: 270, code: "MMR-1" },
//   { name: "Vitamin A-1", daysAfterBirth: 270, code: "VITA-1" },
//   { name: "JE-1 (Japanese Encephalitis)", daysAfterBirth: 270, code: "JE-1" },
//   { name: "Measles-2", daysAfterBirth: 540, code: "MEASLES-2" },
//   { name: "MMR-2", daysAfterBirth: 540, code: "MMR-2" },
//   { name: "Vitamin A-2", daysAfterBirth: 540, code: "VITA-2" },
//   { name: "JE-2 (Japanese Encephalitis)", daysAfterBirth: 540, code: "JE-2" },
//   { name: "DPT Booster-1", daysAfterBirth: 540, code: "DPT-B1" },
//   { name: "IPV Booster", daysAfterBirth: 540, code: "IPV-B" },
//   { name: "Typhoid Conjugate Vaccine", daysAfterBirth: 540, code: "TYPHOID" }
// ];

// const UserProfile = () => {
//   const [children, setChildren] = useState([]);
//   const [activeChild, setActiveChild] = useState(null);
//   const [vaccinations, setVaccinations] = useState({ completed: [], pending: [] });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState({});

//   const fatherAadhar = localStorage.getItem("userId");

//   useEffect(() => {
//     if (!fatherAadhar) return;
//     fetchChildren();
//   }, [fatherAadhar]);

//   const fetchChildren = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get("http://localhost:8080/api/users/all");
//       const allPatients = response.data;
//       const filtered = allPatients.filter((p) => p.fatherAadhar === fatherAadhar);

//       setChildren(filtered);
//       if (filtered.length > 0) {
//         setActiveChild(filtered[0]);
//         setFormData(filtered[0]);
//         fetchVaccinations(filtered[0]);
//       }
//     } catch (err) {
//       console.error("Error fetching children:", err);
//       setError("Failed to load children data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchVaccinations = async (child) => {
//     if (!child?.id) return;

//     setLoading(true);
//     setError(null);

//     try {
//       const res = await axios.get(`http://localhost:8080/api/vaccinations/user/${child.id}`);

//       // Completed vaccinations for THIS child
//       const completed = res.data
//         .filter(v => v.completed)
//         .map(v => ({
//           ...v,
//           name: v.name || v.vaccineName || "", // Ensure name is set for display
//           code: (v.code || v.vaccineName || v.name || "").toUpperCase().trim()
//         }));

//       const completedCodes = new Set(completed.map(v => v.code));
//       const completedNames = new Set(completed.map(v => (v.name || "").toLowerCase().trim()));

//       // Calculate pending vaccines based on WHO schedule
//       const birthDate = new Date(child.dateOfBirth || child.dob);
//       const currentDate = new Date();
//       const pending = whoVaccinationSchedule
//         .map(v => {
//           const dueDate = new Date(birthDate);
//           dueDate.setDate(dueDate.getDate() + v.daysAfterBirth);
//           const scheduleNameLower = v.name.toLowerCase().trim();
//           return {
//             ...v,
//             id: v.code,
//             code: v.code.toUpperCase().trim(),
//             dueDate,
//             isCompleted: completedCodes.has(v.code.toUpperCase().trim()) || completedNames.has(scheduleNameLower),
//           };
//         })
//         .filter(v => !v.isCompleted && v.dueDate <= currentDate); // Only due and not completed

//       setVaccinations({ completed, pending });
//     } catch (err) {
//       console.error("Error fetching vaccinations:", err);
//       setError("Failed to load vaccination data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const recalcPendingVaccinations = (child, completedVaccines) => {
//     if (!child) return [];
//     const birthDate = new Date(child.dateOfBirth || child.dob);
//     const currentDate = new Date();

//     // Create a Set of completed vaccine codes (uppercase)
//     const completedCodes = new Set(
//       completedVaccines.map(v => (v.code || v.vaccineName || "").toUpperCase().trim())
//     );

//     // Generate schedule with due dates
//     const schedule = whoVaccinationSchedule.map(vaccine => {
//       const dueDate = new Date(birthDate);
//       dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);
//       return {
//         ...vaccine,
//         id: vaccine.code,
//         dueDate,
//         isCompleted: completedCodes.has((vaccine.code || "").toUpperCase().trim())
//       };
//     });

//     // Only return vaccines that are due and NOT completed
//     return schedule.filter(v => !v.isCompleted && v.dueDate <= currentDate);
//   };

//   const handleChildSelect = (child) => {
//     setActiveChild(child);
//     setFormData(child);
//     fetchVaccinations(child);
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSave = async () => {
//     try {
//       await axios.put(`http://localhost:8080/api/users/${activeChild.id}`, formData);
//       setActiveChild(formData);
//       setIsEditing(false);
//       fetchChildren(); // refresh list
//     } catch (err) {
//       console.error("Error updating child:", err);
//       alert("Failed to update child details.");
//     }
//   };

//   if (loading && children.length === 0) return <div className="loading">Loading...</div>;

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <h1>Vaccination Tracker</h1>

//         {activeChild && (
//           <h2 className="active-child-name">
//             Current Baby: {activeChild.firstName} {activeChild.lastName}
//           </h2>
//         )}

//         {error && (
//           <div className="error-message">
//             {error} <button onClick={() => setError(null)}>×</button>
//           </div>
//         )}

//         <div className="user-switcher">
//           {children.map((child) => (
//             <button
//               key={child.id}
//               className={`user-btn ${activeChild?.id === child.id ? "active" : ""}`}
//               onClick={() => handleChildSelect(child)}
//             >
//               <span className="user-icon">{child.firstName?.charAt(0) || "👶"}</span>
//               {child.firstName} {child.lastName}
//             </button>
//           ))}
//         </div>
//       </div>

//       {activeChild && (
//         <div className="profile-content">
//           {/* Left Side - Editable Info */}
//           <div className="user-info-section">
//             <div className="profile-card">
//               <div className="profile-header-card">
//                 <div className="avatar-large">{activeChild.firstName?.charAt(0) || "👶"}</div>
//               </div>

//               <div className="info-grid">
//                 <div className="info-item">
//                   <label>Full Name</label>
//                   {isEditing ? (
//                     <input
//                       type="text"
//                       name="firstName"
//                       value={formData.firstName || ""}
//                       onChange={handleChange}
//                     />
//                   ) : (
//                     <p>{activeChild.firstName} {activeChild.lastName}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Mother Aadhar</label>
//                   <p>{activeChild.motherAadhar || "Not Provided"}</p>
//                 </div>

//                 <div className="info-item">
//                   <label>Date of Birth</label>
//                   <p>
//                     {activeChild.dob
//                       ? new Date(activeChild.dob).toLocaleDateString()
//                       : "Not set"}
//                   </p>
//                 </div>

//                 <div className="info-item">
//                   <label>Address</label>
//                   {isEditing ? (
//                     <textarea
//                       name="address"
//                       value={formData.address || ""}
//                       onChange={handleChange}
//                     />
//                   ) : (
//                     <p>{activeChild.address || "Not Provided"}</p>
//                   )}
//                 </div>
//               </div>

//               <div className="edit-buttons">
//                 {isEditing ? (
//                   <>
//                     <button onClick={handleSave}>💾 Save</button>
//                     <button onClick={() => setIsEditing(false)}>❌ Cancel</button>
//                   </>
//                 ) : (
//                   <button onClick={() => setIsEditing(true)}>✏️ Edit</button>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Vaccinations */}
//           <div className="vaccination-section">
//             {/* Pending Vaccinations */}
//             <div className="vaccination-card pending">
//               <div className="card-header">
//                 <h2>⏳ Pending Vaccinations</h2>
//                 <span className="count-badge">{vaccinations.pending?.length || 0}</span>
//               </div>
//               <div className="vaccination-list">
//                 {vaccinations.pending?.length > 0 ? (
//                   vaccinations.pending.map((v) => (
//                     <div key={v.id} className="vaccine-item pending">
//                       <div className="vaccine-icon">⏳</div>
//                       <div className="vaccine-details">
//                         <h3>{v.name}</h3>
//                       </div>
//                       <div className="status-badge pending">Pending</div>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="no-data">No pending vaccinations</p>
//                 )}
//               </div>
//             </div>

//             {/* Completed Vaccinations */}
//             <div className="vaccination-card completed">
//               <div className="card-header">
//                 <h2>✅ Completed Vaccinations</h2>
//                 <span className="count-badge">{vaccinations.completed?.length || 0}</span>
//               </div>
//               <div className="vaccination-list">
//                 {vaccinations.completed?.length > 0 ? (
//                   vaccinations.completed.map((v) => (
//                     <div key={v.id} className="vaccine-item completed">
//                       <div className="vaccine-icon">💉</div>
//                       <div className="vaccine-details">
//                         <h3>{v.name}</h3>
//                       </div>
//                       <div className="status-badge completed">Completed</div>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="no-data">No completed vaccinations</p>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserProfile;



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./UserProfile.css";

// // WHO Vaccination Schedule
// const whoVaccinationSchedule = [
//   { name: "BCG (Tuberculosis)", daysAfterBirth: 0, code: "BCG" },
//   { name: "Hepatitis B - Birth dose", daysAfterBirth: 0, code: "HEPB-0" },
//   { name: "OPV-0 (Polio)", daysAfterBirth: 0, code: "OPV-0" },
//   { name: "DTwP-1", daysAfterBirth: 42, code: "DTWP-1" },
//   { name: "Hib-1", daysAfterBirth: 42, code: "HIB-1" },
//   { name: "Hepatitis B-1", daysAfterBirth: 42, code: "HEPB-1" },
//   { name: "IPV-1", daysAfterBirth: 42, code: "IPV-1" },
//   { name: "PCV-1", daysAfterBirth: 42, code: "PCV-1" },
//   { name: "RV-1 (Rotavirus)", daysAfterBirth: 42, code: "RV-1" },
//   { name: "DTwP-2", daysAfterBirth: 70, code: "DTWP-2" },
//   { name: "Hib-2", daysAfterBirth: 70, code: "HIB-2" },
//   { name: "Hepatitis B-2", daysAfterBirth: 70, code: "HEPB-2" },
//   { name: "IPV-2", daysAfterBirth: 70, code: "IPV-2" },
//   { name: "PCV-2", daysAfterBirth: 70, code: "PCV-2" },
//   { name: "RV-2 (Rotavirus)", daysAfterBirth: 70, code: "RV-2" },
//   { name: "DTwP-3", daysAfterBirth: 98, code: "DTWP-3" },
//   { name: "Hib-3", daysAfterBirth: 98, code: "HIB-3" },
//   { name: "Hepatitis B-3", daysAfterBirth: 98, code: "HEPB-3" },
//   { name: "IPV-3", daysAfterBirth: 98, code: "IPV-3" },
//   { name: "PCV-3", daysAfterBirth: 98, code: "PCV-3" },
//   { name: "RV-3 (Rotavirus)", daysAfterBirth: 98, code: "RV-3" },
//   { name: "Measles-1", daysAfterBirth: 270, code: "MEASLES-1" },
//   { name: "MMR-1", daysAfterBirth: 270, code: "MMR-1" },
//   { name: "Vitamin A-1", daysAfterBirth: 270, code: "VITA-1" },
//   { name: "JE-1 (Japanese Encephalitis)", daysAfterBirth: 270, code: "JE-1" },
//   { name: "Measles-2", daysAfterBirth: 540, code: "MEASLES-2" },
//   { name: "MMR-2", daysAfterBirth: 540, code: "MMR-2" },
//   { name: "Vitamin A-2", daysAfterBirth: 540, code: "VITA-2" },
//   { name: "JE-2 (Japanese Encephalitis)", daysAfterBirth: 540, code: "JE-2" },
//   { name: "DPT Booster-1", daysAfterBirth: 540, code: "DPT-B1" },
//   { name: "IPV Booster", daysAfterBirth: 540, code: "IPV-B" },
//   { name: "Typhoid Conjugate Vaccine", daysAfterBirth: 540, code: "TYPHOID" }
// ];

// const UserProfile = () => {
//   const [children, setChildren] = useState([]);
//   const [activeChild, setActiveChild] = useState(null);
//   const [vaccinations, setVaccinations] = useState({ completed: [], pending: [], upcoming: [] });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState({});

//   const fatherAadhar = localStorage.getItem("userId");

//   useEffect(() => {
//     if (!fatherAadhar) return;
//     fetchChildren();
//   }, [fatherAadhar]);

//   const fetchChildren = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get("http://localhost:8080/api/users/all");
//       const allPatients = response.data;
//       const filtered = allPatients.filter((p) => p.fatherAadhar === fatherAadhar);

//       setChildren(filtered);
//       if (filtered.length > 0) {
//         setActiveChild(filtered[0]);
//         setFormData(filtered[0]);
//         fetchVaccinations(filtered[0]);
//       }
//     } catch (err) {
//       console.error("Error fetching children:", err);
//       setError("Failed to load children data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchVaccinations = async (child) => {
//     if (!child?.id) return;

//     setLoading(true);
//     setError(null);

//     try {
//       const res = await axios.get(`http://localhost:8080/api/vaccinations/user/${child.id}`);

//       // Helper to check if a schedule vaccine is completed
//       const isVaccineCompleted = (scheduleVaccine, completedVaccinesFromBackend) => {
//         const scheduleCode = scheduleVaccine.code.toUpperCase().trim();
//         const scheduleNamePart = scheduleVaccine.name.split(" ")[0].toUpperCase().trim();

//         return completedVaccinesFromBackend.some(comp => {
//           const compCode = (comp.code || "").toUpperCase().trim();
//           const compName = (comp.vaccineName || comp.name || "").toUpperCase().trim();
//           return compCode === scheduleCode || 
//                  compName.includes(scheduleCode) || 
//                  compName.includes(scheduleNamePart);
//         });
//       };

//       // Enrich completed vaccinations with schedule names for display
//       const completedFromBackend = res.data.filter(v => v.completed);
//       const completed = completedFromBackend.map(v => {
//         const scheduleMatch = whoVaccinationSchedule.find(s => {
//           const sCode = s.code.toUpperCase().trim();
//           const vCode = (v.code || "").toUpperCase().trim();
//           const vName = (v.vaccineName || v.name || "").toUpperCase().trim();
//           const sNamePart = s.name.split(" ")[0].toUpperCase();
//           return vCode === sCode || 
//                  vName.includes(sCode) || 
//                  vName.includes(sNamePart);
//         });
//         return {
//           ...v,
//           name: scheduleMatch ? scheduleMatch.name : (v.vaccineName || v.name || v.code || "Unknown Vaccine"),
//           code: (v.code || scheduleMatch?.code || "").toUpperCase().trim()
//         };
//       });

//       // Calculate pending vaccines based on WHO schedule
//       const birthDate = new Date(child.dateOfBirth || child.dob);
//       const currentDate = new Date();
//       const scheduleWithStatus = whoVaccinationSchedule.map(v => {
//         const dueDate = new Date(birthDate);
//         dueDate.setDate(dueDate.getDate() + v.daysAfterBirth);
//         const isCompleted = isVaccineCompleted(v, completedFromBackend);
//         return {
//           ...v,
//           id: v.code,
//           code: v.code.toUpperCase().trim(),
//           dueDate,
//           isCompleted,
//         };
//       });

//       const pending = scheduleWithStatus
//         .filter(v => !v.isCompleted && v.dueDate <= currentDate);

//       // Calculate upcoming vaccines (next 2 not completed and not due yet)
//       const upcoming = scheduleWithStatus
//         .filter(v => !v.isCompleted && v.dueDate > currentDate)
//         .sort((a, b) => a.dueDate - b.dueDate)
//         .slice(0, 2);

//       setVaccinations({ completed, pending, upcoming });
//     } catch (err) {
//       console.error("Error fetching vaccinations:", err);
//       setError("Failed to load vaccination data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const recalcPendingVaccinations = (child, completedVaccines) => {
//     if (!child) return [];
//     const birthDate = new Date(child.dateOfBirth || child.dob);
//     const currentDate = new Date();

//     // Helper to check completion
//     const isVaccineCompleted = (scheduleVaccine) => {
//       const scheduleCode = scheduleVaccine.code.toUpperCase().trim();
//       const scheduleNamePart = scheduleVaccine.name.split(" ")[0].toUpperCase().trim();
//       return completedVaccines.some(v => {
//         const compCode = (v.code || "").toUpperCase().trim();
//         const compName = (v.vaccineName || v.name || "").toUpperCase().trim();
//         return compCode === scheduleCode || 
//                compName.includes(scheduleCode) || 
//                compName.includes(scheduleNamePart);
//       });
//     };

//     // Generate schedule with due dates
//     const schedule = whoVaccinationSchedule.map(vaccine => {
//       const dueDate = new Date(birthDate);
//       dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);
//       return {
//         ...vaccine,
//         id: vaccine.code,
//         dueDate,
//         isCompleted: isVaccineCompleted(vaccine)
//       };
//     });

//     // Only return vaccines that are due and NOT completed
//     return schedule.filter(v => !v.isCompleted && v.dueDate <= currentDate);
//   };

//   const handleChildSelect = (child) => {
//     setActiveChild(child);
//     setFormData(child);
//     fetchVaccinations(child);
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSave = async () => {
//     try {
//       await axios.put(`http://localhost:8080/api/users/${activeChild.id}`, formData);
//       setActiveChild(formData);
//       setIsEditing(false);
//       fetchChildren(); // refresh list
//     } catch (err) {
//       console.error("Error updating child:", err);
//       alert("Failed to update child details.");
//     }
//   };

//   if (loading && children.length === 0) return <div className="loading">Loading...</div>;

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <h1>Vaccination Tracker</h1>

//         {activeChild && (
//           <h2 className="active-child-name">
//             Current Baby: {activeChild.firstName} {activeChild.lastName}
//           </h2>
//         )}

//         {error && (
//           <div className="error-message">
//             {error} <button onClick={() => setError(null)}>×</button>
//           </div>
//         )}

//         <div className="user-switcher">
//           {children.map((child) => (
//             <button
//               key={child.id}
//               className={`user-btn ${activeChild?.id === child.id ? "active" : ""}`}
//               onClick={() => handleChildSelect(child)}
//             >
//               <span className="user-icon">{child.firstName?.charAt(0) || "👶"}</span>
//               {child.firstName} {child.lastName}
//             </button>
//           ))}
//         </div>
//       </div>

//       {activeChild && (
//         <div className="profile-content">
//           {/* Left Side - Editable Info */}
//           <div className="user-info-section">
//             <div className="profile-card">
//               <div className="profile-header-card">
//                 <div className="avatar-large">{activeChild.firstName?.charAt(0) || "👶"}</div>
//               </div>

//               <div className="info-grid">
//                 <div className="info-item">
//                   <label>Full Name</label>
//                   {isEditing ? (
//                     <input
//                       type="text"
//                       name="firstName"
//                       value={formData.firstName || ""}
//                       onChange={handleChange}
//                     />
//                   ) : (
//                     <p>{activeChild.firstName} {activeChild.lastName}</p>
//                   )}
//                 </div>

//                 <div className="info-item">
//                   <label>Mother Aadhar</label>
//                   <p>{activeChild.motherAadhar || "Not Provided"}</p>
//                 </div>

//                 <div className="info-item">
//                   <label>Date of Birth</label>
//                   <p>
//                     {activeChild.dob
//                       ? new Date(activeChild.dob).toLocaleDateString()
//                       : "Not set"}
//                   </p>
//                 </div>

//                 <div className="info-item">
//                   <label>Address</label>
//                   {isEditing ? (
//                     <textarea
//                       name="address"
//                       value={formData.address || ""}
//                       onChange={handleChange}
//                     />
//                   ) : (
//                     <p>{activeChild.address || "Not Provided"}</p>
//                   )}
//                 </div>
//               </div>

//               <div className="edit-buttons">
//                 {isEditing ? (
//                   <>
//                     <button onClick={handleSave}>💾 Save</button>
//                     <button onClick={() => setIsEditing(false)}>❌ Cancel</button>
//                   </>
//                 ) : (
//                   <button onClick={() => setIsEditing(true)}>✏️ Edit</button>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Vaccinations */}
//           <div className="vaccination-section">
//             {/* Pending Vaccinations */}
//             <div className="vaccination-card pending">
//               <div className="card-header">
//                 <h2>⏳ Pending Vaccinations</h2>
//                 <span className="count-badge">{vaccinations.pending?.length || 0}</span>
//               </div>
//               <div className="vaccination-list">
//                 {vaccinations.pending?.length > 0 ? (
//                   vaccinations.pending.map((v) => (
//                     <div key={v.id} className="vaccine-item pending">
//                       <div className="vaccine-icon">⏳</div>
//                       <div className="vaccine-details">
//                         <h3>{v.name}</h3>
//                       </div>
//                       <div className="status-badge pending">Pending</div>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="no-data">No pending vaccinations</p>
//                 )}
//               </div>
//             </div>

//             {/* Upcoming Vaccinations (only if no pending vaccinations) */}
//             {vaccinations.pending.length === 0 && (
//               <div className="vaccination-card upcoming">
//                 <div className="card-header">
//                   <h2>📅 Upcoming Vaccinations</h2>
//                   <span className="count-badge">{vaccinations.upcoming?.length || 0}</span>
//                 </div>
//                 <div className="vaccination-list">
//                   {vaccinations.upcoming?.length > 0 ? (
//                     vaccinations.upcoming.map((v) => (
//                       <div key={v.id} className="vaccine-item upcoming">
//                         <div className="vaccine-icon">📅</div>
//                         <div className="vaccine-details">
//                           <h3>{v.name}</h3>
//                           <p>Due: {v.dueDate.toLocaleDateString()}</p>
//                         </div>
//                         <div className="status-badge upcoming">Upcoming</div>
//                       </div>
//                     ))
//                   ) : (
//                     <p className="no-data">No upcoming vaccinations</p>
//                   )}
//                 </div>
//               </div>
//             )}

//             {/* Completed Vaccinations */}
//             <div className="vaccination-card completed">
//               <div className="card-header">
//                 <h2>✅ Completed Vaccinations</h2>
//                 <span className="count-badge">{vaccinations.completed?.length || 0}</span>
//               </div>
//               <div className="vaccination-list">
//                 {vaccinations.completed?.length > 0 ? (
//                   vaccinations.completed.map((v) => (
//                     <div key={v.id} className="vaccine-item completed">
//                       <div className="vaccine-icon">💉</div>
//                       <div className="vaccine-details">
//                         <h3>{v.name}</h3>
//                       </div>
//                       <div className="status-badge completed">Completed</div>
//                     </div>
//                   ))
//                 ) : (
//                   <p className="no-data">No completed vaccinations</p>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserProfile;




import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./UserProfile.css";

// WHO Vaccination Schedule
const whoVaccinationSchedule = [
  { name: "BCG (Tuberculosis)", daysAfterBirth: 0, code: "BCG" },
  { name: "Hepatitis B - Birth dose", daysAfterBirth: 0, code: "HEPB-0" },
  { name: "OPV-0 (Polio)", daysAfterBirth: 0, code: "OPV-0" },
  { name: "DTwP-1", daysAfterBirth: 42, code: "DTWP-1" },
  { name: "Hib-1", daysAfterBirth: 42, code: "HIB-1" },
  { name: "Hepatitis B-1", daysAfterBirth: 42, code: "HEPB-1" },
  { name: "IPV-1", daysAfterBirth: 42, code: "IPV-1" },
  { name: "PCV-1", daysAfterBirth: 42, code: "PCV-1" },
  { name: "RV-1 (Rotavirus)", daysAfterBirth: 42, code: "RV-1" },
  { name: "DTwP-2", daysAfterBirth: 70, code: "DTWP-2" },
  { name: "Hib-2", daysAfterBirth: 70, code: "HIB-2" },
  { name: "Hepatitis B-2", daysAfterBirth: 70, code: "HEPB-2" },
  { name: "IPV-2", daysAfterBirth: 70, code: "IPV-2" },
  { name: "PCV-2", daysAfterBirth: 70, code: "PCV-2" },
  { name: "RV-2 (Rotavirus)", daysAfterBirth: 70, code: "RV-2" },
  { name: "DTwP-3", daysAfterBirth: 98, code: "DTWP-3" },
  { name: "Hib-3", daysAfterBirth: 98, code: "HIB-3" },
  { name: "Hepatitis B-3", daysAfterBirth: 98, code: "HEPB-3" },
  { name: "IPV-3", daysAfterBirth: 98, code: "IPV-3" },
  { name: "PCV-3", daysAfterBirth: 98, code: "PCV-3" },
  { name: "RV-3 (Rotavirus)", daysAfterBirth: 98, code: "RV-3" },
  { name: "Measles-1", daysAfterBirth: 270, code: "MEASLES-1" },
  { name: "MMR-1", daysAfterBirth: 270, code: "MMR-1" },
  { name: "Vitamin A-1", daysAfterBirth: 270, code: "VITA-1" },
  { name: "JE-1 (Japanese Encephalitis)", daysAfterBirth: 270, code: "JE-1" },
  { name: "Measles-2", daysAfterBirth: 540, code: "MEASLES-2" },
  { name: "MMR-2", daysAfterBirth: 540, code: "MMR-2" },
  { name: "Vitamin A-2", daysAfterBirth: 540, code: "VITA-2" },
  { name: "JE-2 (Japanese Encephalitis)", daysAfterBirth: 540, code: "JE-2" },
  { name: "DPT Booster-1", daysAfterBirth: 540, code: "DPT-B1" },
  { name: "IPV Booster", daysAfterBirth: 540, code: "IPV-B" },
  { name: "Typhoid Conjugate Vaccine", daysAfterBirth: 540, code: "TYPHOID" }
];

const UserProfile = () => {
  const [children, setChildren] = useState([]);
  const [activeChild, setActiveChild] = useState(null);
  const [vaccinations, setVaccinations] = useState({ completed: [], pending: [], upcoming: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();

  const fatherAadhar = localStorage.getItem("userId");

  useEffect(() => {
    // Check if user is logged in
    if (!fatherAadhar) {
      navigate("/");
      return;
    }

    // Fetch children data
    fetchChildren();

    // Add beforeunload event listener for logout prompt
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "Do you want to logout?";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [fatherAadhar, navigate]);

  const handleLogout = () => {
    const confirmLogout = window.confirm("Do you want to logout?");
    if (confirmLogout) {
      localStorage.removeItem("userId");
      navigate("/auth");
    }
  };

  const fetchChildren = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8080/api/users/all");
      const allPatients = response.data;
      const filtered = allPatients.filter((p) => p.fatherAadhar === fatherAadhar);

      setChildren(filtered);
      if (filtered.length > 0) {
        setActiveChild(filtered[0]);
        setFormData(filtered[0]);
        fetchVaccinations(filtered[0]);
      }
    } catch (err) {
      console.error("Error fetching children:", err);
      setError("Failed to load children data");
    } finally {
      setLoading(false);
    }
  };

  const fetchVaccinations = async (child) => {
    if (!child?.id) return;

    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(`http://localhost:8080/api/vaccinations/user/${child.id}`);

      // Helper to check if a schedule vaccine is completed
      const isVaccineCompleted = (scheduleVaccine, completedVaccinesFromBackend) => {
        const scheduleCode = scheduleVaccine.code.toUpperCase().trim();
        const scheduleNamePart = scheduleVaccine.name.split(" ")[0].toUpperCase().trim();

        return completedVaccinesFromBackend.some(comp => {
          const compCode = (comp.code || "").toUpperCase().trim();
          const compName = (comp.vaccineName || comp.name || "").toUpperCase().trim();
          return compCode === scheduleCode || 
                 compName.includes(scheduleCode) || 
                 compName.includes(scheduleNamePart);
        });
      };

      // Enrich completed vaccinations with schedule names for display
      const completedFromBackend = res.data.filter(v => v.completed);
      const completed = completedFromBackend.map(v => {
        const scheduleMatch = whoVaccinationSchedule.find(s => {
          const sCode = s.code.toUpperCase().trim();
          const vCode = (v.code || "").toUpperCase().trim();
          const vName = (v.vaccineName || v.name || "").toUpperCase().trim();
          const sNamePart = s.name.split(" ")[0].toUpperCase();
          return vCode === sCode || 
                 vName.includes(sCode) || 
                 vName.includes(sNamePart);
        });
        return {
          ...v,
          name: scheduleMatch ? scheduleMatch.name : (v.vaccineName || v.name || v.code || "Unknown Vaccine"),
          code: (v.code || scheduleMatch?.code || "").toUpperCase().trim()
        };
      });

      // Calculate pending vaccines based on WHO schedule
      const birthDate = new Date(child.dateOfBirth || child.dob);
      const currentDate = new Date();
      const scheduleWithStatus = whoVaccinationSchedule.map(v => {
        const dueDate = new Date(birthDate);
        dueDate.setDate(dueDate.getDate() + v.daysAfterBirth);
        const isCompleted = isVaccineCompleted(v, completedFromBackend);
        return {
          ...v,
          id: v.code,
          code: v.code.toUpperCase().trim(),
          dueDate,
          isCompleted,
        };
      });

      const pending = scheduleWithStatus
        .filter(v => !v.isCompleted && v.dueDate <= currentDate);

      // Calculate upcoming vaccines (next 2 not completed and not due yet)
      const upcoming = scheduleWithStatus
        .filter(v => !v.isCompleted && v.dueDate > currentDate)
        .sort((a, b) => a.dueDate - b.dueDate)
        .slice(0, 2);

      setVaccinations({ completed, pending, upcoming });
    } catch (err) {
      console.error("Error fetching vaccinations:", err);
      setError("Failed to load vaccination data");
    } finally {
      setLoading(false);
    }
  };

  const recalcPendingVaccinations = (child, completedVaccines) => {
    if (!child) return [];
    const birthDate = new Date(child.dateOfBirth || child.dob);
    const currentDate = new Date();

    // Helper to check completion
    const isVaccineCompleted = (scheduleVaccine) => {
      const scheduleCode = scheduleVaccine.code.toUpperCase().trim();
      const scheduleNamePart = scheduleVaccine.name.split(" ")[0].toUpperCase().trim();
      return completedVaccines.some(v => {
        const compCode = (v.code || "").toUpperCase().trim();
        const compName = (v.vaccineName || v.name || "").toUpperCase().trim();
        return compCode === scheduleCode || 
               compName.includes(scheduleCode) || 
               compName.includes(scheduleNamePart);
      });
    };

    // Generate schedule with due dates
    const schedule = whoVaccinationSchedule.map(vaccine => {
      const dueDate = new Date(birthDate);
      dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);
      return {
        ...vaccine,
        id: vaccine.code,
        dueDate,
        isCompleted: isVaccineCompleted(vaccine)
      };
    });

    // Only return vaccines that are due and NOT completed
    return schedule.filter(v => !v.isCompleted && v.dueDate <= currentDate);
  };

  const handleChildSelect = (child) => {
    setActiveChild(child);
    setFormData(child);
    fetchVaccinations(child);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:8080/api/users/${activeChild.id}`, formData);
      setActiveChild(formData);
      setIsEditing(false);
      fetchChildren(); // refresh list
    } catch (err) {
      console.error("Error updating child:", err);
      alert("Failed to update child details.");
    }
  };

  if (!fatherAadhar) {
    return <div className="loading">Please log in to access this page.</div>;
  }

  if (loading && children.length === 0) return <div className="loading">Loading...</div>;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Vaccination Tracker</h1>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>

        {activeChild && (
          <h2 className="active-child-name">
            Current Baby: {activeChild.firstName} {activeChild.lastName}
          </h2>
        )}

        {error && (
          <div className="error-message">
            {error} <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        <div className="user-switcher">
          {children.map((child) => (
            <button
              key={child.id}
              className={`user-btn ${activeChild?.id === child.id ? "active" : ""}`}
              onClick={() => handleChildSelect(child)}
            >
              {child.firstName} {child.lastName}
            </button>
          ))}
        </div>
      </div>

      {activeChild && (
        <div className="profile-content">
          {/* Left Side - Editable Info */}
          <div className="user-info-section">
            <div className="profile-card">
              <div className="profile-header-card">
                <div className="avatar-large">{activeChild.firstName?.charAt(0) || "👶"}</div>
                <div className="edit-buttons">
                  {isEditing ? (
                    <>
                      <button className="save-btn" onClick={handleSave}>💾 Save</button>
                      <button className="cancel-btn" onClick={() => setIsEditing(false)}>❌ Cancel</button>
                    </>
                  ) : (
                    <button className="edit-btn" onClick={() => setIsEditing(true)}>✏️ Edit</button>
                  )}
                </div>
              </div>

              <div className="info-grid">
                <div className="info-item">
                  <label>Full Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName || ""}
                      onChange={handleChange}
                      className="edit-input"
                    />
                  ) : (
                    <p>{activeChild.firstName} {activeChild.lastName}</p>
                  )}
                </div>

                <div className="info-item">
                  <label>Mother Aadhar</label>
                  <p>{activeChild.motherAadhar || "Not Provided"}</p>
                </div>

                <div className="info-item">
                  <label>Date of Birth</label>
                  <p>
                    {activeChild.dob
                      ? new Date(activeChild.dob).toLocaleDateString()
                      : "Not set"}
                  </p>
                </div>

                <div className="info-item">
                  <label>Address</label>
                  {isEditing ? (
                    <textarea
                      name="address"
                      value={formData.address || ""}
                      onChange={handleChange}
                      className="edit-input"
                    />
                  ) : (
                    <p>{activeChild.address || "Not Provided"}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Vaccinations */}
          <div className="vaccination-section">
            {/* Pending Vaccinations */}
            <div className="vaccination-card pending">
              <div className="card-header">
                <h2>⏳ Pending Vaccinations</h2>
                <span className="count-badge">{vaccinations.pending?.length || 0}</span>
              </div>
              <div className="vaccination-list">
                {vaccinations.pending?.length > 0 ? (
                  vaccinations.pending.map((v) => (
                    <div key={v.id} className="vaccine-item pending">
                      <div className="vaccine-icon">⏳</div>
                      <div className="vaccine-details">
                        <h3>{v.name}</h3>
                      </div>
                      <div className="status-badge pending">Pending</div>
                    </div>
                  ))
                ) : (
                  <p className="no-data">No pending vaccinations</p>
                )}
              </div>
            </div>

            {/* Upcoming Vaccinations (only if no pending vaccinations) */}
            {vaccinations.pending.length === 0 && (
              <div className="vaccination-card upcoming">
                <div className="card-header">
                  <h2>📅 Upcoming Vaccinations</h2>
                  <span className="count-badge">{vaccinations.upcoming?.length || 0}</span>
                </div>
                <div className="vaccination-list">
                  {vaccinations.upcoming?.length > 0 ? (
                    vaccinations.upcoming.map((v) => (
                      <div key={v.id} className="vaccine-item upcoming">
                        <div className="vaccine-icon">📅</div>
                        <div className="vaccine-details">
                          <h3>{v.name}</h3>
                          <p>Due: {v.dueDate.toLocaleDateString()}</p>
                        </div>
                        <div className="status-badge upcoming">Upcoming</div>
                      </div>
                    ))
                  ) : (
                    <p className="no-data">No upcoming vaccinations</p>
                  )}
                </div>
              </div>
            )}

            {/* Completed Vaccinations */}
            <div className="vaccination-card completed">
              <div className="card-header">
                <h2>✅ Completed Vaccinations</h2>
                <span className="count-badge">{vaccinations.completed?.length || 0}</span>
              </div>
              <div className="vaccination-list">
                {vaccinations.completed?.length > 0 ? (
                  vaccinations.completed.map((v) => (
                    <div key={v.id} className="vaccine-item completed">
                      <div className="vaccine-icon">💉</div>
                      <div className="vaccine-details">
                        <h3>{v.name}</h3>
                      </div>
                      <div className="status-badge completed">Completed</div>
                    </div>
                  ))
                ) : (
                  <p className="no-data">No completed vaccinations</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;