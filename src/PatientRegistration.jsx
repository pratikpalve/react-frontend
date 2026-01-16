// import React from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";


// import {
//   FaTachometerAlt,
//   FaUsers,
//   FaSyringe,
//   FaCalendarAlt,
//   FaClipboardList,
//   FaChartBar,
//   FaPlus
// } from "react-icons/fa";
// import "./PatientRegistration.css";

// const Sidebar = () => {
//   const location = useLocation();
//   const navigate = useNavigate(); // For programmatic navigation

//   const menuItems = [
//     { name: "Dashboard", icon: <FaTachometerAlt />, path: "/dashboard" },
//     { name: "Patients", icon: <FaUsers />, path: "/patients" },
//     { name: "Vaccinations", icon: <FaSyringe />, path: "/vaccinations" },
//     { name: "Appointments", icon: <FaCalendarAlt />, path: "/appointments" },
//     { name: "Reports", icon: <FaClipboardList />, path: "/reports" },
//     { name: "Analytics", icon: <FaChartBar />, path: "/analytics" }
//   ];

//   // const handleAddBabyClick = () => {
//   //   navigate("./addbaby"); // Navigate to signup page
//   // };

//   return (
//     <aside className="sidebar">
//       <div className="sidebar-logo">
//         <FaTachometerAlt size={28} /> VaxCare
//       </div>

//       {/* Button inside the sidebar */}
//       <div className="button-wrapper">
//        <button className="add-baby-btn" onClick={() => navigate('/addbaby')}>
//   <FaPlus /> Add Baby
// </button>

//       </div>

//       <nav>
//         <ul className="sidebar-nav">
//           {menuItems.map((item) => (
//             <li
//               key={item.name}
//               className={location.pathname === item.path ? "active" : ""}
//             >
//               <Link to={item.path} className="nav-link">
//                 {item.icon} {item.name}
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;











// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import Sidebar from "./Sidebar"; // your existing sidebar
// import { FaPlus } from "react-icons/fa";
// import { FiUser, FiCreditCard, FiCalendar, FiMail, FiHome } from "react-icons/fi";

// import "./PatientRegistration.css";

// const DashboardLayout = () => {
//   const navigate = useNavigate();
//   const [patients, setPatients] = useState([]);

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

//   return (
//     <div className="app-container">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main content */}
//       <main className="main-content">
//         {/* Add Baby button */}
//         <div className="button-wrapper">
//           <button className="add-baby-btn" onClick={() => navigate("/addbaby")}>
//             <FaPlus /> Add Baby
//           </button>
//         </div>

//         {/* Patients list */}
//         <div className="patients-list">
//           <h3 style={{ color: "#007bff", marginBottom: "10px" }}>Patients</h3>
//           {patients.length === 0 ? (
//             <p style={{ fontSize: "14px", color: "#555" }}>No patients found.</p>
//           ) : (
//             <div className="patient-cards">
//               {patients.map((p) => (
//                 <div key={p.id} className="patient-card">
//                   <h4>{p.firstName} {p.lastName}</h4>
//                   <p><FiUser /> Mother: {p.motherName}</p>
//                   <p><FiCreditCard /> Mother Aadhar: {p.motherAadhar}</p>
//                   <p><FiCreditCard /> Father Aadhar: {p.fatherAadhar}</p>
//                   <p><FiCalendar /> DOB: {p.dob}</p>
//                   {p.email && <p><FiMail /> {p.email}</p>}
//                   {p.address && <p><FiHome /> {p.address}</p>}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default DashboardLayout;










// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";

// import {
//   FaTachometerAlt,
//   FaUsers,
//   FaSyringe,
//   FaCalendarAlt,
//   FaClipboardList,
//   FaChartBar,
//   FaPlus,
// } from "react-icons/fa";
// import { FiUser, FiCreditCard, FiCalendar, FiMail, FiHome, FiEdit } from "react-icons/fi";
// import "./PatientRegistration.css";

// const Sidebar = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [patients, setPatients] = useState([]);

//   const menuItems = [
//     { name: "Dashboard", icon: <FaTachometerAlt />, path: "/dashboard" },
//     { name: "Patients", icon: <FaUsers />, path: "/patients" },
//     { name: "Vaccinations", icon: <FaSyringe />, path: "/vaccinations" },
//     { name: "Appointments", icon: <FaCalendarAlt />, path: "/appointments" },
//     { name: "Reports", icon: <FaClipboardList />, path: "/reports" },
//     { name: "Analytics", icon: <FaChartBar />, path: "/analytics" },
//   ];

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

