// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";   // ✅ import useParams
// import axios from "axios";
// import "./Edit_Vaccine_Info.css";

// const VaccinationTracker = () => {
//   const { patientId } = useParams();   // ✅ grab ID from route
//   const fatherAadhar = patientId;      // ✅ assign patientId to fatherAadhar

//   const [selectedVaccine, setSelectedVaccine] = useState("");
//   const [completedVaccinations, setCompletedVaccinations] = useState([]);
//   const [pendingVaccinations, setPendingVaccinations] = useState([]);
//   const [birthDate] = useState(new Date("2025-09-29"));
//   const [currentDate, setCurrentDate] = useState(new Date());
//   const [clickedVaccine, setClickedVaccine] = useState(null);

//   useEffect(() => {
//     console.log("Opened Vaccination Tracker for patient:", fatherAadhar);
//     // ✅ fetch past vaccination records if needed
//     // axios.get(`http://localhost:5000/api/vaccinations/${fatherAadhar}`)
//     //   .then(res => setCompletedVaccinations(res.data))
//     //   .catch(err => console.error(err));
//   }, [fatherAadhar]);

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

//   const calculateVaccineSchedule = () => {
//     return whoVaccinationSchedule.map((vaccine) => {
//       const dueDate = new Date(birthDate);
//       dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);
//       return {
//         ...vaccine,
//         dueDate: dueDate,
//         isOverdue:
//           dueDate < currentDate &&
//           !completedVaccinations.some((c) => c.code === vaccine.code),
//         isToday: dueDate.toDateString() === currentDate.toDateString(),
//         isUpcoming:
//           dueDate > currentDate &&
//           dueDate <= new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000),
//       };
//     });
//   };

//   useEffect(() => {
//     const schedule = calculateVaccineSchedule();
//     const pending = schedule.filter(
//       (vaccine) =>
//         vaccine.dueDate <= currentDate &&
//         !completedVaccinations.some((c) => c.code === vaccine.code)
//     );
//     setPendingVaccinations(pending);
//   }, [completedVaccinations, currentDate, birthDate]);

//   const getVaccinesDueToday = () => {
//     const schedule = calculateVaccineSchedule();
//     return schedule.filter(
//       (vaccine) =>
//         vaccine.dueDate.toDateString() === currentDate.toDateString() &&
//         !completedVaccinations.some((c) => c.code === vaccine.code)
//     );
//   };

//   const handleAddVaccine = async () => {
//     if (clickedVaccine) {
//       const vaccineToAdd = whoVaccinationSchedule.find(
//         (v) => v.code === clickedVaccine
//       );
//       if (vaccineToAdd) {
//         const dueDate = new Date(birthDate);
//         dueDate.setDate(dueDate.getDate() + vaccineToAdd.daysAfterBirth);

//         const newCompletedVaccine = {
//           id: Date.now(),
//           name: vaccineToAdd.name,
//           code: vaccineToAdd.code,
//           completedDate: new Date().toISOString().split("T")[0],
//           dueDate: dueDate.toISOString().split("T")[0],
//         };

//         try {
//           await axios.post("http://localhost:5000/api/vaccinations", {
//             father_aadhar: fatherAadhar,
//             vaccine_code: newCompletedVaccine.code,
//             vaccine_name: newCompletedVaccine.name,
//             due_date: newCompletedVaccine.dueDate,
//             completed_date: newCompletedVaccine.completedDate,
//           });
//           setCompletedVaccinations((prev) => [...prev, newCompletedVaccine]);
//         } catch (err) {
//           console.error("Error saving vaccination:", err);
//         }

//         setSelectedVaccine("");
//         setClickedVaccine(null);
//       }
//     }
//   };

//   const handleVaccineClick = (vaccineCode) => {
//     setClickedVaccine(vaccineCode);
//     setSelectedVaccine(vaccineCode);
//   };

//   const handleDeleteCompleted = (vaccineId) => {
//     setCompletedVaccinations((prev) =>
//       prev.filter((v) => v.id !== vaccineId)
//     );
//   };

//   const vaccinesDueToday = getVaccinesDueToday();
//   const allPending = calculateVaccineSchedule().filter(
//     (vaccine) =>
//       vaccine.dueDate <= currentDate &&
//       !completedVaccinations.some((c) => c.code === vaccine.code)
//   );

//   return (
//     <div className="vaccination-tracker">
//       <header className="tracker-header">
//         <h1>Vaccination Tracker</h1>
//         <p>Father Aadhaar: {fatherAadhar}</p>
//         <p>Track vaccination schedule according to WHO guidelines</p>
//       </header>

//       <section className="add-vaccination">
//         <h2>Add Vaccination for {currentDate.toLocaleDateString()}</h2>
//         {vaccinesDueToday.length === 0 ? (
//           <p>No vaccines due today</p>
//         ) : (
//           <div className="vaccine-options">
//             {vaccinesDueToday.map((vaccine) => (
//               <div
//                 key={vaccine.code}
//                 className={`vaccine-option ${
//                   clickedVaccine === vaccine.code ? "selected" : ""
//                 }`}
//                 onClick={() => handleVaccineClick(vaccine.code)}
//               >
//                 <span>{vaccine.name}</span>
//                 <span>Due: {vaccine.dueDate.toLocaleDateString()}</span>
//               </div>
//             ))}
//           </div>
//         )}

//         {clickedVaccine && (
//           <button onClick={handleAddVaccine} className="add-button">
//             + Add Selected Vaccine
//           </button>
//         )}
//       </section>

//       <section className="completed-vaccinations">
//         <h3>Completed Vaccinations ({completedVaccinations.length})</h3>
//         <ul>
//           {completedVaccinations.map((vaccine) => (
//             <li key={vaccine.id}>
//               {vaccine.name} - Completed on {vaccine.completedDate}
//               <button onClick={() => handleDeleteCompleted(vaccine.id)}>
//                 ×
//               </button>
//             </li>
//           ))}
//         </ul>
//       </section>
//     </div>
//   );
// };

// export default VaccinationTracker;





// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "./Edit_Vaccine_Info.css";

// const vaccineSchedule = [
//   { name: "BCG (Tuberculosis)", daysAfterBirth: 0 },
//   { name: "Hepatitis B - Birth dose", daysAfterBirth: 0 },
//   { name: "OPV-0 (Polio)", daysAfterBirth: 0 },
//   { name: "DTwP-1", daysAfterBirth: 42 },
//   { name: "Hib-1", daysAfterBirth: 42 },
//   { name: "Hepatitis B-1", daysAfterBirth: 42 },
//   { name: "IPV-1", daysAfterBirth: 42 },
//   { name: "PCV-1", daysAfterBirth: 42 },
//   { name: "RV-1 (Rotavirus)", daysAfterBirth: 42 },
//   { name: "DTwP-2", daysAfterBirth: 70 },
//   { name: "Hib-2", daysAfterBirth: 70 },
//   { name: "Hepatitis B-2", daysAfterBirth: 70 },
//   { name: "IPV-2", daysAfterBirth: 70 },
//   { name: "PCV-2", daysAfterBirth: 70 },
//   { name: "RV-2 (Rotavirus)", daysAfterBirth: 70 },
//   { name: "DTwP-3", daysAfterBirth: 98 },
//   { name: "Hib-3", daysAfterBirth: 98 },
//   { name: "Hepatitis B-3", daysAfterBirth: 98 },
//   { name: "IPV-3", daysAfterBirth: 98 },
//   { name: "PCV-3", daysAfterBirth: 98 },
//   { name: "RV-3 (Rotavirus)", daysAfterBirth: 98 },
//   { name: "Measles-1", daysAfterBirth: 270 },
//   { name: "MMR-1", daysAfterBirth: 270 },
//   { name: "Vitamin A-1", daysAfterBirth: 270 },
//   { name: "JE-1 (Japanese Encephalitis)", daysAfterBirth: 270 },
//   { name: "Measles-2", daysAfterBirth: 540 },
//   { name: "MMR-2", daysAfterBirth: 540 },
//   { name: "Vitamin A-2", daysAfterBirth: 540 },
//   { name: "JE-2 (Japanese Encephalitis)", daysAfterBirth: 540 },
//   { name: "DPT Booster-1", daysAfterBirth: 540 },
//   { name: "IPV Booster", daysAfterBirth: 540 },
//   { name: "Typhoid Conjugate Vaccine", daysAfterBirth: 540 }
// ];

// const EditVaccineInfo = () => {
//   const { patientId } = useParams();
//   const [patient, setPatient] = useState(null);
//   const [completedVaccinations, setCompletedVaccinations] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [clickedVaccine, setClickedVaccine] = useState(null);

//   useEffect(() => {
//     // Fetch patient info including DOB
//     axios
//       .get(`http://localhost:8080/api/users/${patientId}`)
//       .then((res) => {
//         setPatient(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching patient info:", err);
//         setLoading(false);
//       });

