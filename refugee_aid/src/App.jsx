import React from "react";
import { Routes, Route } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Contact from "./pages/Contact";
import AidRequest from "./pages/AidRequest";
import UserDashboard from "./pages/UserDashboard";
import VolunteerDashboard from "./pages/VolunteerDashboard";
import VolunteerForm from "./pages/VolunteerForm"
import RefugeeDetails from "./pages/refugee/RefugeeDetails";
const App = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/request-help" element={<AidRequest />} />
      </Route>

      {/* Admin User & Volunteer Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/volunteer-form" element={<VolunteerForm/>}/>
      <Route path="/user-dashboard" element={<UserDashboard />} />
<Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />
 <Route path="/refugee/:id" element={<RefugeeDetails />} />
    </Routes>
  );
};

export default App;