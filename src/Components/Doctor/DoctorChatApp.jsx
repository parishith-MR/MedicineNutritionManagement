// src/Components/DoctorChatApp.jsx
import React, { useEffect, useState } from "react";
import { db, auth } from "../Firebase";
import { collection, getDocs } from "firebase/firestore";
import ChatWindow from "../ChatWindow";

const DoctorChatApp = () => {
   const [clients, setClients] = useState([]);
   const [doctorEmail, setDoctorEmail] = useState(null);
   const [selectedClient, setSelectedClient] = useState(null);

   useEffect(() => {
      const unsubscribe = auth.onAuthStateChanged((user) => {
         if (user) {
            setDoctorEmail(user.email);
            fetchClients();
         }
      });
      return () => unsubscribe();
   }, []);

   const fetchClients = async () => {
      try {
         const querySnapshot = await getDocs(collection(db, "clients"));
         const list = querySnapshot.docs.map((doc) => doc.data());
         setClients(list);
      } catch (err) {
         console.error("Error fetching clients:", err);
      }
   };

   return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
         <div className="max-w-7xl mx-auto">
            {/* Header Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
               <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Doctor Chat
               </h2>
               <p className="text-lg text-gray-600">
                  Welcome,{" "}
                  <span className="font-semibold text-green-600">
                     {doctorEmail}
                  </span>
               </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               {/* Clients List Panel */}
               <div className="lg:col-span-1">
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                     <h4 className="text-xl font-semibold text-gray-800 mb-4">
                        Patient List
                     </h4>
                     <div className="space-y-3 max-h-96 overflow-y-auto">
                        {clients.map((c, index) => (
                           <div
                              key={index}
                              className={`p-4 rounded-xl border-2 transition-all cursor-pointer hover:shadow-md ${
                                 selectedClient === c.email
                                    ? "border-green-500 bg-green-50"
                                    : "border-gray-200 hover:border-green-300"
                              }`}>
                              <div className="flex items-center justify-between">
                                 <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                       <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                          {c.name
                                             ?.split(" ")
                                             .map((n) => n[0])
                                             .join("") || "PT"}
                                       </div>
                                       <span className="font-semibold text-gray-800">
                                          {c.name}
                                       </span>
                                    </div>
                                    <p className="text-sm text-gray-600 ml-13">
                                       {c.email}
                                    </p>
                                 </div>
                                 <button
                                    onClick={() => setSelectedClient(c.email)}
                                    className="ml-3 bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-lg transition-colors shadow-sm">
                                    Chat
                                 </button>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>

               {/* Chat Window Panel */}
               <div className="lg:col-span-2">
                  {selectedClient && doctorEmail ? (
                     <div className="bg-white rounded-2xl shadow-lg p-6">
                        <ChatWindow
                           currentUserEmail={doctorEmail}
                           selectedUserEmail={selectedClient}
                        />
                     </div>
                  ) : (
                     <div className="bg-white rounded-2xl shadow-lg p-12 flex items-center justify-center h-full min-h-96">
                        <div className="text-center text-gray-400">
                           <svg
                              className="w-20 h-20 mx-auto mb-4 text-gray-300"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24">
                              <path
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 strokeWidth={2}
                                 d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                              />
                           </svg>
                           <p className="text-lg font-medium">
                              Select a patient to start chatting
                           </p>
                        </div>
                     </div>
                  )}
               </div>
            </div>
         </div>
      </div>
   );
};

export default DoctorChatApp;