//     // Fetch completed vaccinations
//     axios
//       .get(`http://localhost:8080/api/vaccinations/${patientId}`)
//       .then((res) => setCompletedVaccinations(res.data))
//       .catch((err) => console.error("Error fetching vaccinations:", err));
//   }, [patientId]);

//   if (loading) return <p>Loading patient info...</p>;
//   if (!patient) return <p>No patient found.</p>;

//   const currentDate = new Date();
//   const dob = new Date(patient.dob);

//   // Calculate vaccination schedule based on DOB
//   const vaccinationList = vaccineSchedule.map((vaccine) => {
//     const dueDate = new Date(dob);
//     dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);

//     const completed = completedVaccinations.some(
//       (c) => c.completedVaccination === vaccine.name
//     );

//     return {
//       ...vaccine,
//       dueDate,
//       isDueToday:
//         dueDate.toDateString() === currentDate.toDateString() && !completed,
//       isOverdue: dueDate < currentDate && !completed,
//       isCompleted: completed
//     };
//   });

//   const handleAddVaccination = () => {
//     if (!clickedVaccine) return;

//     const payload = {
//       fatherAadhar: patient.fatherAadhar,
//       pendingVaccination: "",
//       completedVaccination: clickedVaccine
//     };

//     axios
//       .post(`http://localhost:8080/api/vaccinations/${patientId}`, payload)
//       .then((res) => {
//         setCompletedVaccinations([...completedVaccinations, res.data]);
//         setClickedVaccine(null);
//       })
//       .catch((err) => console.error("Error adding vaccination:", err));
//   };

//   return (
//     <div className="edit-vaccine-info">
//       <h2>Vaccination Info</h2>

//       {/* Patient Details */}
//       <div className="patient-details">
//         <p>
//           <strong>Father Aadhaar:</strong> {patient.fatherAadhar}
//         </p>
//         <p>
//           <strong>Baby Name:</strong> {patient.firstName} {patient.lastName}
//         </p>
//         <p>
//           <strong>Date of Birth:</strong>{" "}
//           {new Date(patient.dob).toLocaleDateString()}
//         </p>
//       </div>

//       {/* Vaccination Records */}
//       <div className="vaccination-records">
//         <h3>Vaccination Schedule</h3>
//         <table className="vaccine-table">
//           <thead>
//             <tr>
//               <th>Vaccine</th>
//               <th>Due Date</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {vaccinationList.map((v, idx) => (
//               <tr
//                 key={idx}
//                 className={v.isCompleted ? "completed" : v.isOverdue ? "overdue" : ""}
//                 onClick={() => !v.isCompleted && setClickedVaccine(v.name)}
//               >
//                 <td>{v.name}</td>
//                 <td>{v.dueDate.toLocaleDateString()}</td>
//                 <td>
//                   {v.isCompleted
//                     ? "Completed"
//                     : v.isDueToday
//                     ? "Due Today"
//                     : v.isOverdue
//                     ? "Overdue"
//                     : "Upcoming"}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Add Vaccination Button */}
//       {clickedVaccine && (
//         <div className="add-vaccination">
//           <p>
//             Selected Vaccine: <strong>{clickedVaccine}</strong>
//           </p>
//           <button onClick={handleAddVaccination}>Mark as Completed</button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EditVaccineInfo;






// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "./Edit_Vaccine_Info.css";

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

// const EditVaccineInfo = () => {
//   const { patientId } = useParams();
//   const [patient, setPatient] = useState(null);
//   const [completedVaccinations, setCompletedVaccinations] = useState([]);
//   const [clickedVaccine, setClickedVaccine] = useState(null);
//   const [currentDate, setCurrentDate] = useState(new Date());
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Fetch patient info including DOB
//     axios.get(`http://localhost:8080/api/users/${patientId}`)
//       .then(res => {
//         setPatient(res.data);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error(err);
//         setLoading(false);
//       });

//     // Fetch completed vaccinations
//     axios.get(`http://localhost:8080/api/vaccinations/${patientId}`)
//       .then(res => setCompletedVaccinations(res.data))
//       .catch(err => console.error(err));
//   }, [patientId]);

//   if (loading) return <p>Loading...</p>;
//   if (!patient) return <p>No patient found.</p>;

//   const birthDate = new Date(patient.dob);

//   const calculateSchedule = () => {
//     return whoVaccinationSchedule.map(vaccine => {
//       const dueDate = new Date(birthDate);
//       dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);
//       const completed = completedVaccinations.some(c => c.completedVaccination === vaccine.name);
//       return {
//         ...vaccine,
//         dueDate,
//         isOverdue: dueDate < currentDate && !completed,
//         isToday: dueDate.toDateString() === currentDate.toDateString() && !completed,
//         isCompleted: completed
//       };
//     });
//   };

//   const schedule = calculateSchedule();
//   const pendingVaccinations = schedule.filter(v => !v.isCompleted && v.dueDate <= currentDate);
//   const vaccinesDueToday = schedule.filter(v => v.isToday);

//   const handleAddVaccination = () => {
//     if (!clickedVaccine) return;
//     const payload = {
//       fatherAadhar: patient.fatherAadhar,
//       pendingVaccination: "",
//       completedVaccination: clickedVaccine
//     };
//     axios.post(`http://localhost:8080/api/vaccinations/${patientId}`, payload)
//       .then(res => {
//         setCompletedVaccinations([...completedVaccinations, res.data]);
//         setClickedVaccine(null);
//       })
//       .catch(err => console.error(err));
//   };

// const handleDeleteCompleted = async (vaccineId) => {
//   try {
//     await axios.delete(`http://localhost:8080/api/vaccinations/${vaccineId}`);
//     setCompletedVaccinations(prev => prev.filter(v => v.id !== vaccineId));
//   } catch (err) {
//     console.error("Error deleting vaccination:", err);
//   }
// };


//   return (
//     <div className="vaccination-tracker">
//       <header>
//         <h1>Vaccination Tracker</h1>
//         <p>Father Aadhaar: {patient.fatherAadhar}</p>
//         <p>Baby Name: {patient.firstName} {patient.lastName}</p>
//         <p>DOB: {birthDate.toLocaleDateString()}</p>
//       </header>

//       <section className="add-vaccination">
//         <h2>Vaccines Due Today ({currentDate.toLocaleDateString()})</h2>
//         {vaccinesDueToday.length === 0 ? <p>No vaccines due today</p> : (
//           <div className="vaccine-options">
//             {vaccinesDueToday.map(v => (
//               <div
//                 key={v.code}
//                 className={`vaccine-option ${clickedVaccine === v.name ? 'selected' : ''}`}
//                 onClick={() => setClickedVaccine(v.name)}
//               >
//                 {v.name} (Due: {v.dueDate.toLocaleDateString()})
//               </div>
//             ))}
//           </div>
//         )}
//         <button onClick={handleAddVaccination} disabled={!clickedVaccine}>
//           + Add Selected Vaccine
//         </button>
//       </section>

//       <section className="pending-vaccinations">
//         <h3>Pending Vaccinations ({pendingVaccinations.length})</h3>
//         <ul>
//           {pendingVaccinations.map(v => (
//             <li key={v.code} className={v.isOverdue ? 'overdue' : ''}>
//               {v.name} - Due: {v.dueDate.toLocaleDateString()} {v.isOverdue && "(Overdue)"}
//             </li>
//           ))}
//         </ul>
//       </section>

//       <section className="completed-vaccinations">
//         <h3>Completed Vaccinations ({completedVaccinations.length})</h3>
//         <ul>
//           {completedVaccinations.map(v => (
//             <li key={v.id}>
//               {v.completedVaccination} - Completed on {v.completedDate}
//               <button onClick={() => handleDeleteCompleted(v.id)}>×</button>
//             </li>
//           ))}
//         </ul>
//       </section>
//     </div>
//   );
// };

// export default EditVaccineInfo;



// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "./Edit_Vaccine_Info.css"; // Ensure this contains the CSS below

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

// const EditVaccineInfo = () => {
//   const { patientId } = useParams();
//   const [patient, setPatient] = useState(null);
//   const [completedVaccinations, setCompletedVaccinations] = useState([]);
//   const [clickedVaccine, setClickedVaccine] = useState(null);
//   const [currentDate, setCurrentDate] = useState(new Date());
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios.get(`http://localhost:8080/api/users/${patientId}`)
//       .then(res => {
//         setPatient(res.data);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error(err);
//         setLoading(false);
//       });

//     axios.get(`http://localhost:8080/api/vaccinations/${patientId}`)
//       .then(res => setCompletedVaccinations(res.data))
//       .catch(err => console.error(err));
//   }, [patientId]);

