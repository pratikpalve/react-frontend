// import React, { useState } from "react";
// import AuthPage from "./Auth";
// import CentralAdminLogin from "./Central_Admin";

// function App() {
//   const [showCentralAdmin, setShowCentralAdmin] = useState(false);

//   const handleClick = () => {
//     setShowCentralAdmin(true);
//   };

//   return (
//     <div>
//       {/* Always show AuthPage at top */}
//       {!showCentralAdmin && <AuthPage />}

//       {/* Button to go to Central Admin page */}
//       {!showCentralAdmin && (
//         <div style={{ marginTop: "20px", textAlign: "center" }}>
//           <button onClick={handleClick}>
//             Click here to go next page
//           </button>
//         </div>
//       )}

//       {/* Show Central Admin Login when button is clicked */}
//       {showCentralAdmin && <CentralAdminLogin />}
//     </div>
//   );
// }

// export default App;





// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import First_Page from "./First_Page.jsx";
// import AuthPage from "./Auth.jsx";
// import Dashboard from "./Dashboard.jsx"; // Import Dashboard
// import Patient from "./PatientRegistration.jsx";
// import Add_Baby from "./Patient.jsx"
// import UserProfile from "./UserProfile";   // User profile page
// import ProtectedRoute from "./ProtectedRoute";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<First_Page />} />
//         <Route path="/auth" element={<AuthPage />} />
//         <Route path="/dashboard" element={<Dashboard/>} />
//          <Route path="/patients" element={<Patient />} />
//           <Route path="/addbaby" element={<Add_Baby />} />
//           <Route path="/user-profile" element={<UserProfile />} />
//           <Route
//           path="/user-profile"
//           element={
//             <ProtectedRoute>
//               <UserProfile />
//             </ProtectedRoute>
//           }
//         />

//            <Route path="/editpatient/:id" element={<AuthPage />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;





import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import First_Page from "./First_Page.jsx";
import AuthPage from "./Auth.jsx";
import Dashboard from "./Dashboard.jsx"; 
import Patient from "./PatientRegistration.jsx"; // patients list
import Add_Baby from "./Patient.jsx";           // baby registration form
import UserProfile from "./UserProfile";   
import EditSelectionPage from './EditSelectionPage';
import ProtectedRoute from "./ProtectedRoute";
import VaccinationTracker from "./EditSelectionPage.jsx";
import EditVaccineInfo from "./Edit_Vaccine_Info.jsx"; 
// ...



function App() {
  return (
    <Router>
      <Routes>

  
        {/* Public Routes */}
        <Route path="/" element={<First_Page />} />
        <Route path="/auth" element={<AuthPage />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Patients list */}
        <Route path="/patients" element={<Patient />} />

        {/* Add Baby form */}
        <Route path="/addbaby" element={<Add_Baby />} />

        {/* Edit Patient form (reuses the same form) */}
        <Route path="/editpatient/:id" element={<Add_Baby />} />

        <Route path="/edit-selection/:patientId" element={<EditSelectionPage />} />

         <Route path="/addvaccination/:patientId" element={<EditVaccineInfo />} />



          <Route path="/addvaccination/:patientId" element={<VaccinationTracker />} />

        {/* User profile */}
        <Route
          path="/user-profile"
          element={
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;


