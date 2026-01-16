// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import "./First_Page.css";

// const images = [
//   "/images/vaccine1.jpg",
//   "/images/vaccine2.jpg",
//   "/images/vaccine3.jpg",
// ];

// function First_Page() {
//   const navigate = useNavigate();
//   const [currentImage, setCurrentImage] = useState(0);

//   useEffect(() => {
//     AOS.init({ duration: 1000 });
//   }, []);

//   // Change image every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImage((prev) => (prev + 1) % images.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="first-page">
//       {/* Navbar */}
//       <nav className="navbar">
//         <div className="navbar-left">
//           <span className="logo">VaccinationMS</span>
//         </div>
//         <div className="navbar-center">
//           <a href="#" className="nav-link active">Home</a>
//           <a href="#" className="nav-link">Vaccine</a>
//           <a href="#" className="nav-link">Reports</a>
//         </div>
//         <div className="navbar-right">
//           <button className="login-btn" onClick={() => navigate("/auth")}>Login</button>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="hero">
//         <div className="hero-content">
//           <h1 className="hero-title">Care After Birth</h1>
//           <p className="hero-subtitle">Ensure a healthy start for your baby. Vaccinate on time!</p>
//           <button className="hero-btn" onClick={() => navigate("/auth")}>Get Started</button>
//         </div>
//         <div className="hero-image">
//           <img src={images[currentImage]} alt="Vaccination" />
//         </div>
//       </section>

//       {/* Powerful Features Section */}
//       <section className="features">
//         <div className="features-header" data-aos="fade-up">
//           <h2>Powerful Features</h2>
//           <p>Everything you need to manage vaccinations efficiently</p>
//         </div>
//         <div className="features-cards">
//           <div className="feature-card" data-aos="fade-up" data-aos-delay="100">
//             <div className="feature-icon">👨‍👩‍👧</div>
//             <h3>Patient Management</h3>
//             <p>Track patient vaccination history, schedule appointments, and send reminders automatically.</p>
//           </div>
//           <div className="feature-card" data-aos="fade-up" data-aos-delay="200">
//             <div className="feature-icon">💊</div>
//             <h3>Inventory Tracking</h3>
//             <p>Real-time vaccine inventory management with expiration alerts and batch tracking.</p>
//           </div>
//           <div className="feature-card" data-aos="fade-up" data-aos-delay="300">
//             <div className="feature-icon">📊</div>
//             <h3>Comprehensive Reporting</h3>
//             <p>Generate detailed reports for compliance, coverage rates, and operational insights.</p>
//           </div>
//         </div>
//       </section>


//       {/* How It Works Section */}
// <section className="how-it-works">
//   <div className="how-header" data-aos="fade-up">
//     <h2>How It Works</h2>
//     <p>Simple steps to manage your vaccination program</p>
//   </div>
//   <div className="how-steps">
//     <div className="how-step" data-aos="fade-up" data-aos-delay="100">
//       <div className="step-number">1</div>
//       <h3>Register Patients</h3>
//       <p>Add patient details including demographics and medical history.</p>
//     </div>
//     <div className="how-step" data-aos="fade-up" data-aos-delay="200">
//       <div className="step-number">2</div>
//       <h3>Schedule Vaccinations</h3>
//       <p>Plan vaccination schedules based on recommended guidelines.</p>
//     </div>
//     <div className="how-step" data-aos="fade-up" data-aos-delay="300">
//       <div className="step-number">3</div>
//       <h3>Track & Monitor</h3>
//       <p>Monitor vaccination progress and generate compliance reports.</p>
//     </div>
//   </div>
// </section>

// {/* Testimonials Section */}
// <section className="testimonials">
//   <div className="test-header" data-aos="fade-up">
//     <h2>Trusted by Healthcare Professionals</h2>
//   </div>
//   <div className="testimonial-cards">
//     <div className="testimonial-card" data-aos="fade-right">
//       <div className="testimonial-profile">
//         <img src="/images/doctor1.jpg" alt="Dr. Sarah Johnson" />
//         <div>
//           <h4>Dr. Sarah Johnson</h4>
//           <p>Pediatrician</p>
//         </div>
//       </div>
//       <p className="testimonial-text">
//         "VaxCare has transformed how we manage vaccinations in our clinic. The automated reminders have significantly improved our patient compliance rates."
//       </p>
//     </div>
//     <div className="testimonial-card" data-aos="fade-left">
//       <div className="testimonial-profile">
//         <img src="/images/admin1.jpg" alt="Michael Rodriguez" />
//         <div>
//           <h4>Michael Rodriguez</h4>
//           <p>Public Health Administrator</p>
//         </div>
//       </div>
//       <p className="testimonial-text">
//         "The reporting features in VaxCare have made it incredibly easy to track vaccination coverage across our district and identify areas needing attention."
//       </p>
//     </div>
//   </div>
// </section>

