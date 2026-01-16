// import React, { useEffect } from 'react';

// function Dashboard() {
//   useEffect(() => {
//     // This part is crucial for Tailwind CSS and Feather Icons to work as in the original HTML.
//     // In a real React project, you'd typically set up Tailwind via a build process (e.g., PostCSS)
//     // and use an icon library component (e.g., react-feather) instead of these direct script injections.
//     // However, to precisely replicate the original HTML behavior in a single JSX, this approach is used.

//     // Load Tailwind CSS CDN
//     if (!document.getElementById('tailwind-cdn')) {
//       const script = document.createElement('script');
//       script.id = 'tailwind-cdn';
//       script.src = 'https://cdn.tailwindcss.com';
//       document.head.appendChild(script);
//     }

//     // Load AOS (Animate On Scroll) library
//     const loadAOS = () => {
//       if (!window.AOS) {
//         const script = document.createElement('script');
//         script.src = 'https://unpkg.com/aos@2.3.1/dist/aos.js';
//         script.onload = () => {
//           window.AOS.init({ duration: 800, once: true });
//         };
//         document.body.appendChild(script);
//         const link = document.createElement('link');
//         link.href = 'https://unpkg.com/aos@2.3.1/dist/aos.css';
//         link.rel = 'stylesheet';
//         document.head.appendChild(link);
//       } else {
//         window.AOS.init({ duration: 800, once: true });
//       }
//     };

//     // Load Feather Icons library
//     const loadFeatherIcons = () => {
//       if (!window.feather) {
//         const script = document.createElement('script');
//         script.src = 'https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js';
//         script.onload = () => {
//           window.feather.replace(); // Replace all `data-feather` attributes with SVG icons
//         };
//         document.body.appendChild(script);
//       } else {
//         window.feather.replace();
//       }
//     };

//     loadAOS();
//     loadFeatherIcons();

//     // Inject custom styles if not already present
//     if (!document.getElementById('custom-dashboard-styles')) {
//       const style = document.createElement('style');
//       style.id = 'custom-dashboard-styles';
//       style.innerHTML = `
//         .sidebar { transition: all 0.3s ease; }
//         .card-hover:hover {
//             transform: translateY(-5px);
//             box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//         }
//         .transition-smooth { transition: all 0.3s ease; }
//         body { font-family: 'Inter', sans-serif; }
//         @import url('https://rsms.me/inter/inter.css');
//       `;
//       document.head.appendChild(style);
//     }
//   }, []); // Empty dependency array ensures this runs once on mount

//   return (
//     <div className="flex h-screen bg-gray-50">
//       {/* Sidebar */}
//       <div className="sidebar bg-white w-64 shadow-sm flex-shrink-0">
//         <div className="p-4 border-b border-gray-200">
//           <div className="flex items-center">
//             <i data-feather="shield" className="text-blue-600 h-8 w-8"></i>
//             <span className="ml-2 text-xl font-bold text-blue-600">VaxCare</span>
//           </div>
//         </div>
//         <nav className="p-4">
//           <div className="mb-8">
//             <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Main</h3>
//             <ul>
//               <li className="mb-2">
//                 <a href="dashboard.html" className="flex items-center p-2 text-blue-600 rounded-lg bg-blue-50">
//                   <i data-feather="home" className="w-5 h-5"></i>
//                   <span className="ml-3">Dashboard</span>
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="patients.html" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
//                   <i data-feather="users" className="w-5 h-5"></i>
//                   <span className="ml-3">Patients</span>
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="vaccines.html" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
//                   <i data-feather="activity" className="w-5 h-5"></i>
//                   <span className="ml-3">Vaccines</span>
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="appointments.html" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
//                   <i data-feather="calendar" className="w-5 h-5"></i>
//                   <span className="ml-3">Appointments</span>
//                 </a>
//               </li>
//             </ul>
//           </div>
//           <div>
//             <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Reports</h3>
//             <ul>
//               <li className="mb-2">
//                 <a href="reports.html" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
//                   <i data-feather="bar-chart-2" className="w-5 h-5"></i>
//                   <span className="ml-3">Reports</span>
//                 </a>
//               </li>
//               <li className="mb-2">
//                 <a href="analytics.html" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
//                   <i data-feather="pie-chart" className="w-5 h-5"></i>
//                   <span className="ml-3">Analytics</span>
//                 </a>
//               </li>
//             </ul>
//           </div>
//         </nav>
//       </div>

//       {/* Main Content */}
//       <div className="flex-1 overflow-auto">
//         {/* Top Navigation */}
//         <header className="bg-white shadow-sm">
//           <div className="px-4 py-4 flex justify-between items-center">
//             <div className="flex items-center">
//               <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
//             </div>
//             <div className="flex items-center space-x-4">
//               <div className="relative">
//                 <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none">
//                   <i data-feather="bell"></i>
//                 </button>
//                 <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
//               </div>
//               <div className="flex items-center">
//                 <img className="h-8 w-8 rounded-full" src="http://static.photos/people/200x200/3" alt="User profile" />
//                 <span className="ml-2 text-sm font-medium text-gray-700">Dr. Sarah Johnson</span>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Main Dashboard Content Area */}
//         <main className="p-6">
//           {/* Stats Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//             <div className="bg-white p-6 rounded-xl shadow-sm card-hover transition-smooth" data-aos="fade-up">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-500">Total Patients</p>
//                   <p className="text-3xl font-semibold text-gray-900 mt-1">1,248</p>
//                   <p className="text-sm text-green-600 mt-1">+12% from last month</p>
//                 </div>
//                 <div className="p-3 rounded-full bg-blue-100 text-blue-600">
//                   <i data-feather="users"></i>
//                 </div>
//               </div>
//             </div>
//             <div className="bg-white p-6 rounded-xl shadow-sm card-hover transition-smooth" data-aos="fade-up" data-aos-delay="100">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-500">Vaccinations Today</p>
//                   <p className="text-3xl font-semibold text-gray-900 mt-1">42</p>
//                   <p className="text-sm text-green-600 mt-1">+3 from yesterday</p>
//                 </div>
//                 <div className="p-3 rounded-full bg-green-100 text-green-600">
//                   <i data-feather="activity"></i>
//                 </div>
//               </div>
//             </div>
//             <div className="bg-white p-6 rounded-xl shadow-sm card-hover transition-smooth" data-aos="fade-up" data-aos-delay="200">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-500">Upcoming Appointments</p>
//                   <p className="text-3xl font-semibold text-gray-900 mt-1">28</p>
//                   <p className="text-sm text-red-600 mt-1">-2 from yesterday</p>
//                 </div>
//                 <div className="p-3 rounded-full bg-purple-100 text-purple-600">
//                   <i data-feather="calendar"></i>
//                 </div>
//               </div>
//             </div>
//             <div className="bg-white p-6 rounded-xl shadow-sm card-hover transition-smooth" data-aos="fade-up" data-aos-delay="300">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-500">Vaccine Inventory</p>
//                   <p className="text-3xl font-semibold text-gray-900 mt-1">1,542</p>
//                   <p className="text-sm text-yellow-600 mt-1">5 expiring soon</p>
//                 </div>
//                 <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
//                   <i data-feather="package"></i>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Charts Row - Blank Boxes */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
//             {/* Vaccination Chart Placeholder */}
//             <div className="bg-white p-6 rounded-xl shadow-sm" data-aos="fade-up">
//               <div className="flex justify-between items-center mb-4">
//                 <h2 className="text-lg font-semibold text-gray-900">Vaccination Trends</h2>
//                 <div className="flex space-x-2">
//                   <button className="px-3 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">Monthly</button>
//                   <button className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">Weekly</button>
//                 </div>
//               </div>
//               <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
//                 <p>Chart Placeholder</p>
//               </div>
//             </div>

//             {/* Vaccine Distribution Placeholder */}
//             <div className="bg-white p-6 rounded-xl shadow-sm" data-aos="fade-up" data-aos-delay="100">
//               <h2 className="text-lg font-semibold text-gray-900 mb-4">Vaccine Distribution</h2>
//               <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
//                 <p>Chart Placeholder</p>
//               </div>
//             </div>
//           </div>

//           {/* Recent Activity */}
//           <div className="bg-white rounded-xl shadow-sm overflow-hidden" data-aos="fade-up">
//             <div className="px-6 py-4 border-b border-gray-200">
//               <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
//             </div>
//             <div className="divide-y divide-gray-200">
//               <div className="px-6 py-4 flex items-start">
//                 <div className="flex-shrink-0">
//                   <img className="h-10 w-10 rounded-full" src="http://static.photos/people/200x200/4" alt="Patient" />
//                 </div>
//                 <div className="ml-4">
//                   <p className="text-sm font-medium text-gray-900">Emma Wilson</p>
//                   <p className="text-sm text-gray-500">Received Influenza vaccine</p>
//                   <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
//                 </div>
//               </div>
//               <div className="px-6 py-4 flex items-start">
//                 <div className="flex-shrink-0">
//                   <img className="h-10 w-10 rounded-full" src="http://static.photos/people/200x200/5" alt="Patient" />
//                 </div>
//                 <div className="ml-4">
//                   <p className="text-sm font-medium text-gray-900">James Rodriguez</p>
//                   <p className="text-sm text-gray-500">Scheduled for HPV vaccine</p>
//                   <p className="text-xs text-gray-400 mt-1">4 hours ago</p>
//                 </div>
//               </div>
//               <div className="px-6 py-4 flex items-start">
//                 <div className="flex-shrink-0">
//                   <img className="h-10 w-10 rounded-full" src="http://static.photos/people/200x200/6" alt="Patient" />
//                 </div>
//                 <div className="ml-4">
//                   <p className="text-sm font-medium text-gray-900">Sophia Chen</p>
//                   <p className="text-sm text-gray-500">Missed MMR vaccine appointment</p>
//                   <p className="text-xs text-gray-400 mt-1">1 day ago</p>
//                 </div>
//               </div>
//             </div>
//             <div className="px-6 py-4 border-t border-gray-200 text-center">
//               <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-700">View all activity</a>
//             </div>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;





// import React, { useState, useEffect } from 'react';
// import { Helmet } from 'react-helmet'; // Import Helmet

// function Dashboard() {
//   // --- STATE MANAGEMENT ---
//   const [userProfile, setUserProfile] = useState({
//     firstName: 'Dr. Sarah',
//     lastName: 'Johnson',
//     email: 's.johnson@vaxcare.com',
//     phone: '123-456-7890',
//     address: '123 Health St, Medville, USA',
//     avatarUrl: 'https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg'
//   });

//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [formData, setFormData] = useState(userProfile);

//   // --- EFFECTS ---
//   // This hook now only focuses on initializing the libraries once they are loaded
//   useEffect(() => {
//     // This function will be called by the scripts once they are loaded
//     window.initializeLibs = () => {
//       if (window.AOS) {
//         window.AOS.init({ duration: 800, once: true });
//       }
//       if (window.feather) {
//         window.feather.replace();
//       }
//     };
//     // Call it in case scripts are already cached and loaded
//     window.initializeLibs();
//   }, []);

//   // Re-run feather.replace() to render new icons when the modal or dropdown opens
//   useEffect(() => {
//     if (isDropdownOpen || isModalOpen) {
//       setTimeout(() => {
//         if (window.feather) {
//           window.feather.replace();
//         }
//       }, 0);
//     }
//   }, [isDropdownOpen, isModalOpen]);

//   // --- EVENT HANDLERS ---
//   const handleOpenModal = () => {
//     setFormData(userProfile);
//     setIsModalOpen(true);
//     setIsDropdownOpen(false);
//   };

//   const handleProfileSave = (e) => {
//     e.preventDefault();
//     setUserProfile(formData);
//     setIsModalOpen(false);
//   };

//   const handleInputChange = (e) => {
//     setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleAvatarChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setFormData(prev => ({ ...prev, avatarUrl: reader.result }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   return (
//     <>
//       <Helmet>
//         {/* Helmet reliably adds these to the document's <head> */}
//         <script src="https://cdn.tailwindcss.com"></script>
//         <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
//         <style>{`
//           .sidebar { transition: all 0.3s ease; }
//           .card-hover:hover {
//             transform: translateY(-5px);
//             box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//           }
//           .modal-overlay { background-color: rgba(0, 0, 0, 0.5); }
//           body { font-family: 'Inter', sans-serif; }
//           @import url('https://rsms.me/inter/inter.css');
//         `}</style>
//         {/* The 'onload' attribute is the key to initializing the libraries correctly */}
//         <script src="https://unpkg.com/aos@2.3.1/dist/aos.js" onload="window.initializeLibs()"></script>
//         <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js" onload="window.initializeLibs()"></script>
//       </Helmet>
      
//       <div className="flex h-screen bg-gray-50">
//         {/* Sidebar */}
//         <div className="sidebar bg-white w-64 shadow-sm flex-shrink-0 hidden md:block">
//           <div className="p-4 border-b border-gray-200">
//             <div className="flex items-center">
//               <i data-feather="shield" className="text-blue-600 h-8 w-8"></i>
//               <span className="ml-2 text-xl font-bold text-blue-600">VaxCare</span>
//             </div>
//           </div>
//           <nav className="p-4">
//             <div className="mb-8">
//               <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Main</h3>
//               <ul>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-blue-600 rounded-lg bg-blue-50"><i data-feather="home" className="w-5 h-5"></i><span className="ml-3">Dashboard</span></a></li>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-feather="users" className="w-5 h-5"></i><span className="ml-3">Patients</span></a></li>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-feather="activity" className="w-5 h-5"></i><span className="ml-3">Vaccines</span></a></li>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-feather="calendar" className="w-5 h-5"></i><span className="ml-3">Appointments</span></a></li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Reports</h3>
//               <ul>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-feather="bar-chart-2" className="w-5 h-5"></i><span className="ml-3">Reports</span></a></li>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-feather="pie-chart" className="w-5 h-5"></i><span className="ml-3">Analytics</span></a></li>
//               </ul>
//             </div>
//           </nav>
//         </div>

