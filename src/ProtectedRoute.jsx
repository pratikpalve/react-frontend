import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("userLoggedIn");
  if (!isLoggedIn) {
    alert("Please login first!");
    return <Navigate to="/" />;
  }
  return children;
};

export default ProtectedRoute;
