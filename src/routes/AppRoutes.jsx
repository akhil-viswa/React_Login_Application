import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Lazy-loaded pages
const Counter = React.lazy(() => import("../pages/Counter"));
const Login = React.lazy(() => import("../login/Login"));
const User = React.lazy(() => import("../pages/Form"));
const UserDetails = React.lazy(() => import("../pages/UserDetails"));
const UserEdit = React.lazy(() => import("../pages/UserEdit"));
const HomeScreen = React.lazy(() => import("../pages/HomeScreen"));

const Loader = () => (
  <div className="text-center mt-5">Loading...</div>
);

function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/login" element={<Login />} />
        <Route path="/User" element={<User />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/user-details" element={<UserDetails />} />
        <Route path="/user-edit/:id" element={<UserEdit />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