//         {/* Main Content */}
//         <div className="flex-1 overflow-auto">
//           {/* Top Navigation */}
//           <header className="bg-white shadow-sm">
//             <div className="px-4 py-4 flex justify-between items-center">
//               <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
//               <div className="flex items-center space-x-4">
//                 <div className="relative">
//                   <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none"><i data-feather="bell"></i></button>
//                   <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
//                 </div>
//                 {/* --- CLICKABLE PROFILE SECTION --- */}
//                 <div className="relative">
//                   <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center focus:outline-none">
//                     <img className="h-8 w-8 rounded-full object-cover" src={userProfile.avatarUrl} alt="User profile" />
//                     <span className="ml-2 text-sm font-medium text-gray-700">{userProfile.firstName} {userProfile.lastName}</span>
//                   </button>
//                   {/* --- PROFILE DROPDOWN --- */}
//                   {isDropdownOpen && (
//                     <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
//                       <a href="#" onClick={handleOpenModal} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                         <i data-feather="edit-2" className="w-4 h-4 mr-2"></i>Edit Profile
//                       </a>
//                       <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                         <i data-feather="log-out" className="w-4 h-4 mr-2"></i>Logout
//                       </a>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </header>

//           {/* Main Dashboard Content Area */}
//           <main className="p-6">
//             {/* Stats Cards and other content... */}
//           </main>
//         </div>
//       </div>

//       {/* --- EDIT PROFILE MODAL --- */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-30 flex items-center justify-center modal-overlay">
//           <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md m-4" data-aos="fade-up">
//             <div className="flex justify-between items-center border-b pb-3 mb-4">
//               <h3 className="text-xl font-semibold">Edit Profile</h3>
//               <button onClick={() => setIsModalOpen(false)} className="p-1 hover:bg-gray-200 rounded-full">
//                 <i data-feather="x" className="w-5 h-5"></i>
//               </button>
//             </div>
//             <form onSubmit={handleProfileSave}>
//               <div className="flex items-center space-x-4 mb-6">
//                 <img src={formData.avatarUrl} alt="Avatar preview" className="h-20 w-20 rounded-full object-cover" />
//                 <div>
//                   <label htmlFor="avatar-upload" className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-600">
//                     Change Photo
//                   </label>
//                   <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div><label className="block text-sm font-medium text-gray-700 mb-1">First Name</label><input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm" /></div>
//                 <div><label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label><input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm" /></div>
//                 <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Email</label><input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm" /></div>
//                 <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Phone</label><input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm" /></div>
//                 <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Address</label><textarea name="address" value={formData.address} onChange={handleInputChange} rows="3" className="w-full border-gray-300 rounded-md shadow-sm"></textarea></div>
//               </div>
//               <div className="flex justify-end space-x-3 mt-6 border-t pt-4">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
//                 <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save Changes</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default Dashboard;



// import React, { useState, useEffect } from 'react';
// import { Helmet } from 'react-helmet'; // You may need to install this: npm install react-helmet



// function Dashboard() {
//   // --- STATE MANAGEMENT ---
//   const [userProfile, setUserProfile] = useState({
//     firstName: 'Dr. Sarah',
//     lastName: 'Johnson',
//     email: 's.johnson@vaxcare.com',
//     phone: '123-456-7890',
//     address: '123 Health St, Medville, USA',
//     avatarUrl: 'https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg'
//   });

//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [formData, setFormData] = useState(userProfile);

//   // --- EFFECTS ---
//   useEffect(() => {
//     // This function initializes libraries after they are loaded via Helmet
//     window.initializeLibs = () => {
//       if (window.AOS) {
//         window.AOS.init({ duration: 800, once: true });
//       }
//       if (window.feather) {
//         window.feather.replace();
//       }
//     };
//     window.initializeLibs(); // Call it in case scripts are already cached
//   }, []);

//   useEffect(() => {
//     // Re-run feather.replace() to render new icons when modal/dropdown appears
//     if (isDropdownOpen || isModalOpen) {
//       setTimeout(() => {
//         if (window.feather) window.feather.replace();
//       }, 0);
//     }
//   }, [isDropdownOpen, isModalOpen]);

//   // --- EVENT HANDLERS ---
//   const handleOpenModal = () => {
//     setFormData(userProfile);
//     setIsModalOpen(true);
//     setIsDropdownOpen(false);
//   };

//   const handleProfileSave = (e) => {
//     e.preventDefault();
//     setUserProfile(formData);
//     setIsModalOpen(false);
//   };

//   const handleInputChange = (e) => {
//     setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleAvatarChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setFormData(prev => ({ ...prev, avatarUrl: reader.result }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   return (
//     <>
//       <Helmet>
//         {/* Helmet reliably adds these to the document's <head> */}
//         <title>Dashboard | VaxCare</title>
//         <script src="https://cdn.tailwindcss.com"></script>
//         <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
//         <style>{`
//           .sidebar { transition: all 0.3s ease; }
//           .card-hover:hover {
//             transform: translateY(-5px);
//             box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
//           }
//           .modal-overlay { background-color: rgba(0, 0, 0, 0.5); }
//           body { font-family: 'Inter', sans-serif; }
//           @import url('https://rsms.me/inter/inter.css');
//         `}</style>
//         <script src="https://unpkg.com/aos@2.3.1/dist/aos.js" onload="window.initializeLibs()"></script>
//         <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js" onload="window.initializeLibs()"></script>
//       </Helmet>
      
//       <div className="flex h-screen bg-gray-50">
//         {/* Sidebar */}
//         <div className="sidebar bg-white w-64 shadow-sm flex-shrink-0 hidden md:block">
//           <div className="p-4 border-b border-gray-200">
//             <div className="flex items-center">
//               <i data-feather="shield" className="text-blue-600 h-8 w-8"></i>
//               <span className="ml-2 text-xl font-bold text-blue-600">VaxCare</span>
//             </div>
//           </div>
//           <nav className="p-4">
//             <div className="mb-8">
//               <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Main</h3>
//               <ul>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-blue-600 rounded-lg bg-blue-50"><i data-feather="home" className="w-5 h-5"></i><span className="ml-3">Dashboard</span></a></li>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-feather="users" className="w-5 h-5"></i><span className="ml-3">Patients</span></a></li>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-feather="activity" className="w-5 h-5"></i><span className="ml-3">Vaccines</span></a></li>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-feather="calendar" className="w-5 h-5"></i><span className="ml-3">Appointments</span></a></li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Reports</h3>
//               <ul>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-feather="bar-chart-2" className="w-5 h-5"></i><span className="ml-3">Reports</span></a></li>
//                 <li className="mb-2"><a href="#" className="flex items-center p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-feather="pie-chart" className="w-5 h-5"></i><span className="ml-3">Analytics</span></a></li>
//               </ul>
//             </div>
//           </nav>
//         </div>

//         {/* Main Content */}
//         <div className="flex-1 flex flex-col overflow-auto">
//           {/* Top Navigation */}
//           <header className="bg-white shadow-sm">
//             <div className="px-4 py-4 flex justify-between items-center">
//               <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
//               <div className="flex items-center space-x-4">
//                 <div className="relative">
//                   <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none"><i data-feather="bell"></i></button>
//                   <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
//                 </div>
//                 {/* --- CLICKABLE PROFILE SECTION --- */}
//                 <div className="relative">
//                   <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center focus:outline-none">
//                     <img className="h-8 w-8 rounded-full object-cover" src={userProfile.avatarUrl} alt="User profile" />
//                     <span className="ml-2 text-sm font-medium text-gray-700">{userProfile.firstName} {userProfile.lastName}</span>
//                   </button>
//                   {/* --- PROFILE DROPDOWN --- */}
//                   {isDropdownOpen && (
//                     <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
//                       <a href="#" onClick={handleOpenModal} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                         <i data-feather="edit-2" className="w-4 h-4 mr-2"></i>Edit Profile
//                       </a>
//                       <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                         <i data-feather="log-out" className="w-4 h-4 mr-2"></i>Logout
//                       </a>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </header>

//           {/* Main Dashboard Content Area */}
//           <main className="p-6">
//             {/* Stats Cards */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//               <div className="bg-white p-6 rounded-xl shadow-sm card-hover" data-aos="fade-up">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-medium text-gray-500">Total Patients</p>
//                     <p className="text-3xl font-semibold text-gray-900 mt-1">1,248</p>
//                     <p className="text-sm text-green-600 mt-1">+12% from last month</p>
//                   </div>
//                   <div className="p-3 rounded-full bg-blue-100 text-blue-600"><i data-feather="users"></i></div>
//                 </div>
//               </div>
//               <div className="bg-white p-6 rounded-xl shadow-sm card-hover" data-aos="fade-up" data-aos-delay="100">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-medium text-gray-500">Vaccinations Today</p>
//                     <p className="text-3xl font-semibold text-gray-900 mt-1">42</p>
//                     <p className="text-sm text-green-600 mt-1">+3 from yesterday</p>
//                   </div>
//                   <div className="p-3 rounded-full bg-green-100 text-green-600"><i data-feather="activity"></i></div>
//                 </div>
//               </div>
//               <div className="bg-white p-6 rounded-xl shadow-sm card-hover" data-aos="fade-up" data-aos-delay="200">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-medium text-gray-500">Upcoming Appointments</p>
//                     <p className="text-3xl font-semibold text-gray-900 mt-1">28</p>
//                     <p className="text-sm text-red-600 mt-1">-2 from yesterday</p>
//                   </div>
//                   <div className="p-3 rounded-full bg-purple-100 text-purple-600"><i data-feather="calendar"></i></div>
//                 </div>
//               </div>
//               <div className="bg-white p-6 rounded-xl shadow-sm card-hover" data-aos="fade-up" data-aos-delay="300">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-medium text-gray-500">Vaccine Inventory</p>
//                     <p className="text-3xl font-semibold text-gray-900 mt-1">1,542</p>
//                     <p className="text-sm text-yellow-600 mt-1">5 expiring soon</p>
//                   </div>
//                   <div className="p-3 rounded-full bg-yellow-100 text-yellow-600"><i data-feather="package"></i></div>
//                 </div>
//               </div>
//             </div>

//             {/* Chart Placeholders */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
//               <div className="bg-white p-6 rounded-xl shadow-sm" data-aos="fade-up">
//                 <h2 className="text-lg font-semibold text-gray-900 mb-4">Vaccination Trends</h2>
//                 <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400"><p>Chart Placeholder</p></div>
//               </div>
//               <div className="bg-white p-6 rounded-xl shadow-sm" data-aos="fade-up" data-aos-delay="100">
//                 <h2 className="text-lg font-semibold text-gray-900 mb-4">Vaccine Distribution</h2>
//                 <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400"><p>Chart Placeholder</p></div>
//               </div>
//             </div>

//             {/* Recent Activity */}
//             <div className="bg-white rounded-xl shadow-sm overflow-hidden" data-aos="fade-up">
//               <div className="px-6 py-4 border-b border-gray-200"><h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2></div>
//               <div className="divide-y divide-gray-200">
//                 <div className="px-6 py-4 flex items-start">
//                   <img className="h-10 w-10 rounded-full" src="http://static.photos/people/200x200/4" alt="Patient" />
//                   <div className="ml-4">
//                     <p className="text-sm font-medium text-gray-900">Emma Wilson</p>
//                     <p className="text-sm text-gray-500">Received Influenza vaccine</p>
//                     <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
//                   </div>
//                 </div>
//                 <div className="px-6 py-4 flex items-start">
//                   <img className="h-10 w-10 rounded-full" src="http://static.photos/people/200x200/5" alt="Patient" />
//                   <div className="ml-4">
//                     <p className="text-sm font-medium text-gray-900">James Rodriguez</p>
//                     <p className="text-sm text-gray-500">Scheduled for HPV vaccine</p>
//                     <p className="text-xs text-gray-400 mt-1">4 hours ago</p>
//                   </div>
//                 </div>
//               </div>
//               <div className="px-6 py-4 border-t border-gray-200 text-center"><a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-700">View all activity</a></div>
//             </div>
//           </main>
//         </div>
//       </div>

//       {/* --- EDIT PROFILE MODAL --- */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center modal-overlay">
//           <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md m-4" data-aos="fade-up">
//             <div className="flex justify-between items-center border-b pb-3 mb-4">
//               <h3 className="text-xl font-semibold">Edit Profile</h3>
//               <button onClick={() => setIsModalOpen(false)} className="p-1 hover:bg-gray-200 rounded-full">
//                 <i data-feather="x" className="w-5 h-5"></i>
//               </button>
//             </div>
//             <form onSubmit={handleProfileSave}>
//               <div className="flex items-center space-x-4 mb-6">
//                 <img src={formData.avatarUrl} alt="Avatar preview" className="h-20 w-20 rounded-full object-cover" />
//                 <div>
//                   <label htmlFor="avatar-upload" className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-600">
//                     Change Photo
//                   </label>
//                   <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div><label className="block text-sm font-medium text-gray-700 mb-1">First Name</label><input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm form-input" /></div>
//                 <div><label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label><input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm form-input" /></div>
//                 <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Email</label><input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm form-input" /></div>
//                 <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Phone</label><input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full border-gray-300 rounded-md shadow-sm form-input" /></div>
//                 <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Address</label><textarea name="address" value={formData.address} onChange={handleInputChange} rows="3" className="w-full border-gray-300 rounded-md shadow-sm form-textarea"></textarea></div>
//               </div>
//               <div className="flex justify-end space-x-3 mt-6 border-t pt-4">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
//                 <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save Changes</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default Dashboard;