//   const handleEditClick = (patientId) => {
//     // Navigate to edit page with patient ID
//     navigate(`/editpatient/${patientId}`);
//   };

//   return (
//     <div className="app-container">
//       <aside className="sidebar">
//         <div className="sidebar-logo">
//           <FaTachometerAlt size={28} /> VaxCare
//         </div>

//         <div className="button-wrapper">
//           <button className="add-baby-btn" onClick={() => navigate("/addbaby")}>
//             <FaPlus /> Add Baby
//           </button>
//         </div>

//         <nav>
//           <ul className="sidebar-nav">
//             {menuItems.map((item) => (
//               <li
//                 key={item.name}
//                 className={location.pathname === item.path ? "active" : ""}
//               >
//                 <Link to={item.path} className="nav-link">
//                   {item.icon} {item.name}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </nav>
//       </aside>

//       {/* Main content */}
//       <div className="main-content">
//         <div className="patients-list">
//           <h3 style={{ color: "#007bff", marginBottom: "10px" }}>Patients</h3>
//           {patients.length === 0 ? (
//             <p style={{ fontSize: "14px", color: "#555" }}>No patients found.</p>
//           ) : (
//             <div className="patient-cards">
//               {patients.map((p, index) => (
//                 <div
//                   key={p.id}
//                   className="patient-card"
//                   style={{ backgroundColor: getCardColor(index) }}
//                 >

                  
//                   <FiEdit
//                     className="edit-icon"
//                     style={{ cursor: "pointer", float: "right" }}
//                     onClick={() => handleEditClick(p.id)}
//                   />


//                   <h4>{p.firstName} {p.lastName}</h4>
//                   <p><FiUser /> Mother: {p.motherName}</p>
//                   <p><FiCreditCard /> Mother Aadhar: {p.motherAadhar}</p>
//                   <p><FiCreditCard /> Father Aadhar: {p.fatherAadhar}</p>
//                   <p><FiCalendar /> DOB: {p.dob}</p>
//                   {p.email && <p><FiMail /> {p.email}</p>}
//                   {p.address && <p><FiHome /> {p.address}</p>}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Function to assign different soft background colors for each card
// const getCardColor = (index) => {
//   const colors = ["#FDEDEC", "#E8F8F5", "#FEF9E7", "#E8DAEF", "#EBF5FB", "#FDF2E9"];
//   return colors[index % colors.length];
// };

// export default Sidebar;







// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";

// import {
//   FaTachometerAlt,
//   FaUsers,
//   FaSyringe,
//   FaCalendarAlt,
//   FaClipboardList,
//   FaChartBar,
//   FaPlus,
// } from "react-icons/fa";
// import {
//   FiUser,
//   FiCreditCard,
//   FiCalendar,
//   FiMail,
//   FiHome,
//   FiEdit,
// } from "react-icons/fi";
// import "./PatientRegistration.css";

// const Sidebar = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [patients, setPatients] = useState([]);

//   const menuItems = [
//     { name: "Dashboard", icon: <FaTachometerAlt />, path: "/dashboard" },
//     { name: "Patients", icon: <FaUsers />, path: "/patients" },
//     { name: "Vaccinations", icon: <FaSyringe />, path: "/vaccinations" },
//     { name: "Appointments", icon: <FaCalendarAlt />, path: "/appointments" },
//     { name: "Reports", icon: <FaClipboardList />, path: "/reports" },
//     { name: "Analytics", icon: <FaChartBar />, path: "/analytics" },
//   ];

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



  

//   const handleEditClick = (patientId) => {
//     // Navigate to edit form page with patient ID
//     navigate(`/editpatient/${patientId}`);
//   };





//   return (
//     <div className="app-container">
//       <aside className="sidebar">
//         <div className="sidebar-logo">
//           <FaTachometerAlt size={28} /> VaxCare
//         </div>

//         <div className="button-wrapper">
//           <button className="add-baby-btn" onClick={() => navigate("/addbaby")}>
//             <FaPlus /> Add Baby
//           </button>
//         </div>

//         <nav>
//           <ul className="sidebar-nav">
//             {menuItems.map((item) => (
//               <li
//                 key={item.name}
//                 className={location.pathname === item.path ? "active" : ""}
//               >
//                 <Link to={item.path} className="nav-link">
//                   {item.icon} {item.name}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </nav>
//       </aside>

