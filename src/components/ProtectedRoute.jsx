// ProtectedRoute.js
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ token, children }) {
  if (!token) {
    // User is not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }
  // User is logged in, render the protected component
  return children;
}