// import React from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   PieChart,
//   Pie,
//   Cell,
//   Legend,
// } from "recharts";

// // Inline CSS for convenience
// const styles = {
//   container: {
//     display: "flex",
//     fontFamily: "sans-serif",
//     minHeight: "100vh",
//     background: "#f4f6fb",
//   },
//   sidebar: {
//     width: "220px",
//     background: "#f8fafc",
//     padding: "32px 0 ",
//     minHeight: "100vh",
//     boxSizing: "border-box"
//   },
//   logo: {
//     fontWeight: "bold",
//     fontSize: "1.7em",
//     color: "#347cf7",
//     marginLeft: "28px",
//     marginBottom: "40px",
//   },
//   nav: {
//     listStyle: "none",
//     padding: 0,
//     marginLeft: "24px",
//   },
//   activeNav: {
//     background: "#e3e9f9",
//     borderRadius: "8px",
//     color: "#347cf7",
//     fontWeight: "bold",
//     padding: "10px",
//     margin: "6px 0",
//     cursor: "pointer",
//     marginRight: "24px"
//   },
//   navItem: {
//     padding: "10px",
//     color: "#30384b",
//     cursor: "pointer",
//     borderRadius: "8px",
//     margin: "6px 0",
//   },
//   main: {
//     flex: 1,
//     padding: "32px",
//     background: "#fff",
//   },
//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: "28px",
//   },
//   userInfo: {
//     display: "flex",
//     alignItems: "center",
//     gap: "10px",
//     fontWeight: "bold",
//     color: "#347cf7"
//   },
//   avatar: {
//     width: "38px",
//     height: "38px",
//     background: "#e3e9f9",
//     borderRadius: "50%",
//     marginLeft: "8px",
//   },
//   statsRow: {
//     display: "flex",
//     gap: "32px",
//     marginBottom: "28px",
//   },
//   statCard: {
//     background: "#f8fafc",
//     borderRadius: "11px",
//     padding: "28px 32px",
//     flex: "1",
//     boxShadow: "0 2px 12px #f1f1f1",
//     minWidth: "180px",
//   },
//   cardTitle: {
//     margin: 0,
//     color: "#3d4b6d",
//     fontWeight: "bold",
//     fontSize: "1em",
//   },
//   cardValue: {
//     fontSize: "2.2em",
//     margin: "10px 0 2px 0",
//     color: "#347cf7",
//     fontWeight: "bold",
//   },
//   positive: { color: "#29b56d", fontWeight: "500" },
//   negative: { color: "#ff575c", fontWeight: "500" },
//   chartsRow: {
//     display: "flex",
//     gap: "32px",
//     marginBottom: "20px",
//   },
//   chartCard: {
//     background: "#f8fafc",
//     borderRadius: "11px",
//     padding: "18px",
//     boxShadow: "0 2px 12px #f1f1f1",
//     flex: 1,
//     minWidth: "320px"
//   },
//   activityCard: {
//     background: "#f8fafc",
//     borderRadius: "11px",
//     padding: "21px",
//     marginTop: "28px",
//     boxShadow: "0 2px 12px #f1f1f1",
//     maxWidth: "480px"
//   },
//   activityList: { listStyle: "none", padding: 0 },
//   activityItem: { display: "flex", alignItems: "center", marginBottom: "16px" },
//   activityAvatar: {
//     width: "34px",
//     height: "34px",
//     background: "#ddd",
//     borderRadius: "50%",
//     marginRight: "12px",
//   },
// };

// const lineData = [
//   { month: "Jan", value: 120 },
//   { month: "Feb", value: 190 },
//   { month: "Mar", value: 175 },
//   { month: "Apr", value: 210 },
//   { month: "May", value: 230 },
//   { month: "Jun", value: 265 },
//   { month: "Jul", value: 300 },
// ];

// const pieData = [
//   { name: "Influenza", value: 35 },
//   { name: "MMR", value: 25 },
//   { name: "HPV", value: 20 },
//   { name: "COVID-19", value: 14 },
//   { name: "Hepatitis B", value: 6 },
// ];
// const pieColors = ["#347cf7", "#18b482", "#a669f1", "#ffb021", "#f0594a"];

// const activities = [
//   {
//     name: "Emma Wilson",
//     action: "Received Influenza vaccine",
//     time: "2 hours ago",
//   },
//   {
//     name: "James Rodriguez",
//     action: "Scheduled for HPV vaccine",
//     time: "4 hours ago",
//   },
// ];

// const Dashboard = () => (
//   <div style={styles.container}>
//     {/* Sidebar */}
//     <aside style={styles.sidebar}>
//       <div style={styles.logo}>VaxCare</div>
//       <nav>
//         <ul style={styles.nav}>
//           <li style={styles.activeNav}>Dashboard</li>
//           <li style={styles.navItem}>Patients</li>
//           <li style={styles.navItem}>Vaccines</li>
//           <li style={styles.navItem}>Appointments</li>
//           <li style={styles.navItem}>Reports</li>
//           <li style={styles.navItem}>Analytics</li>
//         </ul>
//       </nav>
//     </aside>
//     {/* Main Content */}
//     <div style={styles.main}>
//       {/* Header */}
//       <header style={styles.header}>
//         <h2 style={{ margin: 0 }}>Dashboard</h2>
//         <div style={styles.userInfo}>
//           Dr. Sarah Johnson
//           <span style={styles.avatar}></span>
//         </div>
//       </header>
//       {/* Stat Cards */}
//       <div style={styles.statsRow}>
//         <div style={styles.statCard}>
//           <p style={styles.cardTitle}>Total Patients</p>
//           <div style={styles.cardValue}>1,248</div>
//           <span style={styles.positive}>+12% from last month</span>
//         </div>
//         <div style={styles.statCard}>
//           <p style={styles.cardTitle}>Vaccinations Today</p>
//           <div style={styles.cardValue}>42</div>
//           <span style={styles.positive}>+3 from yesterday</span>
//         </div>
//         <div style={styles.statCard}>
//           <p style={styles.cardTitle}>Upcoming Appointments</p>
//           <div style={styles.cardValue}>28</div>
//           <span style={styles.negative}>-2 from yesterday</span>
//         </div>
//         <div style={styles.statCard}>
//           <p style={styles.cardTitle}>Vaccine Inventory</p>
//           <div style={styles.cardValue}>1,542</div>
//           <span>5 expiring soon</span>
//         </div>
//       </div>
//       {/* Charts */}
//       <div style={styles.chartsRow}>
//         <div style={styles.chartCard}>
//           <h3 style={{marginBottom:"12px"}}>Vaccination Trends</h3>
//           <LineChart width={350} height={200} data={lineData}>
//             <CartesianGrid stroke="#eee" strokeDasharray="3 3" />
//             <XAxis dataKey="month" />
//             <YAxis domain={[0, 350]} />
//             <Tooltip />
//             <Line
//               type="monotone"
//               dataKey="value"
//               stroke="#007ff7"
//               strokeWidth={3}
//               dot={{ r: 4 }}
//             />
//           </LineChart>
//         </div>
//         <div style={styles.chartCard}>
//           <h3 style={{ marginBottom: "12px" }}>Vaccine Distribution</h3>
//           <PieChart width={300} height={220}>
//             <Pie
//               data={pieData}
//               dataKey="value"
//               cx="50%"
//               cy="50%"
//               innerRadius={43}
//               outerRadius={83}
//               label
//             >
//               {pieData.map((entry, i) => (
//                 <Cell key={`cell-${i}`} fill={pieColors[i % pieColors.length]} />
//               ))}
//             </Pie>
//             <Tooltip />
//             <Legend
//               align="right"
//               verticalAlign="middle"
//               layout="vertical"
//               payload={pieData.map((item, i) => ({
//                 id: item.name,
//                 value: item.name,
//                 type: "square",
//                 color: pieColors[i],
//               }))}
//             />
//           </PieChart>
//         </div>
//       </div>
//       {/* Recent Activity */}
//       <div style={styles.activityCard}>
//         <h3 style={{ margin: 0, marginBottom: "14px" }}>Recent Activity</h3>
//         <ul style={styles.activityList}>
//           {activities.map((a, i) => (
//             <li style={styles.activityItem} key={i}>
//               <span style={styles.activityAvatar}></span>
//               <span>
//                 <strong>{a.name}</strong>
//                 <br />
//                 {a.action}
//                 <br />
//                 <small>{a.time}</small>
//               </span>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   </div>
// );

// export default Dashboard;




// import React from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   PieChart,
//   Pie,
//   Cell,
//   Legend,
// } from "recharts";
// import {
//   FaTachometerAlt, FaUsers, FaSyringe, FaCalendarAlt, FaChartBar,
//   FaClipboardList, FaBoxOpen, FaUserCircle
// } from "react-icons/fa";

// const styles = {
//   container: { display: "flex", fontFamily: "sans-serif", minHeight: "100vh", background: "#f4f6fb" },
//   sidebar: { width: "220px", background: "#f8fafc", padding: "32px 0", minHeight: "100vh", boxSizing: "border-box" },
//   logo: { fontWeight: "bold", fontSize: "1.7em", color: "#347cf7", marginLeft: "28px", marginBottom: "40px", display: "flex", alignItems: "center", gap: "10px" },
//   nav: { listStyle: "none", padding: 0, marginLeft: "24px" },
//   navItem: { display: "flex", alignItems: "center", gap: "15px", padding: "10px", color: "#30384b", cursor: "pointer", borderRadius: "8px", margin: "6px 0" },
//   activeNav: { background: "#e3e9f9", borderRadius: "8px", color: "#347cf7", fontWeight: "bold", padding: "10px", margin: "6px 0", cursor: "pointer", marginRight: "24px", display: "flex", alignItems: "center", gap: "15px" },
//   main: { flex: 1, padding: "32px", background: "#fff" },
//   header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" },
//   userInfo: { display: "flex", alignItems: "center", gap: "10px", fontWeight: "bold", color: "#347cf7" },
//   avatar: { width: "38px", height: "38px", background: "#e3e9f9", borderRadius: "50%", marginLeft: "8px", display: "flex", alignItems: "center", justifyContent: "center" },
//   statsRow: { display: "flex", gap: "32px", marginBottom: "28px" },
//   statCard: { background: "#f8fafc", borderRadius: "11px", padding: "28px 32px", flex: "1", boxShadow: "0 2px 12px #f1f1f1", minWidth: "180px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px" },
//   cardTitle: { margin: 0, color: "#3d4b6d", fontWeight: "bold", fontSize: "1em", display: "flex", alignItems: "center", gap: "8px" },
//   cardValue: { fontSize: "2.2em", margin: "10px 0 2px 0", color: "#347cf7", fontWeight: "bold" },
//   positive: { color: "#29b56d", fontWeight: "500" },
//   negative: { color: "#ff575c", fontWeight: "500" },
//   chartsRow: { display: "flex", gap: "32px", marginBottom: "20px" },
//   chartCard: { background: "#f8fafc", borderRadius: "11px", padding: "18px", boxShadow: "0 2px 12px #f1f1f1", flex: 1, minWidth: "320px" },
//   activityCard: { background: "#f8fafc", borderRadius: "11px", padding: "21px", marginTop: "28px", boxShadow: "0 2px 12px #f1f1f1", maxWidth: "480px" },
//   activityList: { listStyle: "none", padding: 0 },
//   activityItem: { display: "flex", alignItems: "center", marginBottom: "16px" },
//   activityAvatar: { width: "34px", height: "34px", background: "#ddd", borderRadius: "50%", marginRight: "12px", display: "flex", alignItems: "center", justifyContent: "center" },
// };

// const lineData = [
//   { month: "Jan", value: 120 },
//   { month: "Feb", value: 190 },
//   { month: "Mar", value: 175 },
//   { month: "Apr", value: 210 },
//   { month: "May", value: 230 },
//   { month: "Jun", value: 265 },
//   { month: "Jul", value: 300 },
// ];

// const pieData = [
//   { name: "Influenza", value: 35 },
//   { name: "MMR", value: 25 },
//   { name: "HPV", value: 20 },
//   { name: "COVID-19", value: 14 },
//   { name: "Hepatitis B", value: 6 },
// ];
// const pieColors = ["#347cf7", "#18b482", "#a669f1", "#ffb021", "#f0594a"];

// const activities = [
//   { name: "Emma Wilson", action: "Received Influenza vaccine", time: "2 hours ago" },
//   { name: "James Rodriguez", action: "Scheduled for HPV vaccine", time: "4 hours ago" },
// ];

