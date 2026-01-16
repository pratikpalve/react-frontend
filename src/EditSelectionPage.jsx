// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import "./EditSelectionPage.css";

// const EditSelectionPage = () => {
//   const { patientId } = useParams();
//   const navigate = useNavigate();

//   const handleEditBasicInfo = () => {
//     navigate(`/editpatient/${patientId}`);
//   };

//   const handleEditVaccination = () => {
//     navigate(`/addvaccination/${patientId}`);
//   };

//   const handleBack = () => {
//     navigate("/patients");
//   };

//   return (
//     <div className="edit-selection-page">
//       <div className="selection-container">
//         <h2>Edit Options</h2>
//         <div className="button-group">
//           <button 
//             className="selection-button basic-info-btn"
//             onClick={handleEditBasicInfo}
//           >
//             Edit User Info
//           </button>
//           <button 
//             className="selection-button vaccination-btn"
//             onClick={handleEditVaccination}
//           >
//             Add Vaccination Info
//           </button>
//         </div>
//         <button className="back-button" onClick={handleBack}>
//           Back to Patients List
//         </button>
//       </div>
//     </div>
//   );
// };

// export default EditSelectionPage;






// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { FaPlus } from "react-icons/fa";
// import "./EditSelectionPage.css";

// const EditSelectionPage = () => {
//   const { patientId } = useParams();
//   const navigate = useNavigate();

//   const handleEditBasicInfo = () => {
//     navigate(`/editpatient/${patientId}`);
//   };

//   const handleEditVaccination = () => {
//     navigate(`/addvaccination/${patientId}`);
//   };

//   const handleAddBaby = () => {
//     navigate(`/addbaby/${patientId}`);
//   };

//   const handleBack = () => {
//     navigate("/patients");
//   };

//   return (
//     <div className="edit-selection-page">
//       <div className="selection-container">
//         <h2>Edit Options</h2>
//         <div className="button-group">
//           <button 
//             className="selection-button basic-info-btn"
//             onClick={handleEditBasicInfo}
//           >
//             Edit User Info
//           </button>
//           <button 
//             className="selection-button vaccination-btn"
//             onClick={handleEditVaccination}
//           >
//             Add Vaccination Info
//           </button>
//           <div className="button-wrapper">
//             <button className="add-baby-btn" onClick={handleAddBaby}>
//               <FaPlus /> Add Another Baby
//             </button>
//           </div>
//         </div>
//         <button className="back-button" onClick={handleBack}>
//           Back to Patients List
//         </button>
//       </div>
//     </div>
//   );
// };

// export default EditSelectionPage;










// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { FaPlus } from "react-icons/fa";
// import axios from "axios";
// import "./EditSelectionPage.css";

// const EditSelectionPage = () => {
//   const { patientId: fatherAadhar } = useParams(); // we passed fatherAadhar here
//   const navigate = useNavigate();
//   const [babies, setBabies] = useState([]);

//   useEffect(() => {
//     fetchBabies();
//   }, []);

//   const fetchBabies = async () => {
//     try {
//       const response = await axios.get("http://localhost:8080/api/users/all");
//       const allPatients = response.data;
//       const filtered = allPatients.filter(
//         (p) => p.fatherAadhar === fatherAadhar
//       );
//       setBabies(filtered);
//     } catch (error) {
//       console.error("Error fetching babies:", error);
//     }
//   };

//   const handleEditBasicInfo = (babyId) => {
//     navigate(`/editpatient/${babyId}`);
//   };

//   const handleEditVaccination = (babyId) => {
//     navigate(`/addvaccination/${babyId}`);
//   };

//   const handleAddBaby = () => {
//     navigate(`/addbaby/${fatherAadhar}`);
//   };

//   const handleBack = () => {
//     navigate("/patients");
//   };

//   return (
//     <div className="edit-selection-page">
//       <div className="selection-container">
//         <h2>Edit Options for Father Aadhar: {fatherAadhar}</h2>