//   if (loading) return <p>Loading...</p>;
//   if (!patient) return <p>No patient found.</p>;

//   const birthDate = new Date(patient.dob);

//   const calculateSchedule = () => {
//     return whoVaccinationSchedule.map(vaccine => {
//       const dueDate = new Date(birthDate);
//       dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);
//       const completed = completedVaccinations.some(c => c.completedVaccination === vaccine.name);
//       return {
//         ...vaccine,
//         dueDate,
//         isOverdue: dueDate < currentDate && !completed,
//         isToday: dueDate.toDateString() === currentDate.toDateString() && !completed,
//         isCompleted: completed
//       };
//     });
//   };

//   const schedule = calculateSchedule();
//   const pendingVaccinations = schedule.filter(v => !v.isCompleted && v.dueDate <= currentDate);
//   const vaccinesDueToday = schedule.filter(v => v.isToday);

//   const handleAddVaccination = () => {
//     if (!clickedVaccine) return;
//     const payload = {
//       fatherAadhar: patient.fatherAadhar,
//       pendingVaccination: "",
//       completedVaccination: clickedVaccine
//     };
//     axios.post(`http://localhost:8080/api/vaccinations/${patientId}`, payload)
//       .then(res => {
//         setCompletedVaccinations([...completedVaccinations, res.data]);
//         setClickedVaccine(null);
//       })
//       .catch(err => console.error(err));
//   };

//   const handleDeleteCompleted = async (vaccineId) => {
//     try {
//       await axios.delete(`http://localhost:8080/api/vaccinations/${vaccineId}`);
//       setCompletedVaccinations(prev => prev.filter(v => v.id !== vaccineId));
//     } catch (err) {
//       console.error("Error deleting vaccination:", err);
//     }
//   };

//   return (
//     <div className="vaccination-tracker">
//       <header className="tracker-header">
//         <h1>Vaccination Tracker</h1>
//         <p>Father Aadhaar: {patient.fatherAadhar}</p>
//         <p>Baby Name: {patient.firstName} {patient.lastName}</p>
//         <p>DOB: {birthDate.toLocaleDateString()}</p>
//       </header>

//       <section className="add-vaccination">
//         <h2>Vaccines Due Today ({currentDate.toLocaleDateString()})</h2>
//         {vaccinesDueToday.length === 0 ? <p className="no-vaccines-today">No vaccines due today</p> : (
//           <div className="vaccine-options">
//             {vaccinesDueToday.map(v => (
//               <div
//                 key={v.code}
//                 className={`vaccine-option ${clickedVaccine === v.name ? 'selected' : ''} ${v.isToday ? 'today' : ''}`}
//                 onClick={() => setClickedVaccine(v.name)}
//               >
//                 <span className="vaccine-name">{v.name}</span>
//                 <span className="vaccine-due">Due: {v.dueDate.toLocaleDateString()}</span>
//                 {clickedVaccine === v.name && <div className="selection-indicator">✓ Selected</div>}
//               </div>
//             ))}
//           </div>
//         )}
//         <div className="input-group">
//           <button className={`add-button ${!clickedVaccine ? 'disabled' : ''}`} onClick={handleAddVaccination} disabled={!clickedVaccine}>
//             + Add Selected Vaccine
//           </button>
//         </div>
//       </section>

//       <hr className="divider" />

//       <div className="vaccination-lists">
//         <section className="pending-vaccinations">
//           <h3>Pending Vaccinations ({pendingVaccinations.length})</h3>
//           <ul className="vaccination-list">
//             {pendingVaccinations.map(v => (
//               <li key={v.code} className={`vaccine-item pending ${v.isOverdue ? 'overdue' : ''} ${v.isToday ? 'today' : ''}`}>
//                 <div className="vaccine-info">
//                   <span className="vaccine-name">{v.name}</span>
//                   <span className="due-date">Due: {v.dueDate.toLocaleDateString()}</span>
//                 </div>
//                 {v.isOverdue && <span className="overdue-badge">Overdue</span>}
//                 {v.isToday && <span className="today-badge">Today</span>}
//               </li>
//             ))}
//             {pendingVaccinations.length === 0 && <li className="empty-state">No pending vaccinations</li>}
//           </ul>
//         </section>

//         <section className="completed-vaccinations">
//           <h3>Completed Vaccinations ({completedVaccinations.length})</h3>
//           <ul className="vaccination-list">
//             {completedVaccinations.map(v => (
//               <li key={v.id} className="vaccine-item completed">
//                 <div className="vaccine-info">
//                   <span className="vaccine-name">{v.completedVaccination}</span>
//                   <span className="completion-date">Completed on {v.completedDate}</span>
//                 </div>
//                 <button className="delete-button" onClick={() => handleDeleteCompleted(v.id)}>×</button>
//               </li>
//             ))}
//             {completedVaccinations.length === 0 && <li className="empty-state">No completed vaccinations</li>}
//           </ul>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default EditVaccineInfo;










// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "./Edit_Vaccine_Info.css";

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

// const EditVaccineInfo = () => {
//   const { patientId } = useParams();
//   const [patient, setPatient] = useState(null);
//   const [completedVaccinations, setCompletedVaccinations] = useState([]);
//   const [clickedVaccine, setClickedVaccine] = useState(null);
//   const [currentDate] = useState(new Date());
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // ✅ Fetch patient details
//     axios.get(`http://localhost:8080/api/users/${patientId}`)
//       .then(res => {
//         setPatient(res.data);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error("Error fetching patient:", err);
//         setLoading(false);
//       });

//     // ✅ Corrected endpoint for vaccinations
//     axios.get(`http://localhost:8080/api/vaccinations/user/${patientId}`)
//       .then(res => setCompletedVaccinations(res.data))
//       .catch(err => console.error("Error fetching vaccinations:", err));
//   }, [patientId]);

//   if (loading) return <p>Loading...</p>;
//   if (!patient) return <p>No patient found.</p>;

//   const birthDate = new Date(patient.dob);

//   const calculateSchedule = () => {
//     return whoVaccinationSchedule.map(vaccine => {
//       const dueDate = new Date(birthDate);
//       dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);
//       const completed = completedVaccinations.some(c => c.completedVaccination === vaccine.name);
//       return {
//         ...vaccine,
//         dueDate,
//         isOverdue: dueDate < currentDate && !completed,
//         isToday: dueDate.toDateString() === currentDate.toDateString() && !completed,
//         isCompleted: completed
//       };
//     });
//   };

//   const saveVaccination = async (vaccinationData) => {
//     try {
//         // Make sure vaccinationData has the correct structure
//         const payload = {
//             vaccineName: vaccinationData.vaccineName,
//             vaccinationDate: vaccinationData.vaccinationDate,
//             user: { id: vaccinationData.userId }, // User reference
//             completed: false // This will be overridden by backend to true
//         };

//         const response = await axios.post('http://localhost:8080/api/vaccinations', payload);
//         return response.data;
//     } catch (error) {
//         console.error('Error saving vaccination:', error);
//         throw error;
//     }
// };

//   const schedule = calculateSchedule();
//   const pendingVaccinations = schedule.filter(v => !v.isCompleted && v.dueDate <= currentDate);
//   const vaccinesDueToday = schedule.filter(v => v.isToday);

//   const handleAddVaccination = () => {
//     if (!clickedVaccine) return;
//     const payload = {
//       fatherAadhar: patient.fatherAadhar,
//       pendingVaccination: "",
//       completedVaccination: clickedVaccine
//     };
//     axios.post(`http://localhost:8080/api/vaccinations/${patientId}`, payload)
//       .then(res => {
//         setCompletedVaccinations([...completedVaccinations, res.data]);
//         setClickedVaccine(null);
//       })
//       .catch(err => console.error("Error adding vaccination:", err));
//   };

//   const handleAddPending = (vaccine) => {
//   const payload = {
//     pendingVaccination: vaccine.name,
//     status: "pending"
//   };
//   axios.post(`http://localhost:8080/api/vaccinations/${patientId}`, payload)
//     .then(res => setCompletedVaccinations([...completedVaccinations, res.data]))
//     .catch(err => console.error("Error saving pending vaccine:", err));
// };


// const handleMarkCompleted = (vaccineId, vaccineName) => {
//   const payload = {
//     completedVaccination: vaccineName,
//     status: "completed"
//   };
//   axios.put(`http://localhost:8080/api/vaccinations/${vaccineId}`, payload)
//     .then(res => {
//       setCompletedVaccinations(prev => prev.map(v => v.id === vaccineId ? res.data : v));
//     })
//     .catch(err => console.error("Error updating vaccine:", err));
// };


//   const handleDeleteCompleted = async (vaccineId) => {
//     try {
//       await axios.delete(`http://localhost:8080/api/vaccinations/${vaccineId}`);
//       setCompletedVaccinations(prev => prev.filter(v => v.id !== vaccineId));
//     } catch (err) {
//       console.error("Error deleting vaccination:", err);
//     }
//   };

