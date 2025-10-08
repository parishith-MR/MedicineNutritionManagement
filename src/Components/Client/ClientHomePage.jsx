// src/pages/HomePage.js
import React, { useState } from "react";
import ClientProfile from "./ClientProfile";
import MedicineManagement from "./MedicineManagement";
import ChatApp from "./ClientChatApp";
import Feedback from "./ClientFeedback";
import "./ClientHomePage.css"; // We'll create this file next
import NutritionManagement from "./NutritionManagement";

const ClientHomePage = () => {
   // State to manage which component is currently displayed
   const [activeComponent, setActiveComponent] = useState("Profile");

   // Function to render the active component based on state
   const renderComponent = () => {
      switch (activeComponent) {
         case "Profile":
            return <ClientProfile />;
         case "MedicineManagement":
            return <MedicineManagement />;
         case "NutritionManagement":
            return <NutritionManagement />;
         case "ChatApp":
            return <ChatApp />;
         case "Feedback":
            return <Feedback />;
         default:
            return <ClientProfile />;
      }
   };

   return (
      <div className="homepage-container">
         <div className="sidebar">
            <nav>
               <ul>
                  <li>Welcome Client</li>
                  <li onClick={() => setActiveComponent("Profile")}>
                     <a
                        href="#profile"
                        className={
                           activeComponent === "Profile" ? "active" : ""
                        }>
                        Profile
                     </a>
                  </li>

                  <li onClick={() => setActiveComponent("MedicineManagement")}>
                     <a
                        href="#medicine"
                        className={
                           activeComponent === "MedicineManagement"
                              ? "active"
                              : ""
                        }>
                        Medicine Management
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

                  <li onClick={() => setActiveComponent("ChatApp")}>
                     <a
                        href="#chat"
                        className={
                           activeComponent === "ChatApp" ? "active" : ""
                        }>
                        Chat App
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

export default ClientHomePage;