//       {/* Main content */}
//       <div className="main-content">
//         <div className="patients-list">
//           <h3 style={{ color: "#007bff", marginBottom: "10px" }}>Patients</h3>
//           {patients.length === 0 ? (
//             <p style={{ fontSize: "14px", color: "#555" }}>No patients found.</p>
//           ) : (
//             <div className="patient-cards">
//               {patients.map((p, index) => (
//                 <div
//                   key={p.id}
//                   className="patient-card"
//                   style={{ backgroundColor: getCardColor(index) }}
//                 >
//                   <FiEdit
//                     className="edit-icon"
//                     style={{ cursor: "pointer", float: "right" }}
//                     onClick={() => handleEditClick(p.id)}
//                   />

//                   <h4>
//                     {p.firstName} {p.lastName}
//                   </h4>
//                   <p>
//                     <FiUser /> Mother: {p.motherName}
//                   </p>
//                   <p>
//                     <FiCreditCard /> Mother Aadhar: {p.motherAadhar}
//                   </p>
//                   <p>
//                     <FiCreditCard /> Father Aadhar: {p.fatherAadhar}
//                   </p>
//                   <p>
//                     <FiCalendar /> DOB: {p.dob}
//                   </p>
//                   {p.email && (
//                     <p>
//                       <FiMail /> {p.email}
//                     </p>
//                   )}
//                   {p.address && (
//                     <p>
//                       <FiHome /> {p.address}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Function to assign different soft background colors for each card
// const getCardColor = (index) => {
//   const colors = [
//     "#FDEDEC",
//     "#E8F8F5",
//     "#FEF9E7",
//     "#E8DAEF",
//     "#EBF5FB",
//     "#FDF2E9",
//   ];
//   return colors[index % colors.length];
// };

// export default Sidebar;



// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";

// import {
//   FaTachometerAlt,
//   FaUsers,
//   FaSyringe,
//   FaCalendarAlt,
//   FaClipboardList,
//   FaChartBar,
//   FaPlus,
// } from "react-icons/fa";
// import {
//   FiUser,
//   FiCreditCard,
//   FiCalendar,
//   FiMail,
//   FiHome,
//   FiEdit,
// } from "react-icons/fi";
// import "./PatientRegistration.css";

// const Sidebar = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [patients, setPatients] = useState([]);

//   const menuItems = [
//     { name: "Dashboard", icon: <FaTachometerAlt />, path: "/dashboard" },
//     { name: "Patients", icon: <FaUsers />, path: "/patients" },
//     { name: "Vaccinations", icon: <FaSyringe />, path: "/vaccinations" },
//     { name: "Appointments", icon: <FaCalendarAlt />, path: "/appointments" },
//     { name: "Reports", icon: <FaClipboardList />, path: "/reports" },
//     { name: "Analytics", icon: <FaChartBar />, path: "/analytics" },
//   ];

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

//   // ONLY THIS FUNCTION CHANGED
//   const handleEditClick = (patientId) => {
//     navigate(`/edit-selection/${patientId}`);
//   };

//   return (
//     <div className="app-container">
//       <aside className="sidebar">
//         <div className="sidebar-logo">
//           <FaTachometerAlt size={28} /> VaxCare
//         </div>

//         <div className="button-wrapper">
//           <button className="add-baby-btn" onClick={() => navigate("/addbaby")}>
//             <FaPlus /> Add Baby
//           </button>
//         </div>

//         <nav>
//           <ul className="sidebar-nav">
//             {menuItems.map((item) => (
//               <li
//                 key={item.name}
//                 className={location.pathname === item.path ? "active" : ""}
//               >
//                 <Link to={item.path} className="nav-link">
//                   {item.icon} {item.name}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </nav>
//       </aside>

//       {/* Main content */}
//       <div className="main-content">
//         <div className="patients-list">
//           <h3 style={{ color: "#007bff", marginBottom: "10px" }}>Patients</h3>
//           {patients.length === 0 ? (
//             <p style={{ fontSize: "14px", color: "#555" }}>No patients found.</p>
//           ) : (
//             <div className="patient-cards">
//               {patients.map((p, index) => (
//                 <div
//                   key={p.id}
//                   className="patient-card"
//                   style={{ backgroundColor: getCardColor(index) }}
//                 >
//                   <FiEdit
//                     className="edit-icon"
//                     style={{ cursor: "pointer", float: "right" }}
//                     onClick={() => handleEditClick(p.id)}
//                   />