// {/* Footer Section */}
// <footer className="footer">
//   <div className="footer-container">
//     <div className="footer-links">
//       <div className="footer-column">
//         <h4>Solutions</h4>
//         <ul>
//           <li><a href="#">Clinics</a></li>
//           <li><a href="#">Hospitals</a></li>
//           <li><a href="#">Public Health</a></li>
//         </ul>
//       </div>
//       <div className="footer-column">
//         <h4>Support</h4>
//         <ul>
//           <li><a href="#">Documentation</a></li>
//           <li><a href="#">Guides</a></li>
//           <li><a href="#">Contact Us</a></li>
//         </ul>
//       </div>
//       <div className="footer-column">
//         <h4>Company</h4>
//         <ul>
//           <li><a href="#">About</a></li>
//           <li><a href="#">Careers</a></li>
//         </ul>
//       </div>
//     </div>

//     <div className="footer-bottom">
//       <p>&copy; 2025 VaxCare. All rights reserved.</p>
//       <div className="footer-socials">
//         <a href="#"><i className="fab fa-facebook-f"></i></a>
//         <a href="#"><i className="fab fa-twitter"></i></a>
//         <a href="#"><i className="fab fa-instagram"></i></a>
//       </div>
//     </div>
//   </div>
// </footer>



//     </div>
//   );
// }

// export default First_Page;





// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import "./First_Page.css";

// const images = [
//   "https://images.unsplash.com/photo-1612277795307-1c00a9d128e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
//   "https://images.unsplash.com/photo-1585435557343-849f7b3c6eb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
//   "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80",
// ];

// function First_Page() {
//   const navigate = useNavigate();
//   const [currentImage, setCurrentImage] = useState(0);

//   useEffect(() => {
//     AOS.init({ duration: 1000 });
//   }, []);

//   // Change image every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImage((prev) => (prev + 1) % images.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="first-page">
//       {/* Navbar */}
//       <nav className="navbar">
//         <div className="navbar-left">
//           <span className="logo">VaccinationMS</span>
//         </div>
//         <div className="navbar-center">
//           <a href="#" className="nav-link active">Home</a>
//           <a href="#" className="nav-link">Vaccine</a>
//           <a href="#" className="nav-link">Reports</a>
//         </div>
//         <div className="navbar-right">
//           <button className="login-btn" onClick={() => navigate("/auth")}>Login</button>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="hero">
//         <div className="hero-content" data-aos="fade-right">
//           <h1 className="hero-title">Care After Birth</h1>
//           <p className="hero-subtitle">Ensure a healthy start for your baby with timely vaccinations!</p>
//           <button className="hero-btn" onClick={() => navigate("/auth")}>Get Started</button>
//         </div>
//         <div className="hero-image" data-aos="fade-left">
//           <img src={images[currentImage]} alt="Vaccination" />
//         </div>
//       </section>

//       {/* Powerful Features Section */}
//       <section className="features">
//         <div className="features-header" data-aos="fade-up">
//           <h2>Powerful Features</h2>
//           <p>Everything you need to manage vaccinations efficiently</p>
//         </div>
//         <div className="features-cards">
//           <div className="feature-card" data-aos="fade-up" data-aos-delay="100">
//             <div className="feature-icon">👨‍👩‍👧</div>
//             <h3>Patient Management</h3>
//             <p>Track patient vaccination history, schedule appointments, and send reminders automatically.</p>
//           </div>
//           <div className="feature-card" data-aos="fade-up" data-aos-delay="200">
//             <div className="feature-icon">💊</div>
//             <h3>Inventory Tracking</h3>
//             <p>Real-time vaccine inventory management with expiration alerts and batch tracking.</p>
//           </div>
//           <div className="feature-card" data-aos="fade-up" data-aos-delay="300">
//             <div className="feature-icon">📊</div>
//             <h3>Comprehensive Reporting</h3>
//             <p>Generate detailed reports for compliance, coverage rates, and operational insights.</p>
//           </div>
//         </div>
//       </section>

