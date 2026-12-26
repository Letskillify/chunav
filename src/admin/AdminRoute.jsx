import React from "react";
import AdminAuthGate from "./AdminAuthGate.jsx";
import AdminPanel from "./AdminPenal.jsx";

const AdminRoute = () => (
  <AdminAuthGate>
    <AdminPanel />
  </AdminAuthGate>
);

export default AdminRoute;
