import React, { useState, useEffect } from "react";
import { auth, db } from "../Firebase";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

const MedicineManagement = () => {
   const [user, setUser] = useState(null);
   const [medicines, setMedicines] = useState([]);
   const [medicineName, setMedicineName] = useState("");
   const [dosage, setDosage] = useState("");
   const [hour, setHour] = useState("8");
   const [minute, setMinute] = useState("00");
   const [period, setPeriod] = useState("AM");

   useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
         if (currentUser) {
            setUser(currentUser);
            fetchMedicines(currentUser.email);
         } else {
            setUser(null);
            setMedicines([]);
         }
      });
      return () => unsubscribe();
   }, []);

   const fetchMedicines = async (email) => {
      try {
         const q = query(
            collection(db, "medicines"),
            where("userEmail", "==", email)
         );
         const querySnapshot = await getDocs(q);
         const medList = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
         }));
         setMedicines(medList);
      } catch (error) {
         console.error("Error fetching medicines:", error);
      }
   };

   const handleAddMedicine = async (e) => {
      e.preventDefault();
      if (!user) return alert("Please login first.");

      const timing = `${hour}:${minute} ${period}`;

      try {
         await addDoc(collection(db, "medicines"), {
            userEmail: user.email,
            receiverEmail: user.email,
            medicineName,
            dosage,
            timing,
            createdAt: new Date(),
         });

         alert("Medicine added successfully!");
         setMedicineName("");
         setDosage("");
         setHour("8");
         setMinute("00");
         setPeriod("AM");

         fetchMedicines(user.email);
      } catch (error) {
         console.error("Error adding medicine:", error);
      }
   };

   return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
         <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
               <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
                  <span className="text-3xl">💊</span>
               </div>
               <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  Medicine Management
               </h2>
               <p className="text-gray-600">
                  Track and manage your medications effortlessly
               </p>
            </div>

            {user ? (
               <>
                  {/* User Info Card */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
                     <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                           {user.email.charAt(0).toUpperCase()}
                        </div>
                        <div>
                           <p className="text-sm text-gray-500">Logged in as</p>
                           <p className="font-semibold text-gray-800">
                              {user.email}
                           </p>
                        </div>
                     </div>
                  </div>

                  {/* Add Medicine Form */}
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
                     <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                        <span className="mr-2">➕</span> Add New Medicine
                     </h3>

                     <form onSubmit={handleAddMedicine} className="space-y-5">
                        <div>
                           <label className="block text-sm font-semibold text-gray-700 mb-2">
                              Medicine Name
                           </label>
                           <input
                              type="text"
                              value={medicineName}
                              onChange={(e) => setMedicineName(e.target.value)}
                              required
                              placeholder="e.g., Aspirin"
                              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                           />
                        </div>

                        <div>
                           <label className="block text-sm font-semibold text-gray-700 mb-2">
                              Dosage
                           </label>
                           <input
                              type="text"
                              value={dosage}
                              onChange={(e) => setDosage(e.target.value)}
                              required
                              placeholder="e.g., 500mg"
                              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                           />
                        </div>

                        <div>
                           <label className="block text-sm font-semibold text-gray-700 mb-2">
                              ⏰ Reminder Time
                           </label>
                           <div className="flex space-x-3">
                              <select
                                 value={hour}
                                 onChange={(e) => setHour(e.target.value)}
                                 className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white">
                                 {Array.from({ length: 12 }, (_, i) => (
                                    <option key={i + 1} value={i + 1}>
                                       {i + 1}
                                    </option>
                                 ))}
                              </select>

                              <select
                                 value={minute}
                                 onChange={(e) => setMinute(e.target.value)}
                                 className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white">
                                 {Array.from({ length: 60 }, (_, i) => (
                                    <option
                                       key={i}
                                       value={i.toString().padStart(2, "0")}>
                                       {i.toString().padStart(2, "0")}
                                    </option>
                                 ))}
                              </select>

                              <select
                                 value={period}
                                 onChange={(e) => setPeriod(e.target.value)}
                                 className="flex-1 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white">
                                 <option value="AM">AM</option>
                                 <option value="PM">PM</option>
                              </select>
                           </div>
                        </div>

                        <button
                           type="submit"
                           className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
                           Add Medicine
                        </button>
                     </form>
                  </div>

                  {/* Medicines List */}
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                     <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                        <span className="mr-2">📋</span> Your Medicines
                        <span className="ml-auto text-sm font-normal bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                           {medicines.length}{" "}
                           {medicines.length === 1 ? "item" : "items"}
                        </span>
                     </h3>

                     {medicines.length === 0 ? (
                        <div className="text-center py-12">
                           <div className="text-6xl mb-4">💊</div>
                           <p className="text-gray-500">
                              No medicines added yet
                           </p>
                           <p className="text-sm text-gray-400 mt-1">
                              Add your first medicine to get started
                           </p>
                        </div>
                     ) : (
                        <div className="space-y-3">
                           {medicines.map((med) => (
                              <div
                                 key={med.id}
                                 className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 rounded-xl p-4 hover:shadow-md transition-all duration-200">
                                 <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                       <h4 className="font-bold text-gray-800 text-lg mb-1">
                                          {med.medicineName}
                                       </h4>
                                       <div className="space-y-1">
                                          <p className="text-sm text-gray-600 flex items-center">
                                             <span className="mr-2">💊</span>
                                             <span className="font-medium">
                                                Dosage:
                                             </span>
                                             <span className="ml-1">
                                                {med.dosage}
                                             </span>
                                          </p>
                                          <p className="text-sm text-gray-600 flex items-center">
                                             <span className="mr-2">⏰</span>
                                             <span className="font-medium">
                                                Time:
                                             </span>
                                             <span className="ml-1">
                                                {med.timing}
                                             </span>
                                          </p>
                                          <p className="text-sm text-gray-600 flex items-center">
                                             <span className="mr-2">📧</span>
                                             <span className="font-medium">
                                                Reminder to:
                                             </span>
                                             <span className="ml-1">
                                                {med.receiverEmail}
                                             </span>
                                          </p>
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           ))}
                        </div>
                     )}
                  </div>
               </>
            ) : (
               <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 text-center">
                  <div className="text-6xl mb-4">🔒</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                     Welcome Back!
                  </h3>
                  <p className="text-gray-600">
                     Please login to manage your medicines and set reminders
                  </p>
               </div>
            )}
         </div>
      </div>
   );
};

export default MedicineManagement;
