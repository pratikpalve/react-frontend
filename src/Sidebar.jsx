import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaSyringe,
  FaCalendarAlt,
  FaClipboardList,
  FaChartBar,
  FaBoxOpen,
} from "react-icons/fa";
import "./Dashboard.css"; // same CSS file

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/dashboard" },
    { name: "Patients", icon: <FaUsers />, path: "/patients" },
    { name: "Vaccines", icon: <FaSyringe />, path: "/vaccines" },
    { name: "Appointments", icon: <FaCalendarAlt />, path: "/appointments" },
    { name: "Reports", icon: <FaClipboardList />, path: "/reports" },
    { name: "Analytics", icon: <FaChartBar />, path: "/analytics" }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <FaTachometerAlt size={28} /> VaxCare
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
  );
};

export default Sidebar;