//       {/* How It Works Section */}
//       <section className="how-it-works">
//         <div className="how-header" data-aos="fade-up">
//           <h2>How It Works</h2>
//           <p>Simple steps to manage your vaccination program</p>
//         </div>
//         <div className="how-steps">
//           <div className="how-step" data-aos="fade-up" data-aos-delay="100">
//             <div className="step-number">1</div>
//             <h3>Register Patients</h3>
//             <p>Add patient details including demographics and medical history.</p>
//           </div>
//           <div className="how-step" data-aos="fade-up" data-aos-delay="200">
//             <div className="step-number">2</div>
//             <h3>Schedule Vaccinations</h3>
//             <p>Plan vaccination schedules based on recommended guidelines.</p>
//           </div>
//           <div className="how-step" data-aos="fade-up" data-aos-delay="300">
//             <div className="step-number">3</div>
//             <h3>Track & Monitor</h3>
//             <p>Monitor vaccination progress and generate compliance reports.</p>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="testimonials">
//         <div className="test-header" data-aos="fade-up">
//           <h2>Trusted by Healthcare Professionals</h2>
//         </div>
//         <div className="testimonial-cards">
//           <div className="testimonial-card" data-aos="fade-right">
//             <div className="testimonial-profile">
//               <img src="https://images.unsplash.com/photo-1612349317150-5415e296f4c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Dr. Sarah Johnson" />
//               <div>
//                 <h4>Dr. Sarah Johnson</h4>
//                 <p>Pediatrician</p>
//               </div>
//             </div>
//             <p className="testimonial-text">
//               "VaccinationMS has transformed how we manage vaccinations in our clinic. The automated reminders have significantly improved our patient compliance rates."
//             </p>
//           </div>
//           <div className="testimonial-card" data-aos="fade-left">
//             <div className="testimonial-profile">
//               <img src="https://images.unsplash.com/photo-1622252053435-9f7473e6956a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Michael Rodriguez" />
//               <div>
//                 <h4>Michael Rodriguez</h4>
//                 <p>Public Health Administrator</p>
//               </div>
//             </div>
//             <p className="testimonial-text">
//               "The reporting features in VaccinationMS have made it incredibly easy to track vaccination coverage across our district and identify areas needing attention."
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Footer Section */}
//       <footer className="footer">
//         <div className="footer-container">
//           <div className="footer-links">
//             <div className="footer-column">
//               <h4>Solutions</h4>
//               <ul>
//                 <li><a href="#">Clinics</a></li>
//                 <li><a href="#">Hospitals</a></li>
//                 <li><a href="#">Public Health</a></li>
//               </ul>
//             </div>
//             <div className="footer-column">
//               <h4>Support</h4>
//               <ul>
//                 <li><a href="#">Documentation</a></li>
//                 <li><a href="#">Guides</a></li>
//                 <li><a href="#">Contact Us</a></li>
//               </ul>
//             </div>
//             <div className="footer-column">
//               <h4>Company</h4>
//               <ul>
//                 <li><a href="#">About</a></li>
//                 <li><a href="#">Careers</a></li>
//               </ul>
//             </div>
//           </div>

//           <div className="footer-bottom">
//             <p>&copy; 2025 VaccinationMS. All rights reserved.</p>
//             <div className="footer-socials">
//               <a href="#"><i className="fab fa-facebook-f"></i></a>
//               <a href="#"><i className="fab fa-twitter"></i></a>
//               <a href="#"><i className="fab fa-instagram"></i></a>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default First_Page;





import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "./First_Page.css";
import image from './assets/Vaccination Images/Vax1.png'
import image1 from './assets/Vaccination Images/Vax2.png'
import image2 from './assets/Vaccination Images/Vax3.png'
import image3 from './assets/Vaccination Images/Vax4.png'