// const Dashboard = () => (
//   <div style={styles.container}>
//     {/* Sidebar */}
//     <aside style={styles.sidebar}>
//       <div style={styles.logo}>
//         <FaTachometerAlt size={28} /> VaxCare
//       </div>
//       <nav>
//         <ul style={styles.nav}>
//           <li style={styles.activeNav}><FaTachometerAlt /> Dashboard</li>
//           <li style={styles.navItem}><FaUsers /> Patients</li>
//           <li style={styles.navItem}><FaSyringe /> Vaccines</li>
//           <li style={styles.navItem}><FaCalendarAlt /> Appointments</li>
//           <li style={styles.navItem}><FaClipboardList /> Reports</li>
//           <li style={styles.navItem}><FaChartBar /> Analytics</li>
//         </ul>
//       </nav>
//     </aside>
//     {/* Main Content */}
//     <div style={styles.main}>
//       {/* Header */}
//       <header style={styles.header}>
//         <h2 style={{ margin: 0 }}>Dashboard</h2>
//         <div style={styles.userInfo}>
//           Dr. Sarah Johnson
//           <span style={styles.avatar}><FaUserCircle size={32} color="#347cf7" /></span>
//         </div>
//       </header>
//       {/* Stat Cards */}
//       <div style={styles.statsRow}>
//         <div style={styles.statCard}>
//           <p style={styles.cardTitle}><FaUsers /> Total Patients</p>
//           <div style={styles.cardValue}>1,248</div>
//           <span style={styles.positive}>+12% from last month</span>
//         </div>
//         <div style={styles.statCard}>
//           <p style={styles.cardTitle}><FaSyringe /> Vaccinations Today</p>
//           <div style={styles.cardValue}>42</div>
//           <span style={styles.positive}>+3 from yesterday</span>
//         </div>
//         <div style={styles.statCard}>
//           <p style={styles.cardTitle}><FaCalendarAlt /> Upcoming Appointments</p>
//           <div style={styles.cardValue}>28</div>
//           <span style={styles.negative}>-2 from yesterday</span>
//         </div>
//         <div style={styles.statCard}>
//           <p style={styles.cardTitle}><FaBoxOpen /> Vaccine Inventory</p>
//           <div style={styles.cardValue}>1,542</div>
//           <span>5 expiring soon</span>
//         </div>
//       </div>
//       {/* Charts */}
//       <div style={styles.chartsRow}>
//         <div style={styles.chartCard}>
//           <h3 style={{ marginBottom: "12px" }}>Vaccination Trends</h3>
//           <LineChart width={350} height={200} data={lineData}>
//             <CartesianGrid stroke="#eee" strokeDasharray="3 3" />
//             <XAxis dataKey="month" />
//             <YAxis domain={[0, 350]} />
//             <Tooltip />
//             <Line type="monotone" dataKey="value" stroke="#007ff7" strokeWidth={3} dot={{ r: 4 }}/>
//           </LineChart>
//         </div>
//         <div style={styles.chartCard}>
//           <h3 style={{ marginBottom: "12px" }}>Vaccine Distribution</h3>
//           <PieChart width={300} height={220}>
//             <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={43} outerRadius={83} label>
//               {pieData.map((entry, i) => (
//                 <Cell key={`cell-${i}`} fill={pieColors[i % pieColors.length]} />
//               ))}
//             </Pie>
//             <Tooltip />
//             <Legend align="right" verticalAlign="middle" layout="vertical"
//               payload={pieData.map((item, i) => ({
//                 id: item.name, value: item.name, type: "square", color: pieColors[i]
//               }))}
//             />
//           </PieChart>
//         </div>
//       </div>
//       {/* Recent Activity */}
//       <div style={styles.activityCard}>
//         <h3 style={{ margin: 0, marginBottom: "14px" }}>Recent Activity</h3>
//         <ul style={styles.activityList}>
//           {activities.map((a, i) => (
//             <li style={styles.activityItem} key={i}>
//               <span style={styles.activityAvatar}><FaUserCircle size={24} color="#347cf7" /></span>
//               <span>
//                 <strong>{a.name}</strong>
//                 <br />
//                 {a.action}
//                 <br />
//                 <small>{a.time}</small>
//               </span>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   </div>
// );

// export default Dashboard;




// import React, { useState, useRef } from "react";
// import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
// import './AuthPage.css';


// import {
//   LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
//   PieChart, Pie, Cell, Legend
// } from "recharts";
// import {
//   FaTachometerAlt, FaUsers, FaSyringe, FaCalendarAlt,
//   FaChartBar, FaClipboardList, FaBoxOpen, FaUserCircle,
//   FaEdit, FaSignOutAlt
// } from "react-icons/fa";

// const styles = {
//   container: { display: "flex", fontFamily: "sans-serif", minHeight: "100vh", background: "#f4f6fb" },
//   sidebar: { width: "220px", background: "#f8fafc", padding: "32px 0", minHeight: "100vh", boxSizing: "border-box" },
//   logo: { fontWeight: "bold", fontSize: "1.7em", color: "#347cf7", marginLeft: "28px", marginBottom: "40px", display: "flex", alignItems: "center", gap: "10px" },
//   nav: { listStyle: "none", padding: 0, marginLeft: "24px" },
//   navItem: { display: "flex", alignItems: "center", gap: "15px", padding: "10px", color: "#30384b", cursor: "pointer", borderRadius: "8px", margin: "6px 0" },
//   activeNav: { background: "#e3e9f9", borderRadius: "8px", color: "#347cf7", fontWeight: "bold", padding: "10px", margin: "6px 0", cursor: "pointer", marginRight: "24px", display: "flex", alignItems: "center", gap: "15px" },
//   main: { flex: 1, padding: "32px", background: "#fff" },
//   header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px", position: "relative" },
//   userInfo: { display: "flex", alignItems: "center", gap: "10px", fontWeight: "bold", color: "#347cf7", cursor: "pointer", position: "relative" },
//   avatar: { width: "38px", height: "38px", background: "#e3e9f9", borderRadius: "50%", marginLeft: "8px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", objectFit: "cover" },
//   dropdown: { position: "absolute", top: "48px", right: 0, background: "#fff", borderRadius: "8px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", width: "180px", zIndex: 10 },
//   dropdownItem: { padding: "12px 16px", cursor: "pointer", color: "#333", borderBottom: "1px solid #eee", fontWeight: "500", display: "flex", alignItems: "center", gap: "10px" },
//   dropdownItemLogout: { color: "#d93025" },
//   statsRow: { display: "flex", gap: "32px", marginBottom: "28px" },
//   statCard: { background: "#f8fafc", borderRadius: "11px", padding: "28px 32px", flex: "1", boxShadow: "0 2px 12px #f1f1f1", minWidth: "180px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px" },
//   cardTitle: { margin: 0, color: "#3d4b6d", fontWeight: "bold", fontSize: "1em", display: "flex", alignItems: "center", gap: "8px" },
//   cardValue: { fontSize: "2.2em", margin: "10px 0 2px 0", color: "#347cf7", fontWeight: "bold" },
//   positive: { color: "#29b56d", fontWeight: "500" },
//   negative: { color: "#ff575c", fontWeight: "500" },
//   chartsRow: { display: "flex", gap: "32px", marginBottom: "20px" },
//   chartCard: { background: "#f8fafc", borderRadius: "11px", padding: "18px", boxShadow: "0 2px 12px #f1f1f1", flex: 1, minWidth: "320px" },
//   activityCard: { background: "#f8fafc", borderRadius: "11px", padding: "21px", marginTop: "28px", boxShadow: "0 2px 12px #f1f1f1", maxWidth: "480px" },
//   activityList: { listStyle: "none", padding: 0 },
//   activityItem: { display: "flex", alignItems: "center", marginBottom: "16px" },
//   activityAvatar: { width: "34px", height: "34px", background: "#ddd", borderRadius: "50%", marginRight: "12px", display: "flex", alignItems: "center", justifyContent: "center" },
//   formOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.3)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100 },
//   formContainer: { background: "#fff", padding: "24px", borderRadius: "12px", width: "400px", boxShadow: "0 4px 20px rgba(0,0,0,0.2)" },
//   formGroup: { marginBottom: "16px", display: "flex", flexDirection: "column" },
//   label: { marginBottom: "6px", fontWeight: "600", color: "#555" },
//   input: { padding: "10px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1em" },
//   formButtons: { display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "24px" },
//   buttonPrimary: { background: "#347cf7", border: "none", padding: "8px 16px", color: "#fff", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" },
//   buttonSecondary: { background: "#eee", border: "none", padding: "8px 16px", color: "#555", borderRadius: "8px", cursor: "pointer" },
//   errorText: { color: "#d93025", fontSize: "0.85rem", marginTop: "4px" },
//   fileInput: { marginTop: "6px" }
// };

// const lineData = [
//   { month: "Jan", value: 120 },
//   { month: "Feb", value: 190 },
//   { month: "Mar", value: 175 },
//   { month: "Apr", value: 210 },
//   { month: "May", value: 230 },
//   { month: "Jun", value: 265 },
//   { month: "Jul", value: 300 },
// ];

// const pieData = [
//   { name: "Influenza", value: 35 },
//   { name: "MMR", value: 25 },
//   { name: "HPV", value: 20 },
//   { name: "COVID-19", value: 14 },
//   { name: "Hepatitis B", value: 6 },
// ];
// const pieColors = ["#347cf7", "#18b482", "#a669f1", "#ffb021", "#f0594a"];

// const activities = [
//   { name: "Emma Wilson", action: "Received Influenza vaccine", time: "2 hours ago" },
//   { name: "James Rodriguez", action: "Scheduled for HPV vaccine", time: "4 hours ago" },
// ];

// const Dashboard = () => {
//   // Profile state
//   const [profile, setProfile] = useState({
//     firstName: "Sarah",
//     lastName: "Johnson",
//     email: "sarah.johnson@example.com",
//     phone: "1234567890",
//     address: "123 Main St, Springfield",
//     image: null,
//   });

//   const [errors, setErrors] = useState({});
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState(profile);

//   const fileInputRef = useRef(null);

//   // Toggle dropdown menu
//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   // Validation functions
//   const validate = () => {
//     let errs = {};
//     const nameRegex = /^[A-Za-z]+$/;
//     const phoneRegex = /^\d{10}$/;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!nameRegex.test(formData.firstName)) errs.firstName = "First name must contain only letters";
//     if (!nameRegex.test(formData.lastName)) errs.lastName = "Last name must contain only letters";
//     if (!emailRegex.test(formData.email)) errs.email = "Invalid email address";
//     if (!phoneRegex.test(formData.phone)) errs.phone = "Phone number must be exactly 10 digits";

//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   // Handle form input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   // Handle file/image upload
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const imageUrl = URL.createObjectURL(file);
//       setFormData(prev => ({ ...prev, image: imageUrl }));
//     }
//   };

//   // Save profile changes
//   const handleSave = (e) => {
//     e.preventDefault();
//     if (validate()) {
//       setProfile(formData);
//       setIsEditing(false);
//       setDropdownOpen(false);
//     }
//   };

//   // Cancel editing and revert form data
//   const handleCancel = () => {
//     setFormData(profile);
//     setErrors({});
//     setIsEditing(false);
//     setDropdownOpen(false);
//   };

//   return (
//     <div style={styles.container}>
//       <aside style={styles.sidebar}>
//         <div style={styles.logo}>
//           <FaTachometerAlt size={28} /> VaxCare
//         </div>
//         <nav>
//           <ul style={styles.nav}>
//             <li style={styles.activeNav}><FaTachometerAlt /> Dashboard</li>
            
// <li style={styles.navItem}>
//   <Link to="/patients" style={{ textDecoration: "none", color: "inherit", display: "flex", alignItems: "center", gap: 15 }}>
//     <FaUsers /> Patients
//   </Link>
// </li>


//             <li style={styles.navItem}><FaSyringe /> Vaccines</li>
//             <li style={styles.navItem}><FaCalendarAlt /> Appointments</li>
//             <li style={styles.navItem}><FaClipboardList /> Reports</li>
//             <li style={styles.navItem}><FaChartBar /> Analytics</li>
//           </ul>
//         </nav>
//       </aside>

//       <div style={styles.main}>
//         <header style={styles.header}>
//           <h2 style={{ margin: 0 }}>Dashboard</h2>
//           <div
//             style={styles.userInfo}
//             onClick={toggleDropdown}
//             tabIndex={0}
//             onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
//           >
//             {profile.firstName} {profile.lastName}
//             <span style={styles.avatar}>
//               {profile.image ? (
//                 <img src={profile.image} alt="profile" style={{ width: "100%", height: "100%" }} />
//               ) : (
//                 <FaUserCircle size={32} color="#347cf7" />
//               )}
//             </span>
//             {/* Dropdown menu */}
//             {dropdownOpen && (
//               <div style={styles.dropdown}>
//                 <div style={styles.dropdownItem} onClick={() => { setIsEditing(true); setDropdownOpen(false); }}>
//                   <FaEdit /> Edit Profile
//                 </div>
//        <div style={{ ...styles.dropdownItem, ...styles.dropdownItemLogout }}
//       onClick={() => {
//         alert("Logout successful");
//         navigate("/");
//       }}
//     >
//       <FaSignOutAlt /> Logout
//     </div>
//               </div>
//             )}
//           </div>
//         </header>

//         {isEditing && (
//           <div style={styles.formOverlay} onClick={handleCancel}>
//             <form style={styles.formContainer} onClick={e => e.stopPropagation()} onSubmit={handleSave}>
//               <h3>Edit Profile</h3>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="firstName">First Name</label>
//                 <input
//                   style={styles.input}
//                   id="firstName"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                   required
//                 />
//                 {errors.firstName && <div style={styles.errorText}>{errors.firstName}</div>}
//               </div>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="lastName">Last Name</label>
//                 <input
//                   style={styles.input}
//                   id="lastName"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                   required
//                 />
//                 {errors.lastName && <div style={styles.errorText}>{errors.lastName}</div>}
//               </div>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="email">Email</label>
//                 <input
//                   style={styles.input}
//                   id="email"
//                   name="email"
//                   type="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//                 {errors.email && <div style={styles.errorText}>{errors.email}</div>}
//               </div>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="phone">Phone</label>
//                 <input
//                   style={styles.input}
//                   id="phone"
//                   name="phone"
//                   type="tel"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   maxLength="10"
//                   required
//                 />
//                 {errors.phone && <div style={styles.errorText}>{errors.phone}</div>}
//               </div>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="address">Address</label>
//                 <input
//                   style={styles.input}
//                   id="address"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                 />
//               </div>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="profileImage">Profile Image</label>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   style={styles.fileInput}
//                   ref={fileInputRef}
//                   onChange={handleImageChange}
//                 />
//               </div>
//               <div style={styles.formButtons}>
//                 <button type="button" onClick={handleCancel} style={styles.buttonSecondary}>Cancel</button>
//                 <button type="submit" style={styles.buttonPrimary}><FaEdit /> Save</button>
//               </div>
//             </form>
//           </div>
//         )}