//   return (
//     <div className="vaccination-tracker">
//       <header className="tracker-header">
//         <h1>Vaccination Tracker</h1>
//         <p>Father Aadhaar: {patient.fatherAadhar}</p>
//         <p>Baby Name: {patient.firstName} {patient.lastName}</p>
//         <p>DOB: {birthDate.toLocaleDateString()}</p>
//       </header>

//       <section className="add-vaccination">
//         <h2>Vaccines Due Today ({currentDate.toLocaleDateString()})</h2>
//         {vaccinesDueToday.length === 0 ? (
//           <p className="no-vaccines-today">No vaccines due today</p>
//         ) : (
//           <div className="vaccine-options">
//             {vaccinesDueToday.map(v => (
//               <div
//                 key={v.code}
//                 className={`vaccine-option ${clickedVaccine === v.name ? "selected" : ""} ${v.isToday ? "today" : ""}`}
//                 onClick={() => setClickedVaccine(v.name)}
//               >
//                 <span className="vaccine-name">{v.name}</span>
//                 <span className="vaccine-due">Due: {v.dueDate.toLocaleDateString()}</span>
//                 {clickedVaccine === v.name && <div className="selection-indicator">✓ Selected</div>}
//               </div>
//             ))}
//           </div>
//         )}
//         <div className="input-group">
//           <button
//             className={`add-button ${!clickedVaccine ? "disabled" : ""}`}
//             onClick={handleAddVaccination}
//             disabled={!clickedVaccine}
//           >
//             + Add Selected Vaccine
//           </button>
//         </div>
//       </section>

//       <hr className="divider" />

//       <div className="vaccination-lists">
//         <section className="pending-vaccinations">
//           <h3>Pending Vaccinations ({pendingVaccinations.length})</h3>
//           <ul className="vaccination-list">
//             {pendingVaccinations.map(v => (
//               <li key={v.code} className={`vaccine-item pending ${v.isOverdue ? "overdue" : ""} ${v.isToday ? "today" : ""}`}>
//                 <div className="vaccine-info">
//                   <span className="vaccine-name">{v.name}</span>
//                   <span className="due-date">Due: {v.dueDate.toLocaleDateString()}</span>
//                 </div>
//                 {v.isOverdue && <span className="overdue-badge">Overdue</span>}
//                 {v.isToday && <span className="today-badge">Today</span>}
//               </li>
//             ))}
//             {pendingVaccinations.length === 0 && <li className="empty-state">No pending vaccinations</li>}
//           </ul>
//         </section>

//         <section className="completed-vaccinations">
//           <h3>Completed Vaccinations ({completedVaccinations.length})</h3>
//           <ul className="vaccination-list">
//             {completedVaccinations.map(v => (
//               <li key={v.id} className="vaccine-item completed">
//                 <div className="vaccine-info">
//                   <span className="vaccine-name">{v.completedVaccination}</span>
//                   <span className="completion-date">Completed on {v.completedDate}</span>
//                 </div>
//                 <button className="delete-button" onClick={() => handleDeleteCompleted(v.id)}>×</button>
//               </li>
//             ))}
//             {completedVaccinations.length === 0 && <li className="empty-state">No completed vaccinations</li>}
//           </ul>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default EditVaccineInfo;











// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "./Edit_Vaccine_Info.css";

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

// const EditVaccineInfo = () => {
//   const { patientId } = useParams();
//   const [patient, setPatient] = useState(null);
//   const [completedVaccinations, setCompletedVaccinations] = useState([]);
//   const [clickedVaccine, setClickedVaccine] = useState(null);
//   const [currentDate] = useState(new Date());
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // ✅ Fetch patient details
//     axios.get(`http://localhost:8080/api/users/${patientId}`)
//       .then(res => {
//         setPatient(res.data);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error("Error fetching patient:", err);
//         setLoading(false);
//       });

//     // ✅ Fetch completed vaccinations - CORRECTED ENDPOINT
//     fetchCompletedVaccinations();
//   }, [patientId]);

//   const fetchCompletedVaccinations = () => {
//     axios.get(`http://localhost:8080/api/vaccinations/user/${patientId}`)
//       .then(res => setCompletedVaccinations(res.data))
//       .catch(err => console.error("Error fetching vaccinations:", err));
//   };

//   if (loading) return <p>Loading...</p>;
//   if (!patient) return <p>No patient found.</p>;

//   const birthDate = new Date(patient.dob);

//   const calculateSchedule = () => {
//     return whoVaccinationSchedule.map(vaccine => {
//       const dueDate = new Date(birthDate);
//       dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);
      
//       // ✅ CORRECTED: Check if vaccine is completed using vaccineName field
//       const completed = completedVaccinations.some(c => 
//         c.vaccineName === vaccine.name || c.vaccineName === vaccine.code
//       );
      
//       return {
//         ...vaccine,
//         dueDate,
//         isOverdue: dueDate < currentDate && !completed,
//         isToday: dueDate.toDateString() === currentDate.toDateString() && !completed,
//         isCompleted: completed
//       };
//     });
//   };

// // CORRECTED: Save vaccination with fatherAadhar
// const handleAddVaccination = () => {
//     if (!clickedVaccine) return;
    
//     const payload = {
//         vaccineName: clickedVaccine,
//         vaccinationDate: new Date().toISOString().split('T')[0],
//         user: { 
//             id: parseInt(patientId) 
//         },
//         fatherAadhar: patient.fatherAadhar, // Add fatherAadhar to payload
//         completed: true
//     };

//     console.log("Saving vaccination:", payload);

//     axios.post('http://localhost:8080/api/vaccinations', payload)
//         .then(res => {
//             console.log("Vaccination saved successfully:", res.data);
//             fetchCompletedVaccinations();
//             setClickedVaccine(null);
//         })
//         .catch(err => {
//             console.error("Error adding vaccination:", err);
//             if (err.response) {
//                 console.error("Response error:", err.response.data);
//             }
//         });
// };

//   //  CORRECTED: Delete vaccination
//   const handleDeleteCompleted = async (vaccineId) => {
//     try {
//       axios.get(`http://localhost:8080/api/vaccinations/user/${userId}`)
//   .then(response => {
//       // default to empty array if no data
//       const completedVaccinations = response.data || [];
//       setCompletedVaccinations(completedVaccinations);
//   })
//   .catch(error => console.error("Error fetching vaccinations:", error));

//     } catch (err) {
//       console.error("Error deleting vaccination:", err);
//     }
//   };

//   const schedule = calculateSchedule();
//   const pendingVaccinations = schedule.filter(v => !v.isCompleted && v.dueDate <= currentDate);
//   const vaccinesDueToday = schedule.filter(v => v.isToday);

//   return (
//     <div className="vaccination-tracker">
//       <header className="tracker-header">
//         <h1>Vaccination Tracker</h1>
//         <p>Father Aadhaar: {patient.fatherAadhar}</p>
//         <p>Baby Name: {patient.firstName} {patient.lastName}</p>
//         <p>DOB: {birthDate.toLocaleDateString()}</p>
//       </header>

//       <section className="add-vaccination">
//         <h2>Vaccines Due Today ({currentDate.toLocaleDateString()})</h2>
//         {vaccinesDueToday.length === 0 ? (
//           <p className="no-vaccines-today">No vaccines due today</p>
//         ) : (
//           <div className="vaccine-options">
//             {vaccinesDueToday.map(v => (
//               <div
//                 key={v.code}
//                 className={`vaccine-option ${clickedVaccine === v.name ? "selected" : ""} ${v.isToday ? "today" : ""}`}
//                 onClick={() => setClickedVaccine(v.name)}
//               >
//                 <span className="vaccine-name">{v.name}</span>
//                 <span className="vaccine-due">Due: {v.dueDate.toLocaleDateString()}</span>
//                 {clickedVaccine === v.name && <div className="selection-indicator">✓ Selected</div>}
//               </div>
//             ))}
//           </div>
//         )}
//         <div className="input-group">
//           <button
//             className={`add-button ${!clickedVaccine ? "disabled" : ""}`}
//             onClick={handleAddVaccination}
//             disabled={!clickedVaccine}
//           >
//             + Add Selected Vaccine
//           </button>
//         </div>
//       </section>

//       <hr className="divider" />

