import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import PrivateRoute from "../auth/PrivateRoute";

// Lazy-loaded pages
const Counter = React.lazy(() => import("../pages/Counter"));
const Login = React.lazy(() => import("../login/Login"));
const User = React.lazy(() => import("../pages/Form"));
const UserDetails = React.lazy(() => import("../pages/UserDetails"));
const UserEdit = React.lazy(() => import("../pages/UserEdit"));
const HomeScreen = React.lazy(() => import("../pages/HomeScreen"));
const NotFound = React.lazy(() => import("../pages/NotFound"));
const Loader = () => (
  <div className="text-center mt-5">Loading...</div>
);

function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/login" element={<Login />} />
        <Route path="/User" element={<PrivateRoute><User /></PrivateRoute>} />
        <Route path="/counter" element={<PrivateRoute><Counter /></PrivateRoute>} />
        <Route path="/user-details" element={<PrivateRoute><UserDetails /></PrivateRoute>} />
        <Route path="/user-edit/:id" element={<PrivateRoute><UserEdit /></PrivateRoute>} />
        <Route path="*" element={<NotFound />} /> {/* Catch-all 404 route */}
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
