// src/pages/HomePage.js
import React, { useState } from "react";
import Profile from "./AdminProfile";
import Feedback from "./AdminFeedback";
import "./AdminHomePage.css"; // We'll create this file next
import NutritionManagement from "./NutritionManagement";

const AdminHomePage = () => {
   // State to manage which component is currently displayed
   const [activeComponent, setActiveComponent] = useState("Profile");

   // Function to render the active component based on state
   const renderComponent = () => {
      switch (activeComponent) {
         case "Profile":
            return <Profile />;
         case "NutritionManagement":
            return <NutritionManagement />;
         case "Feedback":
            return <Feedback />;
         default:
            return <Profile />;
      }
   };

   return (
      <div className="homepage-container">
         <div className="sidebar">
            <nav>
               <ul>
                  <li onClick={() => setActiveComponent("Profile")}>
                     <a
                        href="#profile"
                        className={
                           activeComponent === "Profile" ? "active" : ""
                        }>
                        Profile
                     </a>
                  </li>
                  <li onClick={() => setActiveComponent("NutritionManagement")}>
                     <a
                        href="#nutrition"
                        className={
                           activeComponent === "NutritionManagement"
                              ? "active"
                              : ""
                        }>
                        Nutrition Management
                     </a>
                  </li>
                  <li onClick={() => setActiveComponent("Feedback")}>
                     <a
                        href="#feedback"
                        className={
                           activeComponent === "Feedback" ? "active" : ""
                        }>
                        Feedback
                     </a>
                  </li>
               </ul>
            </nav>
         </div>
         <div className="main-content">{renderComponent()}</div>
      </div>
   );
};

export default AdminHomePage;