//                   <h4>
//                     {p.firstName} {p.lastName}
//                   </h4>
//                   <p>
//                     <FiUser /> Mother: {p.motherName}
//                   </p>
//                   <p>
//                     <FiCreditCard /> Mother Aadhar: {p.motherAadhar}
//                   </p>
//                   <p>
//                     <FiCreditCard /> Father Aadhar: {p.fatherAadhar}
//                   </p>
//                   <p>
//                     <FiCalendar /> DOB: {p.dob}
//                   </p>
//                   {p.email && (
//                     <p>
//                       <FiMail /> {p.email}
//                     </p>
//                   )}
//                   {p.address && (
//                     <p>
//                       <FiHome /> {p.address}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Function to assign different soft background colors for each card
// const getCardColor = (index) => {
//   const colors = [
//     "#FDEDEC",
//     "#E8F8F5",
//     "#FEF9E7",
//     "#E8DAEF",
//     "#EBF5FB",
//     "#FDF2E9",
//   ];
//   return colors[index % colors.length];
// };

// export default Sidebar;





// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";

// import {
//   FaTachometerAlt,
//   FaUsers,
//   FaSyringe,
//   FaCalendarAlt,
//   FaClipboardList,
//   FaChartBar,
//   FaPlus,
// } from "react-icons/fa";
// import {
//   FiUser,
//   FiCreditCard,
//   FiCalendar,
//   FiMail,
//   FiHome,
//   FiEdit,
// } from "react-icons/fi";
// import "./PatientRegistration.css";

// const Sidebar = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [patients, setPatients] = useState([]);

//   const menuItems = [
//     { name: "Dashboard", icon: <FaTachometerAlt />, path: "/dashboard" },
//     { name: "Patients", icon: <FaUsers />, path: "/patients" },
//     { name: "Vaccinations", icon: <FaSyringe />, path: "/vaccinations" },
//     { name: "Appointments", icon: <FaCalendarAlt />, path: "/appointments" },
//     { name: "Reports", icon: <FaClipboardList />, path: "/reports" },
//     { name: "Analytics", icon: <FaChartBar />, path: "/analytics" },
//   ];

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

//   // ONLY THIS FUNCTION CHANGED
//   const handleEditClick = (patientId) => {
//     navigate(`/edit-selection/${patientId}`);
//   };

//   return (
//     <div className="app-container">
//       <aside className="sidebar">
//         <div className="sidebar-logo">
//           <FaTachometerAlt size={28} /> VaxCare
//         </div>

//         <div className="button-wrapper">
//           <button className="add-baby-btn" onClick={() => navigate("/addbaby")}>
//             <FaPlus /> Add Baby
//           </button>
//         </div>

//         <nav>
//           <ul className="sidebar-nav">
//             {menuItems.map((item) => (
//               <li
//                 key={item.name}
//                 className={location.pathname === item.path ? "active" : ""}
//               >
//                 <Link to={item.path} className="nav-link">
//                   {item.icon} {item.name}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </nav>
//       </aside>

//       {/* Main content */}
//       <div className="main-content">
//         <div className="patients-list">
//           <h3 style={{ color: "#007bff", marginBottom: "10px" }}>Patients</h3>
//           {patients.length === 0 ? (
//             <p style={{ fontSize: "14px", color: "#555" }}>No patients found.</p>
//           ) : (
//             <div className="patient-cards">
//               {patients.map((p, index) => (
//                 <div
//                   key={p.id}
//                   className="patient-card"
//                   style={{ backgroundColor: getCardColor(index) }}
//                 >
//                   <FiEdit
//                     className="edit-icon"
//                     style={{ cursor: "pointer", float: "right" }}
//                     onClick={() => handleEditClick(p.id)}
//                   />

//                   {/* CHANGED: Father Aadhar as card title */}
//                   <h4>
//                     <FiCreditCard /> Father Aadhar: {p.fatherAadhar}
//                   </h4>
                  
