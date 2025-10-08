import React, { useEffect, useState, useCallback } from "react"; // 1. Import useCallback
import { db } from "../Firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import {
   Trash2,
   MessageSquare,
   User,
   Mail,
   Calendar,
   Search,
   Filter,
} from "lucide-react";

const AdminFeedback = () => {
   const [feedbacks, setFeedbacks] = useState([]);
   const [filteredFeedbacks, setFilteredFeedbacks] = useState([]);
   const [searchTerm, setSearchTerm] = useState("");
   const [filterRole, setFilterRole] = useState("all");
   const [loading, setLoading] = useState(true);

   // This useEffect for fetching data is fine as is.
   useEffect(() => {
      fetchFeedbacks();
   }, []);

   // 2. Wrap filterFeedbacks in useCallback
   const filterFeedbacks = useCallback(() => {
      let filtered = feedbacks;

      if (filterRole !== "all") {
         filtered = filtered.filter(
            (fb) => fb.role?.toLowerCase() === filterRole
         );
      }

      if (searchTerm) {
         filtered = filtered.filter(
            (fb) =>
               fb.message?.toLowerCase().includes(searchTerm.toLowerCase()) ||
               fb.userEmail?.toLowerCase().includes(searchTerm.toLowerCase())
         );
      }

      setFilteredFeedbacks(filtered);
      // 3. Add the function's own dependencies here
   }, [feedbacks, searchTerm, filterRole]);

   // 4. Update the useEffect dependency array
   useEffect(() => {
      filterFeedbacks();
   }, [filterFeedbacks]); // Now it correctly depends on the stable function

   const fetchFeedbacks = async () => {
      setLoading(true);
      try {
         const snapshot = await getDocs(collection(db, "feedbacks"));
         const list = snapshot.docs.map((d) => ({
            id: d.id,
            ...d.data(),
            timestamp: d.data().timestamp || new Date().toISOString(),
         }));
         setFeedbacks(list);
      } catch (error) {
         console.error("Error fetching feedbacks:", error);
      } finally {
         setLoading(false);
      }
   };

   const handleDelete = async (id) => {
      if (window.confirm("Are you sure you want to delete this feedback?")) {
         try {
            await deleteDoc(doc(db, "feedbacks", id));
            fetchFeedbacks();
         } catch (error) {
            console.error("Error deleting feedback:", error);
            alert("Failed to delete feedback. Please try again.");
         }
      }
   };

   const getRoleBadgeColor = (role) => {
      const colors = {
         client: "bg-blue-100 text-blue-700 border-blue-200",
         doctor: "bg-green-100 text-green-700 border-green-200",
      };
      return (
         colors[role?.toLowerCase()] ||
         "bg-gray-100 text-gray-700 border-gray-200"
      );
   };

   const formatDate = (timestamp) => {
      if (!timestamp) return "N/A";
      try {
         const date = timestamp.toDate
            ? timestamp.toDate()
            : new Date(timestamp);
         return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
         });
      } catch {
         return "N/A";
      }
   };
return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
         <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
               <div className="flex items-center gap-3 mb-2">
                  <MessageSquare className="w-8 h-8 text-indigo-600" />
                  <h1 className="text-4xl font-bold text-gray-800">
                     Feedback Management
                  </h1>
               </div>
               <p className="text-gray-600 ml-11">
                  Review and manage user feedback
               </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
               <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                  <div className="flex items-center justify-between">
                     <div>
                        <p className="text-gray-500 text-sm font-medium">
                           Total Feedback
                        </p>
                        <p className="text-3xl font-bold text-gray-800 mt-1">
                           {feedbacks.length}
                        </p>
                     </div>
                     <div className="bg-indigo-100 rounded-full p-3">
                        <MessageSquare className="w-6 h-6 text-indigo-600" />
                     </div>
                  </div>
               </div>

               <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                  <div className="flex items-center justify-between">
                     <div>
                        <p className="text-gray-500 text-sm font-medium">
                           Clients
                        </p>
                        <p className="text-3xl font-bold text-gray-800 mt-1">
                           {
                              feedbacks.filter(
                                 (f) => f.role?.toLowerCase() === "client"
                              ).length
                           }
                        </p>
                     </div>
                     <div className="bg-blue-100 rounded-full p-3">
                        <User className="w-6 h-6 text-blue-600" />
                     </div>
                  </div>
               </div>

               <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                  <div className="flex items-center justify-between">
                     <div>
                        <p className="text-gray-500 text-sm font-medium">
                           Doctors
                        </p>
                        <p className="text-3xl font-bold text-gray-800 mt-1">
                           {
                              feedbacks.filter(
                                 (f) => f.role?.toLowerCase() === "doctor"
                              ).length
                           }
                        </p>
                     </div>
                     <div className="bg-green-100 rounded-full p-3">
                        <User className="w-6 h-6 text-green-600" />
                     </div>
                  </div>
               </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
               <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                     <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                     <input
                        type="text"
                        placeholder="Search feedback or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                     />
                  </div>

                  <div className="relative">
                     <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                     <select
                        value={filterRole}
                        onChange={(e) => setFilterRole(e.target.value)}
                        className="pl-10 pr-8 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none bg-white cursor-pointer min-w-[200px]">
                        <option value="all">All Roles</option>
                        <option value="client">Clients</option>
                        <option value="doctor">Doctors</option>
                     </select>
                  </div>
               </div>
            </div>

            {/* Feedback List */}
            {loading ? (
               <div className="flex items-center justify-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
               </div>
            ) : filteredFeedbacks.length === 0 ? (
               <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                  <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                     No Feedback Found
                  </h3>
                  <p className="text-gray-500">
                     {searchTerm || filterRole !== "all"
                        ? "Try adjusting your filters"
                        : "There are no feedback submissions yet"}
                  </p>
               </div>
            ) : (
               <div className="space-y-4">
                  {filteredFeedbacks.map((fb) => (
                     <div
                        key={fb.id}
                        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-200 hover:border-indigo-200">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                           <div className="flex-1">
                              <div className="flex items-start gap-3 mb-3">
                                 <div className="bg-indigo-100 rounded-full p-2 mt-1">
                                    <User className="w-5 h-5 text-indigo-600" />
                                 </div>
                                 <div className="flex-1">
                                    <div className="flex flex-wrap items-center gap-2 mb-2">
                                       <span
                                          className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRoleBadgeColor(
                                             fb.role
                                          )}`}>
                                          {fb.role?.toUpperCase() || "UNKNOWN"}
                                       </span>
                                       <div className="flex items-center gap-1.5 text-gray-600">
                                          <Mail className="w-4 h-4" />
                                          <span className="text-sm font-medium">
                                             {fb.userEmail || "No email"}
                                          </span>
                                       </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                                       <Calendar className="w-4 h-4" />
                                       <span>{formatDate(fb.timestamp)}</span>
                                    </div>
                                 </div>
                              </div>

                              <div className="ml-11 mt-3">
                                 <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                                    {fb.message || "No message provided"}
                                 </p>
                              </div>
                           </div>

                           <button
                              onClick={() => handleDelete(fb.id)}
                              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors duration-200 font-medium border border-red-200 hover:border-red-300 self-start">
                              <Trash2 className="w-4 h-4" />
                              Delete
                           </button>
                        </div>
                     </div>
                  ))}
               </div>
            )}
         </div>
      </div>
   );
};

export default AdminFeedback;