//       <div className="vaccination-lists">
//         <section className="pending-vaccinations">
//           <h3>Pending Vaccinations ({pendingVaccinations.length})</h3>
//           <ul className="vaccination-list">
//             {pendingVaccinations.map(v => (
//               <li key={v.code} className={`vaccine-item pending ${v.isOverdue ? "overdue" : ""} ${v.isToday ? "today" : ""}`}>
//                 <div className="vaccine-info">
//                   <span className="vaccine-name">{v.name}</span>
//                   <span className="due-date">Due: {v.dueDate.toLocaleDateString()}</span>
//                 </div>
//                 {v.isOverdue && <span className="overdue-badge">Overdue</span>}
//                 {v.isToday && <span className="today-badge">Today</span>}
//               </li>
//             ))}
//             {pendingVaccinations.length === 0 && <li className="empty-state">No pending vaccinations</li>}
//           </ul>
//         </section>

//         <section className="completed-vaccinations">
//           <h3>Completed Vaccinations ({completedVaccinations.length})</h3>
//           <ul className="vaccination-list">
//             {completedVaccinations.map(v => (
//               <li key={v.id} className="vaccine-item completed">
//                 <div className="vaccine-info">
//                   <span className="vaccine-name">{v.vaccineName}</span>
//                   <span className="completion-date">
//                     Completed on {new Date(v.vaccinationDate).toLocaleDateString()}
//                   </span>
//                 </div>
//                 <button 
//                   className="delete-button" 
//                   onClick={() => handleDeleteCompleted(v.id)}
//                   title="Delete vaccination"
//                 >
//                   ×
//                 </button>
//               </li>
//             ))}
//             {completedVaccinations.length === 0 && <li className="empty-state">No completed vaccinations</li>}
//           </ul>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default EditVaccineInfo;













// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "./Edit_Vaccine_Info.css";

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

// const EditVaccineInfo = () => {
//   const { patientId } = useParams();
//   const [patient, setPatient] = useState(null);
//   const [completedVaccinations, setCompletedVaccinations] = useState([]);
//   const [clickedVaccine, setClickedVaccine] = useState(null);
//   const [currentDate] = useState(new Date());
//   const [loading, setLoading] = useState(true);

//   // Fetch patient and vaccinations
//   useEffect(() => {
//     setLoading(true);
//     axios.get(`http://localhost:8080/api/users/${patientId}`)
//       .then(res => setPatient(res.data))
//       .catch(err => console.error("Error fetching patient:", err));

//     fetchCompletedVaccinations();
//   }, [patientId]);

//   const fetchCompletedVaccinations = () => {
//     axios.get(`http://localhost:8080/api/vaccinations/user/${patientId}`)
//       .then(res => setCompletedVaccinations(Array.isArray(res.data) ? res.data : []))
//       .catch(err => {
//         console.error("Error fetching vaccinations:", err);
//         setCompletedVaccinations([]);
//       })
//       .finally(() => setLoading(false));
//   };

//   if (loading) return <p>Loading...</p>;
//   if (!patient) return <p>No patient found.</p>;

//   const birthDate = new Date(patient.dob);

//   // Build schedule
//   const calculateSchedule = () => {
//     return whoVaccinationSchedule.map(vaccine => {
//       const dueDate = new Date(birthDate);
//       dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);

//       const completed = Array.isArray(completedVaccinations) && completedVaccinations.some(c =>
//         c.vaccineName === vaccine.name || c.vaccineName === vaccine.code
//       );

//       return {
//         ...vaccine,
//         dueDate,
//         isOverdue: dueDate < currentDate && !completed,
//         isToday: dueDate.toDateString() === currentDate.toDateString() && !completed,
//         isCompleted: completed
//       };
//     });
//   };

//   const schedule = calculateSchedule();
//   const pendingVaccinations = schedule.filter(v => !v.isCompleted && v.dueDate <= currentDate && !v.isToday);
//   const vaccinesDueToday = schedule.filter(v => v.isToday);
//   const overdueVaccinations = schedule.filter(v => v.isOverdue);
//   const completedOnly = schedule.filter(v => v.isCompleted);

//   // Add vaccination
//   const handleAddVaccination = () => {
//     if (!clickedVaccine) return;

//     const payload = {
//       vaccineName: clickedVaccine,
//       vaccinationDate: new Date().toISOString().split('T')[0],
//       user: { id: parseInt(patientId) },
//       fatherAadhar: patient.fatherAadhar,
//       completed: true
//     };

//     axios.post('http://localhost:8080/api/vaccinations', payload)
//       .then(() => {
//         fetchCompletedVaccinations();
//         setClickedVaccine(null);
//       })
//       .catch(err => console.error("Error adding vaccination:", err));
//   };

//   // Delete vaccination
//   const handleDeleteCompleted = (vaccination) => {
//     if (!vaccination || !vaccination.id) return;

//     axios.delete(`http://localhost:8080/api/vaccinations/${vaccination.id}`)
//       .then(() => fetchCompletedVaccinations())
//       .catch(err => console.error("Error deleting vaccination:", err));
//   };

//   return (
//     <div className="vaccination-tracker">
//       <header className="tracker-header">
//         <h1>Vaccination Tracker</h1>
//         <p>Father Aadhaar: {patient.fatherAadhar}</p>
//         <p>Baby Name: {patient.firstName} {patient.lastName}</p>
//         <p>DOB: {birthDate.toLocaleDateString()}</p>
//       </header>

//       <section className="add-vaccination">
//         <h2>Vaccines Due Today ({currentDate.toLocaleDateString()})</h2>
//         {vaccinesDueToday.length === 0 ? (
//           <p className="no-vaccines-today">No vaccines due today</p>
//         ) : (
//           <div className="vaccine-options">
//             {vaccinesDueToday.map(v => (
//               <div
//                 key={v.code}
//                 className={`vaccine-option ${clickedVaccine === v.name ? "selected" : ""} ${v.isToday ? "today" : ""}`}
//                 onClick={() => setClickedVaccine(v.name)}
//               >
//                 <span className="vaccine-name">{v.name}</span>
//                 <span className="vaccine-due">Due: {v.dueDate.toLocaleDateString()}</span>
//                 {clickedVaccine === v.name && <div className="selection-indicator">✓ Selected</div>}
//               </div>
//             ))}
//           </div>
//         )}
//         <div className="input-group">
//           <button
//             className={`add-button ${!clickedVaccine ? "disabled" : ""}`}
//             onClick={handleAddVaccination}
//             disabled={!clickedVaccine}
//           >
//             + Add Selected Vaccine
//           </button>
//         </div>
//       </section>

//       <hr className="divider" />

//       <div className="vaccination-lists">
//         <section className="pending-vaccinations">
//           <h3>Pending Vaccinations ({pendingVaccinations.length})</h3>
//           <ul className="vaccination-list">
//             {pendingVaccinations.map(v => (
//               <li key={v.code} className={`vaccine-item pending ${v.isOverdue ? "overdue" : ""} ${v.isToday ? "today" : ""}`}>
//                 <div className="vaccine-info">
//                   <span className="vaccine-name">{v.name}</span>
//                   <span className="due-date">Due: {v.dueDate.toLocaleDateString()}</span>
//                 </div>
//                 {v.isOverdue && <span className="overdue-badge">Overdue</span>}
//                 {v.isToday && <span className="today-badge">Today</span>}
//               </li>
//             ))}
//             {pendingVaccinations.length === 0 && <li className="empty-state">No pending vaccinations</li>}
//           </ul>
//         </section>

//         <section className="overdue-vaccinations">
//           <h3>Overdue Vaccinations ({overdueVaccinations.length})</h3>
//           <ul className="vaccination-list">
//             {overdueVaccinations.length > 0 ? overdueVaccinations.map(v => (
//               <li key={v.code} className="vaccine-item overdue">
//                 <div className="vaccine-info">
//                   <span className="vaccine-name">{v.name}</span>
//                   <span className="due-date">Due: {v.dueDate.toLocaleDateString()}</span>
//                 </div>
//                 <span className="overdue-badge">Overdue</span>
//               </li>
//             )) : <li className="empty-state">No overdue vaccinations</li>}
//           </ul>
//         </section>

//         <section className="completed-vaccinations">
//           <h3>Completed Vaccinations ({completedOnly.length})</h3>
//           <ul className="vaccination-list">
//             {completedOnly.length > 0 ? completedOnly.map(v => {
//               const completedData = completedVaccinations.find(c =>
//                 c.vaccineName === v.name || c.vaccineName === v.code
//               );
//               if (!completedData) return null;

//               return (
//                 <li key={v.code} className="vaccine-item completed">
//                   <div className="vaccine-info">
//                     <span className="vaccine-name">{v.name}</span>
//                     <span className="completion-date">
//                       Completed on {completedData.vaccinationDate?.split('T')[0]}
//                     </span>
//                   </div>
//                   <button 
//                     className="delete-button" 
//                     onClick={() => handleDeleteCompleted(completedData)}
//                     title="Delete vaccination"
//                   >
//                     ×
//                   </button>
//                 </li>
//               );
//             }) : <li className="empty-state">No completed vaccinations</li>}
//           </ul>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default EditVaccineInfo;











// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "./Edit_Vaccine_Info.css";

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

// const EditVaccineInfo = () => {
//   const { patientId } = useParams();
//   const [patient, setPatient] = useState(null);
//   const [completedVaccinations, setCompletedVaccinations] = useState([]);
//   const [clickedVaccine, setClickedVaccine] = useState(null);
//   const [currentDate] = useState(new Date());
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios.get(`http://localhost:8080/api/users/${patientId}`)
//       .then(res => {
//         setPatient(res.data);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error("Error fetching patient:", err);
//         setLoading(false);
//       });

//     fetchCompletedVaccinations();
//   }, [patientId]);

//   const fetchCompletedVaccinations = () => {
//     axios.get(`http://localhost:8080/api/vaccinations/user/${patientId}`)
//       .then(res => setCompletedVaccinations(res.data || []))
//       .catch(err => console.error("Error fetching vaccinations:", err));
//   };

//   if (loading) return <p>Loading...</p>;
//   if (!patient) return <p>No patient found.</p>;

//   const birthDate = new Date(patient.dob);

//   const calculateSchedule = () => {
//     return whoVaccinationSchedule.map(vaccine => {
//       const dueDate = new Date(birthDate);
//       dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);

//       const completed = completedVaccinations.some(c =>
//         c.vaccineName === vaccine.code // ✅ always match by code
//       );

//       return {
//         ...vaccine,
//         dueDate,
//         isOverdue: dueDate < currentDate && !completed,
//         isToday: dueDate.toDateString() === currentDate.toDateString() && !completed,
//         isCompleted: completed
//       };
//     });
//   };

//   const handleAddVaccination = () => {
//     if (!clickedVaccine) return;

//     const vaccineObj = whoVaccinationSchedule.find(v => v.code === clickedVaccine || v.name === clickedVaccine);

//     const payload = {
//       vaccineName: vaccineObj.code, // ✅ save by code
//       vaccinationDate: new Date().toISOString().split("T")[0],
//       user: { id: parseInt(patientId) },
//       fatherAadhar: patient.fatherAadhar,
//       completed: true
//     };

//     axios.post("http://localhost:8080/api/vaccinations", payload)
//       .then(res => {
//         // ✅ update local state immediately
//         setCompletedVaccinations(prev => [...prev, res.data]);
//         setClickedVaccine(null);
//       })
//       .catch(err => console.error("Error adding vaccination:", err));
//   };

//   const handleDeleteCompleted = (vaccineId) => {
//     axios.delete(`http://localhost:8080/api/vaccinations/${vaccineId}`)
//       .then(() => {
//         setCompletedVaccinations(prev => prev.filter(v => v.id !== vaccineId));
//       })
//       .catch(err => console.error("Error deleting vaccination:", err));
//   };

//   const schedule = calculateSchedule();
//   const pendingVaccinations = schedule.filter(v => !v.isCompleted && v.dueDate <= currentDate);
//   const vaccinesDueToday = schedule.filter(v => v.isToday);

//   return (
//     <div className="vaccination-tracker">
//       <header className="tracker-header">
//         <h1>Vaccination Tracker</h1>
//         <p>Father Aadhaar: {patient.fatherAadhar}</p>
//         <p>Baby Name: {patient.firstName} {patient.lastName}</p>
//         <p>DOB: {birthDate.toLocaleDateString()}</p>
//       </header>

//       <section className="add-vaccination">
//         <h2>Vaccines Due Today ({currentDate.toLocaleDateString()})</h2>
//         {vaccinesDueToday.length === 0 ? (
//           <p className="no-vaccines-today">No vaccines due today</p>
//         ) : (
//           <div className="vaccine-options">
//             {vaccinesDueToday.map(v => (
//               <div
//                 key={v.code}
//                 className={`vaccine-option ${clickedVaccine === v.code ? "selected" : ""}`}
//                 onClick={() => setClickedVaccine(v.code)}
//               >
//                 <span>{v.name}</span>
//                 <span>Due: {v.dueDate.toLocaleDateString()}</span>
//                 {clickedVaccine === v.code && <span className="selection-indicator">✓ Selected</span>}
//               </div>
//             ))}
//           </div>
//         )}
//         <button onClick={handleAddVaccination} disabled={!clickedVaccine} className="add-button">
//           + Add Selected Vaccine
//         </button>
//       </section>

//       <hr className="divider" />

//       <div className="vaccination-lists">
//         <section className="pending-vaccinations">
//           <h3>Pending Vaccinations ({pendingVaccinations.length})</h3>
//           <ul>
//             {pendingVaccinations.length > 0 ? pendingVaccinations.map(v => (
//               <li key={v.code}>
//                 {v.name} - Due: {v.dueDate.toLocaleDateString()}
//                 {v.isOverdue && <span className="overdue-badge">Overdue</span>}
//               </li>
//             )) : <li>No pending vaccinations</li>}
//           </ul>
//         </section>

//         <section className="completed-vaccinations">
//           <h3>Completed Vaccinations ({completedVaccinations.length})</h3>
//           <ul>
//             {completedVaccinations.length > 0 ? completedVaccinations.map(v => {
//               const vaccineObj = whoVaccinationSchedule.find(vx => vx.code === v.vaccineName);
//               return (
//                 <li key={v.id}>
//                   {vaccineObj?.name || v.vaccineName} - Completed on {new Date(v.vaccinationDate).toLocaleDateString()}
//                   <button onClick={() => handleDeleteCompleted(v.id)}>×</button>
//                 </li>
//               );
//             }) : <li>No completed vaccinations</li>}
//           </ul>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default EditVaccineInfo;









// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "./Edit_Vaccine_Info.css";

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

// const EditVaccineInfo = () => {
//   const { patientId } = useParams();
//   const [patient, setPatient] = useState(null);
//   const [completedVaccinations, setCompletedVaccinations] = useState([]);
//   const [clickedVaccine, setClickedVaccine] = useState(null);
//   const [currentDate] = useState(new Date());
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios.get(`http://localhost:8080/api/users/${patientId}`)
//       .then(res => {
//         setPatient(res.data);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error("Error fetching patient:", err);
//         setLoading(false);
//       });

//     fetchCompletedVaccinations();
//   }, [patientId]);

//   const fetchCompletedVaccinations = () => {
//     axios.get(`http://localhost:8080/api/vaccinations/user/${patientId}`)
//       .then(res => setCompletedVaccinations(res.data || []))
//       .catch(err => console.error("Error fetching vaccinations:", err));
//   };

//   if (loading) return <p>Loading...</p>;
//   if (!patient) return <p>No patient found.</p>;

//   const birthDate = new Date(patient.dob);

//   const calculateSchedule = () => {
//     return whoVaccinationSchedule.map(vaccine => {
//       const dueDate = new Date(birthDate);
//       dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);

//       const completed = completedVaccinations.some(c =>
//         c.vaccineName === vaccine.code
//       );

//       return {
//         ...vaccine,
//         dueDate,
//         isOverdue: dueDate < currentDate && !completed,
//         isToday: dueDate.toDateString() === currentDate.toDateString() && !completed,
//         isCompleted: completed
//       };
//     });
//   };

//   const handleAddVaccination = () => {
//     if (!clickedVaccine) return;

//     const vaccineObj = whoVaccinationSchedule.find(v => v.code === clickedVaccine || v.name === clickedVaccine);

//     const payload = {
//       vaccineName: vaccineObj.code,
//       vaccinationDate: new Date().toISOString().split("T")[0],
//       user: { id: parseInt(patientId) },
//       fatherAadhar: patient.fatherAadhar,
//       completed: true
//     };

//     axios.post("http://localhost:8080/api/vaccinations", payload)
//       .then(res => {
//         setCompletedVaccinations(prev => [...prev, res.data]);
//         setClickedVaccine(null);
//       })
//       .catch(err => console.error("Error adding vaccination:", err));
//   };

//   const handleDeleteCompleted = (vaccineId) => {
//     axios.delete(`http://localhost:8080/api/vaccinations/${vaccineId}`)
//       .then(() => {
//         setCompletedVaccinations(prev => prev.filter(v => v.id !== vaccineId));
//       })
//       .catch(err => console.error("Error deleting vaccination:", err));
//   };

//   const schedule = calculateSchedule();
//   const pendingVaccinations = schedule.filter(v => !v.isCompleted && v.dueDate <= currentDate);
//   const vaccinesDueToday = schedule.filter(v => v.isToday);
//   const overdueVaccinations = schedule.filter(v => v.isOverdue);