//                   {/* CHANGED: Restructured the order of information */}
//                   <p>
//                     <FiUser /> Baby Name: {p.firstName} {p.lastName}
//                   </p>
//                   <p>
//                     <FiUser /> Mother Name: {p.motherName}
//                   </p>
//                   <p>
//                     <FiCreditCard /> Mother Aadhar: {p.motherAadhar}
//                   </p>
//                   <p>
//                     <FiCalendar /> DOB: {p.dob}
//                   </p>
//                   {p.email && (
//                     <p>
//                       <FiMail /> {p.email}
//                     </p>
//                   )}
//                   {p.address && (
//                     <p>
//                       <FiHome /> {p.address}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Function to assign different soft background colors for each card
// const getCardColor = (index) => {
//   const colors = [
//     "#FDEDEC",
//     "#E8F8F5",
//     "#FEF9E7",
//     "#E8DAEF",
//     "#EBF5FB",
//     "#FDF2E9",
//   ];
//   return colors[index % colors.length];
// };

// export default Sidebar;







import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  FaTachometerAlt,
  FaUsers,
  FaSyringe,
  FaCalendarAlt,
  FaClipboardList,
  FaChartBar,
  FaPlus,
} from "react-icons/fa";
import {
  FiUser,
  FiCreditCard,
  FiCalendar,
  FiMail,
  FiHome,
  FiEdit,
} from "react-icons/fi";
import "./PatientRegistration.css";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);

  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/dashboard" },
    { name: "Patients", icon: <FaUsers />, path: "/patients" },
    { name: "Vaccinations", icon: <FaSyringe />, path: "/vaccinations" },
    { name: "Appointments", icon: <FaCalendarAlt />, path: "/appointments" },
    { name: "Reports", icon: <FaClipboardList />, path: "/reports" },
    { name: "Analytics", icon: <FaChartBar />, path: "/analytics" },
  ];

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/users/all");
      setPatients(response.data);
    } catch (error) {
      console.error("Error fetching patients:", error);
    }
  };

  // Navigate using fatherAadhar instead of single patientId
  const handleEditClick = (fatherAadhar) => {
    navigate(`/edit-selection/${fatherAadhar}`);
  };

  // Group patients by fatherAadhar
  const groupByFatherAadhar = (patients) => {
    const grouped = {};
    patients.forEach((p) => {
      if (!grouped[p.fatherAadhar]) {
        grouped[p.fatherAadhar] = [];
      }
      grouped[p.fatherAadhar].push(p);
    });
    return Object.values(grouped);
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <FaTachometerAlt size={28} /> VaxCare
        </div>

        <div className="button-wrapper">
          <button className="add-baby-btn" onClick={() => navigate("/addbaby")}>
            <FaPlus /> Add Baby
          </button>
        </div>

        <nav>
          <ul className="sidebar-nav">
            {menuItems.map((item) => (
              <li
                key={item.name}
                className={location.pathname === item.path ? "active" : ""}
              >
                <Link to={item.path} className="nav-link">
                  {item.icon} {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main content */}
      <div className="main-content">
        <div className="patients-list">
          <h3 style={{ color: "#007bff", marginBottom: "10px" }}>Patients</h3>
          {patients.length === 0 ? (
            <p style={{ fontSize: "14px", color: "#555" }}>No patients found.</p>
          ) : (
            <div className="patient-cards">
              {groupByFatherAadhar(patients).map((group, index) => {
                const father = group[0]; // representative patient

                return (
                  <div
                    key={father.fatherAadhar}
                    className="patient-card"
                    style={{ backgroundColor: getCardColor(index) }}
                  >
                    <FiEdit
                      className="edit-icon"
                      style={{ cursor: "pointer", float: "right" }}
                      onClick={() => handleEditClick(father.fatherAadhar)}
                    />

                    <h4>
                      <FiCreditCard /> Father Aadhar: {father.fatherAadhar}
                    </h4>
                    <p>
                      <FiUser /> Mother Name: {father.motherName}
                    </p>
                    <p>
                      <FiCreditCard /> Mother Aadhar: {father.motherAadhar}
                    </p>
                    <p>
                      <FiCalendar /> First Baby DOB: {father.dob}
                    </p>
                    <p style={{ fontWeight: "bold" }}>
                      Babies Count: {group.length}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Function to assign different soft background colors for each card
const getCardColor = (index) => {
  const colors = [
    "#FDEDEC",
    "#E8F8F5",
    "#FEF9E7",
    "#E8DAEF",
    "#EBF5FB",
    "#FDF2E9",
  ];
  return colors[index % colors.length];
};

export default Sidebar;
