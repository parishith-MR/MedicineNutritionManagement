// src/components/Profile.jsx
import React, { useEffect, useState } from "react";
import { auth } from "../Firebase";
import "./DoctorProfile.css";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const DoctorProfile = () => {
   const [user, setUser] = useState(null);
   const navigate = useNavigate(); // ✅ For redirect

   useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
         setUser(currentUser);
         if (!currentUser) {
            // ✅ Redirect to login if not logged in
            navigate("/");
         }
      });
      return () => unsubscribe();
   }, [navigate]);

   const handleLogout = async () => {
      try {
         await signOut(auth);
         navigate("/"); // ✅ Redirect to login after logout
      } catch (err) {
         console.error("Error logging out:", err);
      }
   };

   return (
      <div className="Profiles">
         {user ? (
            <div className="profile-container">
               <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Welcome, {user.displayName} Doctor
               </h1>
               {user?.photoURL && (
                  <div className="profile-image-wrapper">
                     <img
                        src={user.photoURL}
                        alt="profile"
                        className="profile-image"
                     />
                  </div>
               )}
               <p className="profile-email">Email: {user.email}</p>
               <button onClick={handleLogout} className="logout-button">
                  Logout
               </button>
            </div>
         ) : (
            <h3 className="no-user-message">No user is logged in.</h3>
         )}
      </div>
   );
};

export default DoctorProfile;
