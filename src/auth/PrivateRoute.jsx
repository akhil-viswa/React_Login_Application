import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // check for token

  if (!token) {
    return <Navigate to="/login" />; // redirect if not authenticated
  }

  return children; // render protected component
};

export default PrivateRoute;