const images = [
  image,
  image1,
  image2,
  image3
];
function First_Page() {
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    AOS.init({ 
      duration: 1000,
      once: true
    });
  }, []);

  // Change image every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="first-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-left">
          <span className="logo">e-Immunization</span>
        </div>
        <div className="navbar-center">
          <a href="#" className="nav-link active">Home</a>
          <a href="#" className="nav-link">Vaccine</a>
          <a href="#" className="nav-link">Reports</a>
          <a href="#" className="nav-link">About</a>
        </div>
        <div className="navbar-right">
          <button className="login-btn" onClick={() => navigate("/auth")}>Login</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Protecting Lives Through Vaccination</h1>
          <p className="hero-subtitle">Comprehensive vaccination management system for healthcare providers. Schedule, track, and manage immunizations efficiently.</p>
          <button className="hero-btn" onClick={() => navigate("/auth")}>Get Started</button>
          <div className="hero-stats">
            <div className="stat">
              <h3>50K+</h3>
              <p>Patients Served</p>
            </div>
            <div className="stat">
              <h3>200+</h3>
              <p>Healthcare Partners</p>
            </div>
            <div className="stat">
              <h3>99%</h3>
              <p>Compliance Rate</p>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-container">
            <img src={images[currentImage]} alt="Vaccination" />
            <div className="image-overlay"></div>
          </div>
        </div>
      </section>

      {/* Powerful Features Section */}
      <section className="features">
        <div className="features-header" data-aos="fade-up">
          <h2>Powerful Features</h2>
          <p>Everything you need to manage vaccinations efficiently</p>
        </div>
        <div className="features-cards">
          <div className="feature-card" data-aos="fade-up" data-aos-delay="100">
            <div className="feature-icon">
              <img src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png" alt="Patient Management" />
            </div>
            <h3>Patient Management</h3>
            <p>Track patient vaccination history, schedule appointments, and send reminders automatically.</p>
          </div>
          <div className="feature-card" data-aos="fade-up" data-aos-delay="200">
            <div className="feature-icon">
              <img src="https://cdn-icons-png.flaticon.com/512/3142/3142026.png" alt="Inventory Tracking" />
            </div>
            <h3>Inventory Tracking</h3>
            <p>Real-time vaccine inventory management with expiration alerts and batch tracking.</p>
          </div>
          <div className="feature-card" data-aos="fade-up" data-aos-delay="300">
            <div className="feature-icon">
              <img src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png" alt="Reporting" />
            </div>
            <h3>Comprehensive Reporting</h3>
            <p>Generate detailed reports for compliance, coverage rates, and operational insights.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      {/* <section className="how-it-works">
        <div className="how-header" data-aos="fade-up">
          <h2>How VaxCare Works</h2>
          <p>Simple steps to manage your vaccination program efficiently</p>
        </div>
        <div className="how-steps">
          <div className="how-step" data-aos="fade-up" data-aos-delay="100">
            <div className="step-number">1</div>
            <div className="step-image">
              <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Register Patients" />
            </div>
            <h3>Register Patients</h3>
            <p>Add patient details including demographics and medical history securely.</p>
          </div>
          <div className="how-step" data-aos="fade-up" data-aos-delay="200">
            <div className="step-number">2</div>
            <div className="step-image">
              <img src="https://images.unsplash.com/photo-1584467735871-8db9ac8e5e3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Schedule Vaccinations" />
            </div>
            <h3>Schedule Vaccinations</h3>
            <p>Plan vaccination schedules based on recommended guidelines and protocols.</p>
          </div>
          <div className="how-step" data-aos="fade-up" data-aos-delay="300">
            <div className="step-number">3</div>
            <div className="step-image">
              <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Track & Monitor" />
            </div>
            <h3>Track & Monitor</h3>
            <p>Monitor vaccination progress and generate compliance reports effortlessly.</p>
          </div>
        </div>
      </section> */}

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="test-header" data-aos="fade-up">
          <h2>Trusted by Healthcare Professionals</h2>
          <p>See what healthcare providers are saying about VaxCare</p>
        </div>
        <div className="testimonial-cards">
          <div className="testimonial-card" data-aos="fade-right">
            <div className="testimonial-profile">
              <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Dr. Sarah Johnson" />
              <div>
                <h4>Dr. Sarah Johnson</h4>
                <p>Pediatrician, City Hospital</p>
              </div>
            </div>
            <p className="testimonial-text">
              "VaxCare has transformed how we manage vaccinations in our clinic. The automated reminders have significantly improved our patient compliance rates by 40%."
            </p>
          </div>
          <div className="testimonial-card" data-aos="fade-left">
            <div className="testimonial-profile">
              <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Michael Rodriguez" />
              <div>
                <h4>Michael Rodriguez</h4>
                <p>Public Health Administrator</p>
              </div>
            </div>
            <p className="testimonial-text">
              "The reporting features in VaxCare have made it incredibly easy to track vaccination coverage across our district and identify areas needing attention."
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content" data-aos="fade-up">
          <h2>Ready to Transform Your Vaccination Management?</h2>
          <p>Join hundreds of healthcare providers using VaxCare to streamline their immunization programs</p>
          <button className="cta-btn" onClick={() => navigate("/auth")}>Start Free Trial</button>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-main">
            <div className="footer-brand">
              <h3>VaxCare</h3>
              <p>Comprehensive vaccination management system for modern healthcare providers.</p>
              <div className="footer-socials">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Solutions</h4>
                <ul>
                  <li><a href="#">Clinics</a></li>
                  <li><a href="#">Hospitals</a></li>
                  <li><a href="#">Public Health</a></li>
                  <li><a href="#">Schools</a></li>
                </ul>
              </div>
              <div className="footer-column">
                <h4>Support</h4>
                <ul>
                  <li><a href="#">Documentation</a></li>
                  <li><a href="#">Guides</a></li>
                  <li><a href="#">Contact Us</a></li>
                  <li><a href="#">Help Center</a></li>
                </ul>
              </div>
              <div className="footer-column">
                <h4>Company</h4>
                <ul>
                  <li><a href="#">About</a></li>
                  <li><a href="#">Careers</a></li>
                  <li><a href="#">Blog</a></li>
                  <li><a href="#">Press</a></li>
                </ul>
              </div>
              <div className="footer-column">
                <h4>Legal</h4>
                <ul>
                  <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">Terms of Service</a></li>
                  <li><a href="#">Security</a></li>
                  <li><a href="#">Compliance</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2025 VaxCare. All rights reserved.</p>
            <div className="footer-extra">
              <span>Built for better healthcare</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default First_Page;