//         {/* Stat Cards */}
//         <div style={styles.statsRow}>
//           <div style={styles.statCard}>
//             <p style={styles.cardTitle}><FaUsers /> Total Patients</p>
//             <div style={styles.cardValue}>1,248</div>
//             <span style={styles.positive}>+12% from last month</span>
//           </div>
//           <div style={styles.statCard}>
//             <p style={styles.cardTitle}><FaSyringe /> Vaccinations Today</p>
//             <div style={styles.cardValue}>42</div>
//             <span style={styles.positive}>+3 from yesterday</span>
//           </div>
//           <div style={styles.statCard}>
//             <p style={styles.cardTitle}><FaCalendarAlt /> Upcoming Appointments</p>
//             <div style={styles.cardValue}>28</div>
//             <span style={styles.negative}>-2 from yesterday</span>
//           </div>
//           <div style={styles.statCard}>
//             <p style={styles.cardTitle}><FaBoxOpen /> Vaccine Inventory</p>
//             <div style={styles.cardValue}>1,542</div>
//             <span>5 expiring soon</span>
//           </div>
//         </div>

//         {/* Charts */}
//         <div style={styles.chartsRow}>
//           <div style={styles.chartCard}>
//             <h3 style={{ marginBottom: "12px" }}>Vaccination Trends</h3>
//             <LineChart width={350} height={200} data={lineData}>
//               <CartesianGrid stroke="#eee" strokeDasharray="3 3" />
//               <XAxis dataKey="month" />
//               <YAxis domain={[0, 350]} />
//               <Tooltip />
//               <Line type="monotone" dataKey="value" stroke="#007ff7" strokeWidth={3} dot={{ r: 4 }} />
//             </LineChart>
//           </div>
//           <div style={styles.chartCard}>
//             <h3 style={{ marginBottom: "12px" }}>Vaccine Distribution</h3>
//             <PieChart width={300} height={220}>
//               <Pie
//                 data={pieData}
//                 dataKey="value"
//                 cx="50%"
//                 cy="50%"
//                 innerRadius={43}
//                 outerRadius={83}
//                 label
//               >
//                 {pieData.map((entry, i) => (
//                   <Cell key={`cell-${i}`} fill={pieColors[i % pieColors.length]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//               <Legend
//                 align="right"
//                 verticalAlign="middle"
//                 layout="vertical"
//                 payload={pieData.map((item, i) => ({
//                   id: item.name,
//                   value: item.name,
//                   type: "square",
//                   color: pieColors[i],
//                 }))}
//               />
//             </PieChart>
//           </div>
//         </div>

//         {/* Recent Activity */}
//         <div style={styles.activityCard}>
//           <h3 style={{ margin: 0, marginBottom: "14px" }}>Recent Activity</h3>
//           <ul style={styles.activityList}>
//             {activities.map((a, i) => (
//               <li style={styles.activityItem} key={i}>
//                 <span style={styles.activityAvatar}><FaUserCircle size={24} color="#347cf7" /></span>
//                 <span>
//                   <strong>{a.name}</strong>
//                   <br />
//                   {a.action}
//                   <br />
//                   <small>{a.time}</small>
//                 </span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;



// import React, { useState, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Dashboard.css";

// import {
//   LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
//   PieChart, Pie, Cell, Legend
// } from "recharts";
// import {
//   FaTachometerAlt, FaUsers, FaSyringe, FaCalendarAlt,
//   FaChartBar, FaClipboardList, FaBoxOpen, FaUserCircle,
//   FaEdit, FaSignOutAlt
// } from "react-icons/fa";

// const lineData = [
//   { month: "Jan", value: 120 },
//   { month: "Feb", value: 190 },
//   { month: "Mar", value: 175 },
//   { month: "Apr", value: 210 },
//   { month: "May", value: 230 },
//   { month: "Jun", value: 265 },
//   { month: "Jul", value: 300 },
// ];

// const pieData = [
//   { name: "Influenza", value: 35 },
//   { name: "MMR", value: 25 },
//   { name: "HPV", value: 20 },
//   { name: "COVID-19", value: 14 },
//   { name: "Hepatitis B", value: 6 },
// ];
// const pieColors = ["#347cf7", "#18b482", "#a669f1", "#ffb021", "#f0594a"];

// const activities = [
//   { name: "Emma Wilson", action: "Received Influenza vaccine", time: "2 hours ago" },
//   { name: "James Rodriguez", action: "Scheduled for HPV vaccine", time: "4 hours ago" },
// ];

// const Dashboard = () => {
//   const navigate = useNavigate();

//   // Profile state
//   const [profile, setProfile] = useState({
//     firstName: "Sarah",
//     lastName: "Johnson",
//     email: "sarah.johnson@example.com",
//     phone: "1234567890",
//     address: "123 Main St, Springfield",
//     image: null,
//   });

//   const [errors, setErrors] = useState({});
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState(profile);

//   const fileInputRef = useRef(null);

//   // Toggle dropdown
//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   // Validation
//   const validate = () => {
//     let errs = {};
//     const nameRegex = /^[A-Za-z]+$/;
//     const phoneRegex = /^\d{10}$/;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!nameRegex.test(formData.firstName)) errs.firstName = "First name must contain only letters";
//     if (!nameRegex.test(formData.lastName)) errs.lastName = "Last name must contain only letters";
//     if (!emailRegex.test(formData.email)) errs.email = "Invalid email address";
//     if (!phoneRegex.test(formData.phone)) errs.phone = "Phone number must be exactly 10 digits";

//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   // Handle input
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   // Handle image upload
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const imageUrl = URL.createObjectURL(file);
//       setFormData(prev => ({ ...prev, image: imageUrl }));
//     }
//   };

//   // Save profile
//   const handleSave = (e) => {
//     e.preventDefault();
//     if (validate()) {
//       setProfile(formData);
//       setIsEditing(false);
//       setDropdownOpen(false);
//     }
//   };

//   // Cancel editing
//   const handleCancel = () => {
//     setFormData(profile);
//     setErrors({});
//     setIsEditing(false);
//     setDropdownOpen(false);
//   };

//   return (
//     <div className="container">
//       {/* Sidebar */}
//       <aside className="sidebar">
//         <div className="sidebar-logo">
//           <FaTachometerAlt size={28} /> VaxCare
//         </div>
//         <nav>
//           <ul className="sidebar-nav">
//             <li className="active">
//               <Link to="#" className="nav-link">
//                 <FaTachometerAlt /> Dashboard
//               </Link>
//             </li>
//             <li>
//               <Link to="/patients" className="nav-link">
//                 <FaUsers /> Patients
//               </Link>
//             </li>
//             <li>
//               <Link to="#" className="nav-link">
//                 <FaSyringe /> Vaccines
//               </Link>
//             </li>
//             <li>
//               <Link to="#" className="nav-link">
//                 <FaCalendarAlt /> Appointments
//               </Link>
//             </li>
//             <li>
//               <Link to="#" className="nav-link">
//                 <FaClipboardList /> Reports
//               </Link>
//             </li>
//             <li>
//               <Link to="#" className="nav-link">
//                 <FaChartBar /> Analytics
//               </Link>
//             </li>
//           </ul>
//         </nav>
//       </aside>

//       {/* Main */}
//       <div className="main">
//         <header className="header">
//           <h2>Dashboard</h2>
//           <div
//             className="user-info"
//             onClick={toggleDropdown}
//             tabIndex={0}
//             onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
//           >
//             {profile.firstName} {profile.lastName}
//             <span className="avatar">
//               {profile.image ? (
//                 <img src={profile.image} alt="profile" />
//               ) : (
//                 <FaUserCircle size={32} color="#347cf7" />
//               )}
//             </span>
//             {dropdownOpen && (
//               <div className="dropdown">
//                 <div className="dropdown-item" onClick={() => { setIsEditing(true); setDropdownOpen(false); }}>
//                   <FaEdit /> Edit Profile
//                 </div>
//                 <div
//                   className="dropdown-item logout"
//                   onClick={() => {
//                     alert("Logout successful");
//                     navigate("/");
//                   }}
//                 >
//                   <FaSignOutAlt /> Logout
//                 </div>
//               </div>
//             )}
//           </div>
//         </header>

//         {/* Edit Profile */}
//         {isEditing && (
//           <div className="form-overlay" onClick={handleCancel}>
//             <form className="form-container" onClick={e => e.stopPropagation()} onSubmit={handleSave}>
//               <h3>Edit Profile</h3>
//               <div className="form-group">
//                 <label htmlFor="firstName">First Name</label>
//                 <input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
//                 {errors.firstName && <div className="error-text">{errors.firstName}</div>}
//               </div>
//               <div className="form-group">
//                 <label htmlFor="lastName">Last Name</label>
//                 <input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
//                 {errors.lastName && <div className="error-text">{errors.lastName}</div>}
//               </div>
//               <div className="form-group">
//                 <label htmlFor="email">Email</label>
//                 <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
//                 {errors.email && <div className="error-text">{errors.email}</div>}
//               </div>
//               <div className="form-group">
//                 <label htmlFor="phone">Phone</label>
//                 <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} maxLength="10" required />
//                 {errors.phone && <div className="error-text">{errors.phone}</div>}
//               </div>
//               <div className="form-group">
//                 <label htmlFor="address">Address</label>
//                 <input id="address" name="address" value={formData.address} onChange={handleChange} />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="profileImage">Profile Image</label>
//                 <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageChange} />
//               </div>
//               <div className="form-buttons">
//                 <button type="button" onClick={handleCancel} className="btn-secondary">Cancel</button>
//                 <button type="submit" className="btn-primary"><FaEdit /> Save</button>
//               </div>
//             </form>
//           </div>
//         )}

//         {/* Stat Cards */}
//         <div className="stats-row">
//           <div className="stat-card">
//             <p className="card-title"><FaUsers /> Total Patients</p>
//             <div className="card-value">1,248</div>
//             <span className="positive">+12% from last month</span>
//           </div>
//           <div className="stat-card">
//             <p className="card-title"><FaSyringe /> Vaccinations Today</p>
//             <div className="card-value">42</div>
//             <span className="positive">+3 from yesterday</span>
//           </div>
//           <div className="stat-card">
//             <p className="card-title"><FaCalendarAlt /> Upcoming Appointments</p>
//             <div className="card-value">28</div>
//             <span className="negative">-2 from yesterday</span>
//           </div>
//           <div className="stat-card">
//             <p className="card-title"><FaBoxOpen /> Vaccine Inventory</p>
//             <div className="card-value">1,542</div>
//             <span>5 expiring soon</span>
//           </div>
//         </div>

//         {/* Charts */}
//         <div className="charts-row">
//           <div className="chart-card">
//             <h3>Vaccination Trends</h3>
//             <LineChart width={350} height={200} data={lineData}>
//               <CartesianGrid stroke="#eee" strokeDasharray="3 3" />
//               <XAxis dataKey="month" />
//               <YAxis domain={[0, 350]} />
//               <Tooltip />
//               <Line type="monotone" dataKey="value" stroke="#007ff7" strokeWidth={3} dot={{ r: 4 }} />
//             </LineChart>
//           </div>
//           <div className="chart-card">
//             <h3>Vaccine Distribution</h3>
//             <PieChart width={300} height={220}>
//               <Pie
//                 data={pieData}
//                 dataKey="value"
//                 cx="50%"
//                 cy="50%"
//                 innerRadius={43}
//                 outerRadius={83}
//                 label
//               >
//                 {pieData.map((entry, i) => (
//                   <Cell key={`cell-${i}`} fill={pieColors[i % pieColors.length]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//               <Legend
//                 align="right"
//                 verticalAlign="middle"
//                 layout="vertical"
//                 payload={pieData.map((item, i) => ({
//                   id: item.name,
//                   value: item.name,
//                   type: "square",
//                   color: pieColors[i],
//                 }))}
//               />
//             </PieChart>
//           </div>
//         </div>

//         {/* Activity */}
//         <div className="activity-card">
//           <h3>Recent Activity</h3>
//           <ul className="activity-list">
//             {activities.map((a, i) => (
//               <li className="activity-item" key={i}>
//                 <span className="activity-avatar"><FaUserCircle size={24} color="#347cf7" /></span>
//                 <span>
//                   <strong>{a.name}</strong><br />
//                   {a.action}<br />
//                   <small>{a.time}</small>
//                 </span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;



// import React, { useState, useRef } from "react";
// import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
// import './Dashboard.css';


// import {
//   LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
//   PieChart, Pie, Cell, Legend
// } from "recharts";
// import {
//   FaTachometerAlt, FaUsers, FaSyringe, FaCalendarAlt,
//   FaChartBar, FaClipboardList, FaBoxOpen, FaUserCircle,
//   FaEdit, FaSignOutAlt
// } from "react-icons/fa";

