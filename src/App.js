import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Components/LoginPage";
import AdminHomePage from "./Components/Admin/AdminHomePage";
import DoctorHomePage from "./Components/Doctor/DoctorHomePage";
import ClientHomePage from "./Components/Client/ClientHomePage";

function App() {
   return (
      <Router>
         <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/admin-dashboard" element={<AdminHomePage />} />
            <Route path="/doctor-dashboard" element={<DoctorHomePage />} />
            <Route path="/client-dashboard" element={<ClientHomePage />} />
         </Routes>
      </Router>
   );
}

export default App;