//   return (
//     <div className="vaccination-tracker">
//       <header className="tracker-header">
//         <h1>Vaccination Tracker</h1>
//         <p>Father Aadhaar: {patient.fatherAadhar}</p>
//         <p>Baby Name: {patient.firstName} {patient.lastName}</p>
//         <p>DOB: {birthDate.toLocaleDateString()}</p>
//         <div className="date-info">
//           <p>Today: {currentDate.toLocaleDateString()}</p>
//         </div>
//       </header>

//       <section className="add-vaccination">
//         <h2>Vaccines Due Today ({currentDate.toLocaleDateString()})</h2>
//         {vaccinesDueToday.length === 0 ? (
//           <p className="no-vaccines-today">No vaccines due today</p>
//         ) : (
//           <div className="vaccine-options">
//             {vaccinesDueToday.map(v => (
//               <div
//                 key={v.code}
//                 className={`vaccine-option ${clickedVaccine === v.code ? "selected" : ""} ${v.isToday ? "today" : ""}`}
//                 onClick={() => setClickedVaccine(v.code)}
//               >
//                 <span className="vaccine-name">{v.name}</span>
//                 <span className="vaccine-due">Due: {v.dueDate.toLocaleDateString()}</span>
//                 {clickedVaccine === v.code && <span className="selection-indicator">✓ Selected</span>}
//               </div>
//             ))}
//           </div>
//         )}
//         <div className="input-group">
//           <button 
//             onClick={handleAddVaccination} 
//             disabled={!clickedVaccine} 
//             className={`add-button ${!clickedVaccine ? "disabled" : ""}`}
//           >
//             + Add Selected Vaccine
//           </button>
//         </div>
//         {clickedVaccine && <p className="selection-hint">Vaccine selected! Click the button above to add it.</p>}
//       </section>

//       <hr className="divider" />

//       <div className="vaccination-lists">
//         <section className="pending-vaccinations">
//           <h3>Pending Vaccinations ({pendingVaccinations.length})</h3>
//           {pendingVaccinations.length === 0 ? (
//             <div className="empty-state">No pending vaccinations</div>
//           ) : (
//             <ul className="vaccination-list">
//               {pendingVaccinations.map(v => (
//                 <li key={v.code} className={`vaccine-item pending ${v.isOverdue ? "overdue" : ""} ${v.isToday ? "today" : ""}`}>
//                   <div className="vaccine-info">
//                     <span className="vaccine-name">{v.name}</span>
//                     <span className="due-date">Due: {v.dueDate.toLocaleDateString()}</span>
//                   </div>
//                   <div className="vaccine-status">
//                     {v.isOverdue && <span className="overdue-badge">Overdue</span>}
//                     {v.isToday && <span className="today-badge">Today</span>}
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </section>

//         <section className="completed-vaccinations">
//           <h3>Completed Vaccinations ({completedVaccinations.length})</h3>
//           {completedVaccinations.length === 0 ? (
//             <div className="empty-state">No completed vaccinations</div>
//           ) : (
//             <ul className="vaccination-list">
//               {completedVaccinations.map(v => {
//                 const vaccineObj = whoVaccinationSchedule.find(vx => vx.code === v.vaccineName);
//                 return (
//                   <li key={v.id} className="vaccine-item completed">
//                     <div className="vaccine-info">
//                       <span className="vaccine-name">{vaccineObj?.name || v.vaccineName}</span>
//                       <span className="completion-date">Completed on {new Date(v.vaccinationDate).toLocaleDateString()}</span>
//                     </div>
//                     <button className="delete-button" onClick={() => handleDeleteCompleted(v.id)}>×</button>
//                   </li>
//                 );
//               })}
//             </ul>
//           )}
//         </section>
//       </div>
//     </div>
//   );
// };

// export default EditVaccineInfo;















// import React, { useEffect, useState, useMemo } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "./Edit_Vaccine_Info.css";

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

// const EditVaccineInfo = () => {
//   const { patientId } = useParams();
//   const [patient, setPatient] = useState(null);
//   const [completedVaccinations, setCompletedVaccinations] = useState([]);
//   const [clickedVaccine, setClickedVaccine] = useState(null);
//   const [currentDate] = useState(new Date());
//   const [loading, setLoading] = useState(true);

//   // Fetch patient and completed vaccinations on mount
// useEffect(() => {
//   const fetchData = async () => {
//     try {
//       const patientRes = await axios.get(`http://localhost:8080/api/users/${patientId}`);
//       setPatient(patientRes.data);

//       const vaccinationRes = await axios.get(`http://localhost:8080/api/vaccinations/user/${patientId}`);
//       console.log("Vaccinations from backend:", vaccinationRes.data); // <- ADD THIS
//       setCompletedVaccinations(Array.isArray(vaccinationRes.data) ? vaccinationRes.data : []);
//     } catch (err) {
//       console.error("Error fetching data:", err);
//     } finally {
//       setLoading(false);
//     }
//   };
//   fetchData();
// }, [patientId]);





// const calculateSchedule = useMemo(() => {
//   if (!patient) return [];
//   const birthDate = new Date(patient.dob);

//   // Make a set of completed vaccine codes for fast lookup
//   const completedCodes = new Set(completedVaccinations.map(v => v.vaccineName || v.name));

//   return whoVaccinationSchedule.map(vaccine => {
//     const dueDate = new Date(birthDate);
//     dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);

//     const isCompleted = completedCodes.has(vaccine.code);

//     const completedData = completedVaccinations.find(
//       v => (v.vaccineName || v.name) === vaccine.code
//     );

//     return {
//       ...vaccine,
//       dueDate,
//       isCompleted,
//       completedDate: completedData ? new Date(completedData.vaccinationDate || completedData.date) : null,
//       vaccinationId: completedData?.id,
//       isToday: !isCompleted && dueDate.toDateString() === currentDate.toDateString(),
//       isOverdue: !isCompleted && dueDate < currentDate
//     };
//   });
// }, [completedVaccinations, patient, currentDate]);





//   const handleAddVaccination = async () => {
//     if (!clickedVaccine) return;
//     const vaccineObj = whoVaccinationSchedule.find(v => v.code === clickedVaccine);
//     if (!vaccineObj) return;

//     const alreadyCompleted = completedVaccinations.some(v => v.vaccineName === vaccineObj.code);
//     if (alreadyCompleted) {
//       alert("This vaccine has already been completed!");
//       setClickedVaccine(null);
//       return;
//     }

//     const payload = {
//       vaccineName: vaccineObj.code,
//       vaccinationDate: new Date().toISOString().split("T")[0],
//       user: { id: parseInt(patientId) },
//       fatherAadhar: patient.fatherAadhar,
//       completed: true
//     };

//     try {
//       const res = await axios.post("http://localhost:8080/api/vaccinations", payload);
//       // Immediately update state to move vaccine to completed
//       setCompletedVaccinations(prev => [...prev, res.data]);
//       setClickedVaccine(null);
//     } catch (err) {
//       console.error("Error adding vaccination:", err);
//       alert("Failed to add vaccination");
//     }
//   };

//   const handleDeleteCompleted = async (vaccineId) => {
//     try {
//       await axios.delete(`http://localhost:8080/api/vaccinations/${vaccineId}`);
//       setCompletedVaccinations(prev => prev.filter(v => v.id !== vaccineId));
//     } catch (err) {
//       console.error("Error deleting vaccination:", err);
//       alert("Failed to delete vaccination");
//     }
//   };

//   if (loading) return <p>Loading...</p>;
//   if (!patient) return <p>No patient found.</p>;

//   const pendingVaccinations = calculateSchedule.filter(v => !v.isCompleted && v.dueDate < currentDate);
//   const vaccinesDueToday = calculateSchedule.filter(v => !v.isCompleted && v.dueDate.toDateString() === currentDate.toDateString());
//   const completedVaccinesList = calculateSchedule.filter(v => v.isCompleted).map(v => ({
//     id: v.vaccinationId,
//     name: v.name,
//     vaccineName: v.code,
//     vaccinationDate: v.completedDate
//   }));

//   return (
//     <div className="vaccination-tracker">
//       <header className="tracker-header">
//         <h1>Vaccination Tracker</h1>
//         <p>Father Aadhaar: {patient.fatherAadhar}</p>
//         <p>Baby Name: {patient.firstName} {patient.lastName}</p>
//         <p>DOB: {new Date(patient.dob).toLocaleDateString()}</p>
//       </header>

//       <section className="add-vaccination">
//         <h2>Vaccines Due Today ({currentDate.toLocaleDateString()})</h2>
//         {vaccinesDueToday.length === 0 ? (
//           <p>No vaccines due today</p>
//         ) : (
//           <div className="vaccine-options">
//             {vaccinesDueToday.map(v => (
//               <div
//                 key={v.code}
//                 className={`vaccine-option ${clickedVaccine === v.code ? "selected" : ""}`}
//                 onClick={() => setClickedVaccine(v.code)}
//               >
//                 <span>{v.name}</span>
//                 <span>Due: {v.dueDate.toLocaleDateString()}</span>
//               </div>
//             ))}
//           </div>
//         )}
//         <button onClick={handleAddVaccination} disabled={!clickedVaccine}>+ Add Selected Vaccine</button>
//       </section>