// const styles = {
//   container: { display: "flex", fontFamily: "sans-serif", minHeight: "100vh", background: "#f4f6fb" },
//   sidebar: { width: "220px", background: "#f8fafc", padding: "32px 0", minHeight: "100vh", boxSizing: "border-box" },
//   logo: { fontWeight: "bold", fontSize: "1.7em", color: "#347cf7", marginLeft: "28px", marginBottom: "40px", display: "flex", alignItems: "center", gap: "10px" },
//   nav: { listStyle: "none", padding: 0, marginLeft: "24px" },
//   navItem: { display: "flex", alignItems: "center", gap: "15px", padding: "10px", color: "#30384b", cursor: "pointer", borderRadius: "8px", margin: "6px 0", marginRight: "24px", transition: "all 0.3s ease" },
//   navItemHover: { background: "#eef2f9", color: "#347cf7" },
//   activeNav: { background: "#e3e9f9", borderRadius: "8px", color: "#347cf7", fontWeight: "bold", padding: "10px", margin: "6px 0", cursor: "pointer", marginRight: "24px", display: "flex", alignItems: "center", gap: "15px" },
//   main: { flex: 1, padding: "32px", background: "#fff" },
//   header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px", position: "relative" },
//   userInfo: { display: "flex", alignItems: "center", gap: "10px", fontWeight: "bold", color: "#347cf7", cursor: "pointer", position: "relative" },
//   avatar: { width: "38px", height: "38px", background: "#e3e9f9", borderRadius: "50%", marginLeft: "8px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", objectFit: "cover" },
//   dropdown: { position: "absolute", top: "48px", right: 0, background: "#fff", borderRadius: "8px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", width: "180px", zIndex: 10 },
//   dropdownItem: { padding: "12px 16px", cursor: "pointer", color: "#333", borderBottom: "1px solid #eee", fontWeight: "500", display: "flex", alignItems: "center", gap: "10px", transition: "background 0.2s" },
//   dropdownItemHover: { background: "#f5f5f5" },
//   dropdownItemLogout: { color: "#d93025" },
//   statsRow: { display: "flex", gap: "32px", marginBottom: "28px" },
//   statCard: { background: "#f8fafc", borderRadius: "11px", padding: "28px 32px", flex: "1", boxShadow: "0 2px 12px #f1f1f1", minWidth: "180px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px", transition: "all 0.3s ease" },
//   statCardHover: { transform: "translateY(-5px)", boxShadow: "0 8px 16px rgba(0,0,0,0.08)" },
//   cardTitle: { margin: 0, color: "#3d4b6d", fontWeight: "bold", fontSize: "1em", display: "flex", alignItems: "center", gap: "8px" },
//   cardValue: { fontSize: "2.2em", margin: "10px 0 2px 0", color: "#347cf7", fontWeight: "bold" },
//   positive: { color: "#29b56d", fontWeight: "500" },
//   negative: { color: "#ff575c", fontWeight: "500" },
//   chartsRow: { display: "flex", gap: "32px", marginBottom: "20px" },
//   chartCard: { background: "#f8fafc", borderRadius: "11px", padding: "18px", boxShadow: "0 2px 12px #f1f1f1", flex: 1, minWidth: "320px" },
//   activityCard: { background: "#f8fafc", borderRadius: "11px", padding: "21px", marginTop: "28px", boxShadow: "0 2px 12px #f1f1f1", maxWidth: "480px" },
//   activityList: { listStyle: "none", padding: 0 },
//   activityItem: { display: "flex", alignItems: "center", marginBottom: "16px" },
//   activityAvatar: { width: "34px", height: "34px", background: "#ddd", borderRadius: "50%", marginRight: "12px", display: "flex", alignItems: "center", justifyContent: "center" },
//   formOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.3)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100 },
//   formContainer: { background: "#fff", padding: "24px", borderRadius: "12px", width: "400px", boxShadow: "0 4px 20px rgba(0,0,0,0.2)" },
//   formGroup: { marginBottom: "16px", display: "flex", flexDirection: "column" },
//   label: { marginBottom: "6px", fontWeight: "600", color: "#555" },
//   input: { padding: "10px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1em" },
//   formButtons: { display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "24px" },
//   buttonPrimary: { background: "#347cf7", border: "none", padding: "8px 16px", color: "#fff", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", transition: "opacity 0.2s" },
//   buttonPrimaryHover: { opacity: 0.85 },
//   buttonSecondary: { background: "#eee", border: "none", padding: "8px 16px", color: "#555", borderRadius: "8px", cursor: "pointer", transition: "background 0.2s" },
//   buttonSecondaryHover: { background: "#e0e0e0" },
//   errorText: { color: "#d93025", fontSize: "0.85rem", marginTop: "4px" },
//   fileInput: { marginTop: "6px" }
// };

// const lineData = [
//   { month: "Jan", value: 120 },
//   { month: "Feb", value: 190 },
//   { month: "Mar", value: 175 },
//   { month: "Apr", value: 210 },
//   { month: "May", value: 230 },
//   { month: "Jun", value: 265 },
//   { month: "Jul", value: 300 },
// ];

// const pieData = [
//   { name: "Influenza", value: 35 },
//   { name: "MMR", value: 25 },
//   { name: "HPV", value: 20 },
//   { name: "COVID-19", value: 14 },
//   { name: "Hepatitis B", value: 6 },
// ];
// const pieColors = ["#347cf7", "#18b482", "#a669f1", "#ffb021", "#f0594a"];

// const activities = [
//   { name: "Emma Wilson", action: "Received Influenza vaccine", time: "2 hours ago" },
//   { name: "James Rodriguez", action: "Scheduled for HPV vaccine", time: "4 hours ago" },
// ];

// const Dashboard = () => {
//   // Profile state
//   const [profile, setProfile] = useState({
//     firstName: "Sarah",
//     lastName: "Johnson",
//     email: "sarah.johnson@example.com",
//     phone: "1234567890",
//     address: "123 Main St, Springfield",
//     image: null,
//   });

//   const [errors, setErrors] = useState({});
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState(profile);

//   // State for hover effects
//   const [hoveredItem, setHoveredItem] = useState(null);
//   const [hoveredDropdownItem, setHoveredDropdownItem] = useState(null);
//   const [hoveredCard, setHoveredCard] = useState(null);
//   const [hoveredButton, setHoveredButton] = useState(null);

//   const fileInputRef = useRef(null);
//   const navigate = useNavigate();

//   // Toggle dropdown menu
//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   // Validation functions
//   const validate = () => {
//     let errs = {};
//     const nameRegex = /^[A-Za-z]+$/;
//     const phoneRegex = /^\d{10}$/;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!nameRegex.test(formData.firstName)) errs.firstName = "First name must contain only letters";
//     if (!nameRegex.test(formData.lastName)) errs.lastName = "Last name must contain only letters";
//     if (!emailRegex.test(formData.email)) errs.email = "Invalid email address";
//     if (!phoneRegex.test(formData.phone)) errs.phone = "Phone number must be exactly 10 digits";

//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   // Handle form input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   // Handle file/image upload
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const imageUrl = URL.createObjectURL(file);
//       setFormData(prev => ({ ...prev, image: imageUrl }));
//     }
//   };

//   // Save profile changes
//   const handleSave = (e) => {
//     e.preventDefault();
//     if (validate()) {
//       setProfile(formData);
//       setIsEditing(false);
//       setDropdownOpen(false);
//     }
//   };

//   // Cancel editing and revert form data
//   const handleCancel = () => {
//     setFormData(profile);
//     setErrors({});
//     setIsEditing(false);
//     setDropdownOpen(false);
//   };

//   return (
//     <div style={styles.container}>
//       <aside style={styles.sidebar}>
//         <div style={styles.logo}>
//           <FaTachometerAlt size={28} /> VaxCare
//         </div>
//         <nav>
//           <ul style={styles.nav}>
//             <li style={styles.activeNav}><FaTachometerAlt /> Dashboard</li>
//             <li
//               style={hoveredItem === 'patients' ? { ...styles.navItem, ...styles.navItemHover } : styles.navItem}
//               onMouseEnter={() => setHoveredItem('patients')}
//               onMouseLeave={() => setHoveredItem(null)}
//             >
//               <Link to="/patients" style={{ textDecoration: "none", color: "inherit", display: "flex", alignItems: "center", gap: 15 }}>
//                 <FaUsers /> Patients
//               </Link>
//             </li>
//             <li
//               style={hoveredItem === 'vaccines' ? { ...styles.navItem, ...styles.navItemHover } : styles.navItem}
//               onMouseEnter={() => setHoveredItem('vaccines')}
//               onMouseLeave={() => setHoveredItem(null)}
//             >
//               <FaSyringe /> Vaccines
//             </li>
//             <li
//               style={hoveredItem === 'appointments' ? { ...styles.navItem, ...styles.navItemHover } : styles.navItem}
//               onMouseEnter={() => setHoveredItem('appointments')}
//               onMouseLeave={() => setHoveredItem(null)}
//             >
//               <FaCalendarAlt /> Appointments
//             </li>
//             <li
//               style={hoveredItem === 'reports' ? { ...styles.navItem, ...styles.navItemHover } : styles.navItem}
//               onMouseEnter={() => setHoveredItem('reports')}
//               onMouseLeave={() => setHoveredItem(null)}
//             >
//               <FaClipboardList /> Reports
//             </li>
//             <li
//               style={hoveredItem === 'analytics' ? { ...styles.navItem, ...styles.navItemHover } : styles.navItem}
//               onMouseEnter={() => setHoveredItem('analytics')}
//               onMouseLeave={() => setHoveredItem(null)}
//             >
//               <FaChartBar /> Analytics
//             </li>
//           </ul>
//         </nav>
//       </aside>

//       <div style={styles.main}>
//         <header style={styles.header}>
//           <h2 style={{ margin: 0 }}>Dashboard</h2>
//           <div
//             style={styles.userInfo}
//             onClick={toggleDropdown}
//             tabIndex={0}
//             onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
//           >
//             {profile.firstName} {profile.lastName}
//             <span style={styles.avatar}>
//               {profile.image ? (
//                 <img src={profile.image} alt="profile" style={{ width: "100%", height: "100%" }} />
//               ) : (
//                 <FaUserCircle size={32} color="#347cf7" />
//               )}
//             </span>
//             {/* Dropdown menu */}
//             {dropdownOpen && (
//               <div style={styles.dropdown}>
//                 <div
//                   style={hoveredDropdownItem === 'edit' ? { ...styles.dropdownItem, ...styles.dropdownItemHover } : styles.dropdownItem}
//                   onMouseEnter={() => setHoveredDropdownItem('edit')}
//                   onMouseLeave={() => setHoveredDropdownItem(null)}
//                   onClick={() => { setIsEditing(true); setDropdownOpen(false); }}>
//                   <FaEdit /> Edit Profile
//                 </div>
//                 <div style={hoveredDropdownItem === 'logout' ? { ...styles.dropdownItem, ...styles.dropdownItemLogout, ...styles.dropdownItemHover } : { ...styles.dropdownItem, ...styles.dropdownItemLogout }}
//                   onMouseEnter={() => setHoveredDropdownItem('logout')}
//                   onMouseLeave={() => setHoveredDropdownItem(null)}
//                   onClick={() => {
//                     alert("Logout successful");
//                     navigate("/");
//                   }}
//                 >
//                   <FaSignOutAlt /> Logout
//                 </div>
//               </div>
//             )}
//           </div>
//         </header>

//         {isEditing && (
//           <div style={styles.formOverlay} onClick={handleCancel}>
//             <form style={styles.formContainer} onClick={e => e.stopPropagation()} onSubmit={handleSave}>
//               <h3>Edit Profile</h3>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="firstName">First Name</label>
//                 <input
//                   style={styles.input}
//                   id="firstName"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                   required
//                 />
//                 {errors.firstName && <div style={styles.errorText}>{errors.firstName}</div>}
//               </div>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="lastName">Last Name</label>
//                 <input
//                   style={styles.input}
//                   id="lastName"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                   required
//                 />
//                 {errors.lastName && <div style={styles.errorText}>{errors.lastName}</div>}
//               </div>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="email">Email</label>
//                 <input
//                   style={styles.input}
//                   id="email"
//                   name="email"
//                   type="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//                 {errors.email && <div style={styles.errorText}>{errors.email}</div>}
//               </div>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="phone">Phone</label>
//                 <input
//                   style={styles.input}
//                   id="phone"
//                   name="phone"
//                   type="tel"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   maxLength="10"
//                   required
//                 />
//                 {errors.phone && <div style={styles.errorText}>{errors.phone}</div>}
//               </div>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="address">Address</label>
//                 <input
//                   style={styles.input}
//                   id="address"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                 />
//               </div>
//               <div style={styles.formGroup}>
//                 <label style={styles.label} htmlFor="profileImage">Profile Image</label>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   style={styles.fileInput}
//                   ref={fileInputRef}
//                   onChange={handleImageChange}
//                 />
//               </div>
//               <div style={styles.formButtons}>
//                 <button
//                   type="button"
//                   onClick={handleCancel}
//                   style={hoveredButton === 'cancel' ? { ...styles.buttonSecondary, ...styles.buttonSecondaryHover } : styles.buttonSecondary}
//                   onMouseEnter={() => setHoveredButton('cancel')}
//                   onMouseLeave={() => setHoveredButton(null)}
//                 >Cancel</button>
//                 <button
//                   type="submit"
//                   style={hoveredButton === 'save' ? { ...styles.buttonPrimary, ...styles.buttonPrimaryHover } : styles.buttonPrimary}
//                   onMouseEnter={() => setHoveredButton('save')}
//                   onMouseLeave={() => setHoveredButton(null)}
//                 ><FaEdit /> Save</button>
//               </div>
//             </form>
//           </div>
//         )}