//         {babies.length === 0 ? (
//           <p>No babies found for this father.</p>
//         ) : (
//           babies.map((baby, index) => (
//             <div
//               key={baby.id}
//               className="baby-card"
//               style={{ backgroundColor: getCardColor(index) }}
//             >
//               <h4>
//                 Baby: {baby.firstName} {baby.lastName}
//               </h4>
//               <p>DOB: {baby.dob}</p>
//               <div className="button-group">
//                 <button
//                   className="selection-button basic-info-btn"
//                   onClick={() => handleEditBasicInfo(baby.id)}
//                 >
//                   Edit User Info
//                 </button>
//                 <button
//                   className="selection-button vaccination-btn"
//                   onClick={() => handleEditVaccination(baby.id)}
//                 >
//                   Add Vaccination Info
//                 </button>
//               </div>
//             </div>
//           ))
//         )}

//         <div className="button-wrapper">
//           <button className="add-baby-btn" onClick={handleAddBaby}>
//             <FaPlus /> Add Another Baby
//           </button>
//         </div>

//         <button className="back-button" onClick={handleBack}>
//           Back to Patients List
//         </button>
//       </div>
//     </div>
//   );
// };

// // Reuse same background color logic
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

// export default EditSelectionPage;








import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaPlus, FaUserEdit, FaSyringe, FaArrowLeft, FaBaby } from "react-icons/fa";
import axios from "axios";
import "./EditSelectionPage.css";

const EditSelectionPage = () => {
  const { patientId: fatherAadhar } = useParams();
  const navigate = useNavigate();
  const [babies, setBabies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBabies();
  }, []);

  const fetchBabies = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8080/api/users/all");
      const allPatients = response.data;
      const filtered = allPatients.filter(
        (p) => p.fatherAadhar === fatherAadhar
      );
      setBabies(filtered);
      setError(null);
    } catch (error) {
      console.error("Error fetching babies:", error);
      setError("Failed to load babies data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditBasicInfo = (babyId) => {
    navigate(`/editpatient/${babyId}`);
  };

  const handleEditVaccination = (babyId) => {
    navigate(`/addvaccination/${babyId}`);
  };

  const handleAddBaby = () => {
    navigate(`/addbaby/${fatherAadhar}`);
  };

  const handleBack = () => {
    navigate("/patients");
  };

  const formatAadhar = (aadhar) => {
    return aadhar.replace(/(\d{4})(\d{4})(\d{4})/, "$1 $2 $3");
  };

  if (loading) {
    return (
      <div className="edit-selection-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading babies information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-selection-page">
      <div className="selection-container">
        <div className="header-section">
          <button className="back-button" onClick={handleBack}>
            <FaArrowLeft /> Back to Patients
          </button>
          <div className="title-section">
            <FaBaby className="header-icon" />
            <h1>Manage Children</h1>
            <p className="aadhar-display">
              Father Aadhar: <span>{formatAadhar(fatherAadhar)}</span>
            </p>
          </div>
        </div>

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchBabies} className="retry-button">
              Retry
            </button>
          </div>
        )}

        <div className="babies-section">
          <div className="section-header">
            <h2>Children List</h2>
            <span className="badge">{babies.length} child{babies.length !== 1 ? 'ren' : ''}</span>
          </div>

          {babies.length === 0 ? (
            <div className="empty-state">
              <FaBaby className="empty-icon" />
              <h3>No Children Found</h3>
              <p>No children are registered under this father's Aadhar number.</p>
            </div>
          ) : (
            <div className="babies-grid">
              {babies.map((baby, index) => (
                <div
                  key={baby.id}
                  className="baby-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="baby-header">
                    <div className="baby-avatar">
                      {baby.firstName?.charAt(0) || 'B'}
                    </div>
                    <div className="baby-info">
                      <h3>{baby.firstName} {baby.lastName}</h3>
                      <p className="baby-dob">Born: {new Date(baby.dob).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <div className="baby-actions">
                    <button
                      className="action-button edit-info-btn"
                      onClick={() => handleEditBasicInfo(baby.id)}
                    >

                      <FaUserEdit />
                      Edit Information


                    </button>
                    <button
                      className="action-button vaccination-btn"
                      onClick={() => handleEditVaccination(baby.id)}
                    >
                      <FaSyringe />
                      Manage Vaccinations
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* <div className="actions-footer">
          <button className="add-baby-btn" onClick={handleAddBaby}>
            <FaPlus />
            Add New Child
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default EditSelectionPage;