//       <section className="pending-vaccinations">
//         <h3>Pending Vaccinations ({pendingVaccinations.length})</h3>
//         {pendingVaccinations.length === 0 ? <p>No pending vaccines</p> :
//           <ul>{pendingVaccinations.map(v => <li key={v.code}>{v.name} - Due: {v.dueDate.toLocaleDateString()}</li>)}</ul>
//         }
//       </section>




// <section className="completed-vaccinations">
//   <h3>Completed Vaccinations ({completedVaccinations.length})</h3>
//   {completedVaccinations.length === 0 ? (
//     <p>No completed vaccines</p>
//   ) : (
//     <ul>
//       {completedVaccinations.map(v => {
//         // Convert string to Date
//         const completedDate = v.vaccinationDate ? new Date(v.vaccinationDate) : null;
//         return (
//           <li key={v.id}>
//   {v.name || v.vaccineName} - Completed on {v.date ? new Date(v.date).toLocaleDateString() : "Date not available"}
//   <button onClick={() => handleDeleteCompleted(v.id)}>×</button>
// </li>
//         );
//       })}
//     </ul>
//   )}
// </section>



//     </div>
//   );
// };

// export default EditVaccineInfo;









import React, { useEffect, useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./Edit_Vaccine_Info.css";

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

const EditVaccineInfo = () => {
  const { patientId } = useParams();
  const [patient, setPatient] = useState(null);
  const [completedVaccinations, setCompletedVaccinations] = useState([]);
  const [clickedVaccine, setClickedVaccine] = useState(null);
  const [currentDate] = useState(new Date());
  const [loading, setLoading] = useState(true);

  // Fetch patient and completed vaccinations on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const patientRes = await axios.get(`http://localhost:8080/api/users/${patientId}`);
        setPatient(patientRes.data);

        const vaccinationRes = await axios.get(`http://localhost:8080/api/vaccinations/user/${patientId}`);
        console.log("Vaccinations from backend:", vaccinationRes.data);
        setCompletedVaccinations(Array.isArray(vaccinationRes.data) ? vaccinationRes.data : []);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [patientId]);

  const calculateSchedule = useMemo(() => {
    if (!patient) return [];
    const birthDate = new Date(patient.dob);

    // Make a set of completed vaccine codes for fast lookup
    const completedCodes = new Set(completedVaccinations.map(v => v.vaccineName || v.name));

    return whoVaccinationSchedule.map(vaccine => {
      const dueDate = new Date(birthDate);
      dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);

      const isCompleted = completedCodes.has(vaccine.code);

      const completedData = completedVaccinations.find(
        v => (v.vaccineName || v.name) === vaccine.code
      );

      return {
        ...vaccine,
        dueDate,
        isCompleted,
        completedDate: completedData ? new Date(completedData.vaccinationDate || completedData.date) : null,
        vaccinationId: completedData?.id,
        isToday: !isCompleted && dueDate.toDateString() === currentDate.toDateString(),
        isOverdue: !isCompleted && dueDate < currentDate
      };
    });
  }, [completedVaccinations, patient, currentDate]);

  const handleAddVaccination = async () => {
    if (!clickedVaccine) return;
    const vaccineObj = whoVaccinationSchedule.find(v => v.code === clickedVaccine);
    if (!vaccineObj) return;

    const alreadyCompleted = completedVaccinations.some(v => v.vaccineName === vaccineObj.code);
    if (alreadyCompleted) {
      alert("This vaccine has already been completed!");
      setClickedVaccine(null);
      return;
    }

    const payload = {
      vaccineName: vaccineObj.code,
      vaccinationDate: new Date().toISOString().split("T")[0],
      user: { id: parseInt(patientId) },
      fatherAadhar: patient.fatherAadhar,
      completed: true
    };

    try {
      const res = await axios.post("http://localhost:8080/api/vaccinations", payload);
      // Immediately update state to move vaccine to completed
      setCompletedVaccinations(prev => [...prev, res.data]);
      setClickedVaccine(null);
    } catch (err) {
      console.error("Error adding vaccination:", err);
      alert("Failed to add vaccination");
    }
  };

  const handleDeleteCompleted = async (vaccineId) => {
    try {
      await axios.delete(`http://localhost:8080/api/vaccinations/${vaccineId}`);
      setCompletedVaccinations(prev => prev.filter(v => v.id !== vaccineId));
    } catch (err) {
      console.error("Error deleting vaccination:", err);
      alert("Failed to delete vaccination");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!patient) return <p>No patient found.</p>;

  const pendingVaccinations = calculateSchedule.filter(v => !v.isCompleted && v.dueDate < currentDate);
  const vaccinesDueToday = calculateSchedule.filter(v => !v.isCompleted && v.dueDate.toDateString() === currentDate.toDateString());
  const completedVaccinesList = calculateSchedule.filter(v => v.isCompleted).map(v => ({
    id: v.vaccinationId,
    name: v.name,
    vaccineName: v.code,
    vaccinationDate: v.completedDate
  }));

  return (
    <div className="vaccination-tracker">
      <header className="tracker-header">
        <h1>Vaccination Tracker</h1>
        <p>Father Aadhaar: {patient.fatherAadhar}</p>
        <p>Baby Name: {patient.firstName} {patient.lastName}</p>
        <p>DOB: {new Date(patient.dob).toLocaleDateString()}</p>
      </header>

      <section className="add-vaccination">
        <h2>Vaccines Due Today ({currentDate.toLocaleDateString()})</h2>
        {vaccinesDueToday.length === 0 ? (
          <p className="no-vaccines-today">No vaccines due today</p>
        ) : (
          <div className="vaccine-options">
            {vaccinesDueToday.map(v => (
              <div
                key={v.code}
                className={`vaccine-option ${clickedVaccine === v.code ? "selected" : ""} ${v.isToday ? "today" : ""}`}
                onClick={() => setClickedVaccine(v.code)}
              >
                <span className="vaccine-name">{v.name}</span>
                <span className="vaccine-due">Due: {v.dueDate.toLocaleDateString()}</span>
                {clickedVaccine === v.code && (
                  <span className="selection-indicator">Selected</span>
                )}
              </div>
            ))}
          </div>
        )}
        
        <div className="input-group">
          <button 
            className={`add-button ${!clickedVaccine ? "disabled" : ""}`}
            onClick={handleAddVaccination} 
            disabled={!clickedVaccine}
          >
            <span className="button-icon">💉</span>
            Add Selected Vaccine
            <span className="button-arrow">→</span>
          </button>
        </div>
        
        {clickedVaccine && (
          <p className="selection-hint">
            Ready to add {whoVaccinationSchedule.find(v => v.code === clickedVaccine)?.name}
          </p>
        )}
      </section>

      {/* Horizontal layout for pending and completed sections */}
      <div className="vaccination-lists-horizontal">
        <section className="pending-vaccinations">
          <h3>Pending Vaccinations ({pendingVaccinations.length})</h3>
          {pendingVaccinations.length === 0 ? (
            <p className="empty-state">No pending vaccines</p>
          ) : (
            <ul className="vaccination-list">
              {pendingVaccinations.map(v => (
                <li 
                  key={v.code} 
                  className={`vaccine-item pending ${v.isOverdue ? "overdue" : ""} ${v.isToday ? "today" : ""}`}
                >
                  <div className="vaccine-info">
                    <span className="vaccine-name">{v.name}</span>
                    <span className="due-date">Due: {v.dueDate.toLocaleDateString()}</span>
                  </div>
                  <div className="vaccine-status">
                    {v.isOverdue && <span className="status-overdue">OVERDUE</span>}
                    {v.isToday && <span className="status-today">DUE TODAY</span>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="completed-vaccinations">
          <h3>Completed Vaccinations ({completedVaccinations.length})</h3>
          {completedVaccinations.length === 0 ? (
            <p className="empty-state">No completed vaccines</p>
          ) : (
            <ul className="vaccination-list">
              {completedVaccinations.map(v => {
                const completedDate = v.vaccinationDate ? new Date(v.vaccinationDate) : null;
                return (
                  <li key={v.id} className="vaccine-item completed">
                    <div className="vaccine-info">
                      <span className="vaccine-name">{v.name || v.vaccineName}</span>
                      <span className="completion-date">
                        Completed on {completedDate ? completedDate.toLocaleDateString() : "Date not available"}
                      </span>
                    </div>
                    <button 
                      className="delete-button" 
                      onClick={() => handleDeleteCompleted(v.id)}
                      title="Delete this vaccination record"
                    >
                      ×
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

export default EditVaccineInfo;