//         {/* Stat Cards */}
//         <div style={styles.statsRow}>
//           <div
//             style={hoveredCard === 'patients' ? { ...styles.statCard, ...styles.statCardHover } : styles.statCard}
//             onMouseEnter={() => setHoveredCard('patients')}
//             onMouseLeave={() => setHoveredCard(null)}
//           >
//             <p style={styles.cardTitle}><FaUsers /> Total Patients</p>
//             <div style={styles.cardValue}>1,248</div>
//             <span style={styles.positive}>+12% from last month</span>
//           </div>
//           <div
//             style={hoveredCard === 'vaccinations' ? { ...styles.statCard, ...styles.statCardHover } : styles.statCard}
//             onMouseEnter={() => setHoveredCard('vaccinations')}
//             onMouseLeave={() => setHoveredCard(null)}
//           >
//             <p style={styles.cardTitle}><FaSyringe /> Vaccinations Today</p>
//             <div style={styles.cardValue}>42</div>
//             <span style={styles.positive}>+3 from yesterday</span>
//           </div>
//           <div
//             style={hoveredCard === 'appointments' ? { ...styles.statCard, ...styles.statCardHover } : styles.statCard}
//             onMouseEnter={() => setHoveredCard('appointments')}
//             onMouseLeave={() => setHoveredCard(null)}
//           >
//             <p style={styles.cardTitle}><FaCalendarAlt /> Upcoming Appointments</p>
//             <div style={styles.cardValue}>28</div>
//             <span style={styles.negative}>-2 from yesterday</span>
//           </div>
//           <div
//             style={hoveredCard === 'inventory' ? { ...styles.statCard, ...styles.statCardHover } : styles.statCard}
//             onMouseEnter={() => setHoveredCard('inventory')}
//             onMouseLeave={() => setHoveredCard(null)}
//           >
//             <p style={styles.cardTitle}><FaBoxOpen /> Vaccine Inventory</p>
//             <div style={styles.cardValue}>1,542</div>
//             <span>5 expiring soon</span>
//           </div>
//         </div>

//         {/* Charts */}
//         <div style={styles.chartsRow}>
//           <div style={styles.chartCard}>
//             <h3 style={{ marginBottom: "12px" }}>Vaccination Trends</h3>
//             <LineChart width={350} height={200} data={lineData}>
//               <CartesianGrid stroke="#eee" strokeDasharray="3 3" />
//               <XAxis dataKey="month" />
//               <YAxis domain={[0, 350]} />
//               <Tooltip />
//               <Line type="monotone" dataKey="value" stroke="#007ff7" strokeWidth={3} dot={{ r: 4 }} />
//             </LineChart>
//           </div>
//           <div style={styles.chartCard}>
//             <h3 style={{ marginBottom: "12px" }}>Vaccine Distribution</h3>
//             <PieChart width={300} height={220}>
//               <Pie
//                 data={pieData}
//                 dataKey="value"
//                 cx="50%"
//                 cy="50%"
//                 innerRadius={43}
//                 outerRadius={83}
//                 label
//               >
//                 {pieData.map((entry, i) => (
//                   <Cell key={`cell-${i}`} fill={pieColors[i % pieColors.length]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//               <Legend
//                 align="right"
//                 verticalAlign="middle"
//                 layout="vertical"
//                 payload={pieData.map((item, i) => ({
//                   id: item.name,
//                   value: item.name,
//                   type: "square",
//                   color: pieColors[i],
//                 }))}
//               />
//             </PieChart>
//           </div>
//         </div>

//         {/* Recent Activity */}
//         <div style={styles.activityCard}>
//           <h3 style={{ margin: 0, marginBottom: "14px" }}>Recent Activity</h3>
//           <ul style={styles.activityList}>
//             {activities.map((a, i) => (
//               <li style={styles.activityItem} key={i}>
//                 <span style={styles.activityAvatar}><FaUserCircle size={24} color="#347cf7" /></span>
//                 <span>
//                   <strong>{a.name}</strong>
//                   <br />
//                   {a.action}
//                   <br />
//                   <small>{a.time}</small>
//                 </span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;



import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import './Dashboard.css';


import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend
} from "recharts";
import {
  FaTachometerAlt, FaUsers, FaSyringe, FaCalendarAlt,
  FaChartBar, FaClipboardList, FaBoxOpen, FaUserCircle,
  FaEdit, FaSignOutAlt
} from "react-icons/fa";

const styles = {
  container: { display: "flex", fontFamily: "sans-serif", minHeight: "100vh", background: "#f4f6fb" },
  sidebar: { width: "220px", background: "#f8fafc", padding: "32px 0", minHeight: "100vh", boxSizing: "border-box" },
  logo: { fontWeight: "bold", fontSize: "1.7em", color: "#347cf7", marginLeft: "28px", marginBottom: "40px", display: "flex", alignItems: "center", gap: "10px" },
  nav: { listStyle: "none", padding: 0, marginLeft: "24px" },
  navItem: { display: "flex", alignItems: "center", gap: "15px", padding: "10px", color: "#30384b", cursor: "pointer", borderRadius: "8px", margin: "6px 0", marginRight: "24px", transition: "all 0.3s ease" },
  navItemHover: { background: "#eef2f9", color: "#347cf7" },
  activeNav: { background: "#e3e9f9", borderRadius: "8px", color: "#347cf7", fontWeight: "bold", padding: "10px", margin: "6px 0", cursor: "pointer", marginRight: "24px", display: "flex", alignItems: "center", gap: "15px" },
  main: { flex: 1, padding: "32px", background: "#fff" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px", position: "relative" },
  userInfo: { display: "flex", alignItems: "center", gap: "10px", fontWeight: "bold", color: "#347cf7", cursor: "pointer", position: "relative" },
  avatar: { width: "38px", height: "38px", background: "#e3e9f9", borderRadius: "50%", marginLeft: "8px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", objectFit: "cover" },
  dropdown: { position: "absolute", top: "48px", right: 0, background: "#fff", borderRadius: "8px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", width: "180px", zIndex: 10 },
  dropdownItem: { padding: "12px 16px", cursor: "pointer", color: "#333", borderBottom: "1px solid #eee", fontWeight: "500", display: "flex", alignItems: "center", gap: "10px", transition: "background 0.2s" },
  dropdownItemHover: { background: "#f5f5f5" },
  dropdownItemLogout: { color: "#d93025" },
  statsRow: { display: "flex", gap: "32px", marginBottom: "28px" },
  statCard: { background: "#f8fafc", borderRadius: "11px", padding: "28px 32px", flex: "1", boxShadow: "0 2px 12px #f1f1f1", minWidth: "180px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px", transition: "all 0.3s ease" },
  statCardHover: { transform: "translateY(-5px)", boxShadow: "0 8px 16px rgba(0,0,0,0.08)" },
  cardTitle: { margin: 0, color: "#3d4b6d", fontWeight: "bold", fontSize: "1em", display: "flex", alignItems: "center", gap: "8px" },
  cardValue: { fontSize: "2.2em", margin: "10px 0 2px 0", color: "#347cf7", fontWeight: "bold" },
  positive: { color: "#29b56d", fontWeight: "500" },
  negative: { color: "#ff575c", fontWeight: "500" },
  chartsRow: { display: "flex", gap: "32px", marginBottom: "20px" },
  chartCard: { background: "#f8fafc", borderRadius: "11px", padding: "18px", boxShadow: "0 2px 12px #f1f1f1", flex: 1, minWidth: "320px" },
  activityCard: { background: "#f8fafc", borderRadius: "11px", padding: "21px", marginTop: "28px", boxShadow: "0 2px 12px #f1f1f1", maxWidth: "480px" },
  activityList: { listStyle: "none", padding: 0 },
  activityItem: { display: "flex", alignItems: "center", marginBottom: "16px" },
  activityAvatar: { width: "34px", height: "34px", background: "#ddd", borderRadius: "50%", marginRight: "12px", display: "flex", alignItems: "center", justifyContent: "center" },
  formOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.3)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100 },
  formContainer: { background: "#fff", padding: "24px", borderRadius: "12px", width: "400px", boxShadow: "0 4px 20px rgba(0,0,0,0.2)" },
  formGroup: { marginBottom: "16px", display: "flex", flexDirection: "column" },
  label: { marginBottom: "6px", fontWeight: "600", color: "#555" },
  input: { padding: "10px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1em" },
  formButtons: { display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "24px" },
  buttonPrimary: { background: "#347cf7", border: "none", padding: "8px 16px", color: "#fff", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", transition: "opacity 0.2s" },
  buttonPrimaryHover: { opacity: 0.85 },
  buttonSecondary: { background: "#eee", border: "none", padding: "8px 16px", color: "#555", borderRadius: "8px", cursor: "pointer", transition: "background 0.2s" },
  buttonSecondaryHover: { background: "#e0e0e0" },
  errorText: { color: "#d93025", fontSize: "0.85rem", marginTop: "4px" },
  fileInput: { marginTop: "6px" }
};

const lineData = [
  { month: "Jan", value: 120 },
  { month: "Feb", value: 190 },
  { month: "Mar", value: 175 },
  { month: "Apr", value: 210 },
  { month: "May", value: 230 },
  { month: "Jun", value: 265 },
  { month: "Jul", value: 300 },
];

const pieData = [
  { name: "Influenza", value: 35 },
  { name: "MMR", value: 25 },
  { name: "HPV", value: 20 },
  { name: "COVID-19", value: 14 },
  { name: "Hepatitis B", value: 6 },
];
const pieColors = ["#347cf7", "#18b482", "#a669f1", "#ffb021", "#f0594a"];

const activities = [
  { name: "Emma Wilson", action: "Received Influenza vaccine", time: "2 hours ago" },
  { name: "James Rodriguez", action: "Scheduled for HPV vaccine", time: "4 hours ago" },
];

