import React, { useState } from "react";
import Profile from "./DoctorProfile";
import ChatApp from "./DoctorChatApp";
import Feedback from "./DoctorFeedback";
import "./DoctorHomePage.css";

const DoctorHomePage = () => {
   const [activeComponent, setActiveComponent] = useState("Profile");
   const renderComponent = () => {
      switch (activeComponent) {
         case "Profile":
            return <Profile />;
         case "ChatApp":
            return <ChatApp />;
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
                  <li>Welcome Doctor</li>
                  <li onClick={() => setActiveComponent("Profile")}>
                     <a
                        href="#profile"
                        className={
                           activeComponent === "Profile" ? "active" : ""
                        }>
                        Profile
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

export default DoctorHomePage;