// Memoized component for charts to prevent re-rendering on hover
const DashboardCharts = React.memo(({ lineData, pieData, pieColors, styles }) => {
  return (
    <div style={styles.chartsRow}>
      <div style={styles.chartCard}>
        <h3 style={{ marginBottom: "12px" }}>Vaccination Trends</h3>
        <LineChart width={350} height={200} data={lineData}>
          <CartesianGrid stroke="#eee" strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis domain={[0, 350]} />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#007ff7" strokeWidth={3} dot={{ r: 4 }} />
        </LineChart>
      </div>
      <div style={styles.chartCard}>
        <h3 style={{ marginBottom: "12px" }}>Vaccine Distribution</h3>
        <PieChart width={300} height={220}>
          <Pie
            data={pieData}
            dataKey="value"
            cx="50%"
            cy="50%"
            innerRadius={43}
            outerRadius={83}
            label
          >
            {pieData.map((entry, i) => (
              <Cell key={`cell-${i}`} fill={pieColors[i % pieColors.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend
            align="right"
            verticalAlign="middle"
            layout="vertical"
            payload={pieData.map((item, i) => ({
              id: item.name,
              value: item.name,
              type: "square",
              color: pieColors[i],
            }))}
          />
        </PieChart>
      </div>
    </div>
  );
});

const Dashboard = () => {
  // Profile state
  const [profile, setProfile] = useState({
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@example.com",
    phone: "1234567890",
    address: "123 Main St, Springfield",
    image: null,
  });

  const [errors, setErrors] = useState({});
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);

  // State for hover effects
  const [hoveredItem, setHoveredItem] = useState(null);
  const [hoveredDropdownItem, setHoveredDropdownItem] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredButton, setHoveredButton] = useState(null);

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  // Toggle dropdown menu
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  // Validation functions
  const validate = () => {
    let errs = {};
    const nameRegex = /^[A-Za-z]+$/;
    const phoneRegex = /^\d{10}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameRegex.test(formData.firstName)) errs.firstName = "First name must contain only letters";
    if (!nameRegex.test(formData.lastName)) errs.lastName = "Last name must contain only letters";
    if (!emailRegex.test(formData.email)) errs.email = "Invalid email address";
    if (!phoneRegex.test(formData.phone)) errs.phone = "Phone number must be exactly 10 digits";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle file/image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, image: imageUrl }));
    }
  };

  // Save profile changes
  const handleSave = (e) => {
    e.preventDefault();
    if (validate()) {
      setProfile(formData);
      setIsEditing(false);
      setDropdownOpen(false);
    }
  };

  // Cancel editing and revert form data
  const handleCancel = () => {
    setFormData(profile);
    setErrors({});
    setIsEditing(false);
    setDropdownOpen(false);
  };

  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <FaTachometerAlt size={28} /> VaxCare
        </div>
        <nav>
          <ul style={styles.nav}>
            <li style={styles.activeNav}><FaTachometerAlt /> Dashboard</li>
            <li
              style={hoveredItem === 'patients' ? { ...styles.navItem, ...styles.navItemHover } : styles.navItem}
              onMouseEnter={() => setHoveredItem('patients')}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <Link to="/patients" style={{ textDecoration: "none", color: "inherit", display: "flex", alignItems: "center", gap: 15 }}>
                <FaUsers /> Patients
              </Link>
            </li>
            <li
              style={hoveredItem === 'vaccines' ? { ...styles.navItem, ...styles.navItemHover } : styles.navItem}
              onMouseEnter={() => setHoveredItem('vaccines')}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <FaSyringe /> Vaccines
            </li>
            <li
              style={hoveredItem === 'appointments' ? { ...styles.navItem, ...styles.navItemHover } : styles.navItem}
              onMouseEnter={() => setHoveredItem('appointments')}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <FaCalendarAlt /> Appointments
            </li>
            <li
              style={hoveredItem === 'reports' ? { ...styles.navItem, ...styles.navItemHover } : styles.navItem}
              onMouseEnter={() => setHoveredItem('reports')}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <FaClipboardList /> Reports
            </li>
            <li
              style={hoveredItem === 'analytics' ? { ...styles.navItem, ...styles.navItemHover } : styles.navItem}
              onMouseEnter={() => setHoveredItem('analytics')}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <FaChartBar /> Analytics
            </li>
          </ul>
        </nav>
      </aside>

      <div style={styles.main}>
        <header style={styles.header}>
          <h2 style={{ margin: 0 }}>Dashboard</h2>
          <div
            style={styles.userInfo}
            onClick={toggleDropdown}
            tabIndex={0}
            onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
          >
            {profile.firstName} {profile.lastName}
            <span style={styles.avatar}>
              {profile.image ? (
                <img src={profile.image} alt="profile" style={{ width: "100%", height: "100%" }} />
              ) : (
                <FaUserCircle size={32} color="#347cf7" />
              )}
            </span>
            {/* Dropdown menu */}
            {dropdownOpen && (
              <div style={styles.dropdown}>
                <div
                  style={hoveredDropdownItem === 'edit' ? { ...styles.dropdownItem, ...styles.dropdownItemHover } : styles.dropdownItem}
                  onMouseEnter={() => setHoveredDropdownItem('edit')}
                  onMouseLeave={() => setHoveredDropdownItem(null)}
                  onClick={() => { setIsEditing(true); setDropdownOpen(false); }}>
                  <FaEdit /> Edit Profile
                </div>
                <div style={hoveredDropdownItem === 'logout' ? { ...styles.dropdownItem, ...styles.dropdownItemLogout, ...styles.dropdownItemHover } : { ...styles.dropdownItem, ...styles.dropdownItemLogout }}
                  onMouseEnter={() => setHoveredDropdownItem('logout')}
                  onMouseLeave={() => setHoveredDropdownItem(null)}
                  onClick={() => {
                    alert("Logout successful");
                    navigate("/");
                  }}
                >
                  <FaSignOutAlt /> Logout
                </div>
              </div>
            )}
          </div>
        </header>

        {isEditing && (
          <div style={styles.formOverlay} onClick={handleCancel}>
            <form style={styles.formContainer} onClick={e => e.stopPropagation()} onSubmit={handleSave}>
              <h3>Edit Profile</h3>
              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="firstName">First Name</label>
                <input
                  style={styles.input}
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                {errors.firstName && <div style={styles.errorText}>{errors.firstName}</div>}
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="lastName">Last Name</label>
                <input
                  style={styles.input}
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
                {errors.lastName && <div style={styles.errorText}>{errors.lastName}</div>}
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="email">Email</label>
                <input
                  style={styles.input}
                  id="email"
          _200c           name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                {errors.email && <div style={styles.errorText}>{errors.email}</div>}
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="phone">Phone</label>
                <input
                  style={styles.input}
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength="10"
                  required
                />
                {errors.phone && <div style={styles.errorText}>{errors.phone}</div>}
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="address">Address</label>
                <input
                  style={styles.input}
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="profileImage">Profile Image</label>
                <input
                  type="file"
                  accept="image/*"
                  style={styles.fileInput}
                  ref={fileInputRef}
                  onChange={handleImageChange}
                />
              </div>
              <div style={styles.formButtons}>
                <button
                  type="button"
                  onClick={handleCancel}
                  style={hoveredButton === 'cancel' ? { ...styles.buttonSecondary, ...styles.buttonSecondaryHover } : styles.buttonSecondary}
                  onMouseEnter={() => setHoveredButton('cancel')}
                  onMouseLeave={() => setHoveredButton(null)}
                >Cancel</button>
                <button
                  type="submit"
                  style={hoveredButton === 'save' ? { ...styles.buttonPrimary, ...styles.buttonPrimaryHover } : styles.buttonPrimary}
                  onMouseEnter={() => setHoveredButton('save')}
                  onMouseLeave={() => setHoveredButton(null)}
                ><FaEdit /> Save</button>
              </div>
            </form>
          </div>
        )}

        {/* Stat Cards */}
        <div style={styles.statsRow}>
          <div
            style={hoveredCard === 'patients' ? { ...styles.statCard, ...styles.statCardHover } : styles.statCard}
            onMouseEnter={() => setHoveredCard('patients')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <p style={styles.cardTitle}><FaUsers /> Total Patients</p>
            <div style={styles.cardValue}>1,248</div>
            <span style={styles.positive}>+12% from last month</span>
          </div>
          <div
            style={hoveredCard === 'vaccinations' ? { ...styles.statCard, ...styles.statCardHover } : styles.statCard}
            onMouseEnter={() => setHoveredCard('vaccinations')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <p style={styles.cardTitle}><FaSyringe /> Vaccinations Today</p>
            <div style={styles.cardValue}>42</div>
            <span style={styles.positive}>+3 from yesterday</span>
          </div>
          <div
            style={hoveredCard === 'appointments' ? { ...styles.statCard, ...styles.statCardHover } : styles.statCard}
            onMouseEnter={() => setHoveredCard('appointments')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <p style={styles.cardTitle}><FaCalendarAlt /> Upcoming Appointments</p>
            <div style={styles.cardValue}>28</div>
            <span style={styles.negative}>-2 from yesterday</span>
          </div>
          <div
            style={hoveredCard === 'inventory' ? { ...styles.statCard, ...styles.statCardHover } : styles.statCard}
            onMouseEnter={() => setHoveredCard('inventory')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <p style={styles.cardTitle}><FaBoxOpen /> Vaccine Inventory</p>
            <div style={styles.cardValue}>1,542</div>
            <span>5 expiring soon</span>
          </div>
        </div>

        {/* Charts */}
        <DashboardCharts lineData={lineData} pieData={pieData} pieColors={pieColors} styles={styles} />

        {/* Recent Activity */}
        <div style={styles.activityCard}>
          <h3 style={{ margin: 0, marginBottom: "14px" }}>Recent Activity</h3>
          <ul style={styles.activityList}>
            {activities.map((a, i) => (
              <li style={styles.activityItem} key={i}>
                <span style={styles.activityAvatar}><FaUserCircle size={24} color="#347cf7" /></span>
                <span>
                  <strong>{a.name}</strong>
                  <br />
                  {a.action}
                  <br />
                  <small>{a.time}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;





// import React, { useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import Sidebar from "./Sidebar";
// import "./Dashboard.css";

// import {
//   LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
//   PieChart, Pie, Cell, Legend
// } from "recharts";
// import {
//   FaUsers, FaSyringe, FaCalendarAlt,
//   FaChartBar, FaClipboardList, FaBoxOpen, FaUserCircle,
//   FaEdit, FaSignOutAlt
// } from "react-icons/fa";

// /* ===== Dummy Data for Charts ===== */
// const lineData = [
//   { month: "Jan", value: 120 },
//   { month: "Feb", value: 190 },
//   { month: "Mar", value: 175 },
//   { month: "Apr", value: 210 },
//   { month: "May", value: 230 },
//   { month: "Jun", value: 265 },
//   { month: "Jul", value: 300 },
// ];

// const pieData = [
//   { name: "Influenza", value: 35 },
//   { name: "MMR", value: 25 },
//   { name: "HPV", value: 20 },
//   { name: "COVID-19", value: 14 },
//   { name: "Hepatitis B", value: 6 },
// ];
// const pieColors = ["#347cf7", "#18b482", "#a669f1", "#ffb021", "#f0594a"];

// /* ===== Dashboard Component ===== */
// const Dashboard = () => {
//   const [profile, setProfile] = useState({
//     firstName: "Sarah",
//     lastName: "Johnson",
//     email: "sarah.johnson@example.com",
//     phone: "1234567890",
//     address: "123 Main St, Springfield",
//     image: null,
//   });

//   const [errors, setErrors] = useState({});
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState(profile);

//   const fileInputRef = useRef(null);
//   const navigate = useNavigate();

//   const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

//   /* ===== Validation ===== */
//   const validate = () => {
//     let errs = {};
//     const nameRegex = /^[A-Za-z]+$/;
//     const phoneRegex = /^\d{10}$/;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!nameRegex.test(formData.firstName)) errs.firstName = "First name must contain only letters";
//     if (!nameRegex.test(formData.lastName)) errs.lastName = "Last name must contain only letters";
//     if (!emailRegex.test(formData.email)) errs.email = "Invalid email address";
//     if (!phoneRegex.test(formData.phone)) errs.phone = "Phone number must be exactly 10 digits";

//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const imageUrl = URL.createObjectURL(file);
//       setFormData(prev => ({ ...prev, image: imageUrl }));
//     }
//   };

//   const handleSave = (e) => {
//     e.preventDefault();
//     if (validate()) {
//       setProfile(formData);
//       setIsEditing(false);
//       setDropdownOpen(false);
//     }
//   };

//   const handleCancel = () => {
//     setFormData(profile);
//     setErrors({});
//     setIsEditing(false);
//     setDropdownOpen(false);
//   };

//   return (
//     <div className="dashboard">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <main className="dashboard-content">
//         {/* Header */}
//         <header className="dashboard-header">
//           <h1>Dashboard</h1>
//           <div
//             className="user-info"
//             onClick={toggleDropdown}
//             tabIndex={0}
//             onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
//           >
//             {profile.firstName} {profile.lastName}
//             <span className="avatar">
//               {profile.image ? (
//                 <img src={profile.image} alt="profile" />
//               ) : (
//                 <FaUserCircle size={32} color="#347cf7" />
//               )}
//             </span>
//             {dropdownOpen && (
//               <div className="dropdown">
//                 <div onClick={() => { setIsEditing(true); setDropdownOpen(false); }}>
//                   <FaEdit /> Edit Profile
//                 </div>
//                 <div
//                   className="logout"
//                   onClick={() => {
//                     alert("Logout successful");
//                     navigate("/");
//                   }}
//                 >
//                   <FaSignOutAlt /> Logout
//                 </div>
//               </div>
//             )}
//           </div>
//         </header>

//         {/* Profile Edit Modal */}
//         {isEditing && (
//           <div className="form-overlay" onClick={handleCancel}>
//             <form className="form-container" onClick={e => e.stopPropagation()} onSubmit={handleSave}>
//               <h3>Edit Profile</h3>
//               <div className="form-group">
//                 <label>First Name</label>
//                 <input name="firstName" value={formData.firstName} onChange={handleChange} required />
//                 {errors.firstName && <div className="error-text">{errors.firstName}</div>}
//               </div>
//               <div className="form-group">
//                 <label>Last Name</label>
//                 <input name="lastName" value={formData.lastName} onChange={handleChange} required />
//                 {errors.lastName && <div className="error-text">{errors.lastName}</div>}
//               </div>
//               <div className="form-group">
//                 <label>Email</label>
//                 <input type="email" name="email" value={formData.email} onChange={handleChange} required />
//                 {errors.email && <div className="error-text">{errors.email}</div>}
//               </div>
//               <div className="form-group">
//                 <label>Phone</label>
//                 <input type="tel" name="phone" value={formData.phone} onChange={handleChange} maxLength="10" required />
//                 {errors.phone && <div className="error-text">{errors.phone}</div>}
//               </div>
//               <div className="form-group">
//                 <label>Address</label>
//                 <input name="address" value={formData.address} onChange={handleChange} />
//               </div>
//               <div className="form-group">
//                 <label>Profile Image</label>
//                 <input type="file" ref={fileInputRef} onChange={handleImageChange} />
//               </div>
//               <div className="form-actions">
//                 <button type="submit">Save</button>
//                 <button type="button" onClick={handleCancel}>Cancel</button>
//               </div>
//             </form>
//           </div>
//         )}

//         {/* Widgets */}
//         <section className="dashboard-widgets">
//           <div className="widget-card"><FaUsers /> Patients: 120</div>
//           <div className="widget-card"><FaSyringe /> Vaccines: 80</div>
//           <div className="widget-card"><FaCalendarAlt /> Appointments: 15</div>
//           <div className="widget-card"><FaBoxOpen /> Inventory: 250</div>
//         </section>

//         {/* Charts */}
//         <section className="dashboard-charts">
//           <div className="chart-card">
//             <h3>Vaccination Trends</h3>
//             <LineChart width={400} height={250} data={lineData}>
//               <CartesianGrid stroke="#eee" strokeDasharray="3 3" />
//               <XAxis dataKey="month" />
//               <YAxis domain={[0, 350]} />
//               <Tooltip />
//               <Line type="monotone" dataKey="value" stroke="#007ff7" strokeWidth={3} dot={{ r: 4 }} />
//             </LineChart>
//           </div>
//           <div className="chart-card">
//             <h3>Vaccine Distribution</h3>
//             <PieChart width={350} height={250}>
//               <Pie
//                 data={pieData}
//                 dataKey="value"
//                 cx="50%"
//                 cy="50%"
//                 innerRadius={50}
//                 outerRadius={90}
//                 label
//               >
//                 {pieData.map((entry, i) => (
//                   <Cell key={`cell-${i}`} fill={pieColors[i % pieColors.length]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//               <Legend
//                 align="right"
//                 verticalAlign="middle"
//                 layout="vertical"
//                 payload={pieData.map((item, i) => ({
//                   id: item.name,
//                   value: item.name,
//                   type: "square",
//                   color: pieColors[i],
//                 }))}
//               />
//             </PieChart>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// };

// export default Dashboard;
