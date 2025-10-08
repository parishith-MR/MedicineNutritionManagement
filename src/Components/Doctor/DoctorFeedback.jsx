import React, { useEffect, useState, useCallback } from "react";
import { db, auth } from "../Firebase";
import {
   collection,
   addDoc,
   getDocs,
   updateDoc,
   query,
   where,
   doc,
} from "firebase/firestore";
import {
   Send,
   Edit3,
   MessageSquare,
   Stethoscope,
   Calendar,
} from "lucide-react";

const DoctorFeedback = () => {
   const [message, setMessage] = useState("");
   const [feedbacks, setFeedbacks] = useState([]);
   const [loading, setLoading] = useState(true);
   const [submitting, setSubmitting] = useState(false);
   const [editingId, setEditingId] = useState(null);
   const [editMessage, setEditMessage] = useState("");
   const user = auth.currentUser;

   const fetchFeedbacks = useCallback(async () => {
      if (!user) return;
      setLoading(true);
      try {
         const q = query(
            collection(db, "feedbacks"),
            where("userEmail", "==", user.email)
         );
         const snapshot = await getDocs(q);
         const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
         setFeedbacks(list);
      } catch (error) {
         console.error("Error fetching feedbacks:", error);
      } finally {
         setLoading(false);
      }
   }, [user]);

   useEffect(() => {
      fetchFeedbacks();
   }, [fetchFeedbacks]);

   const handleSubmit = async () => {
      if (!message.trim()) {
         alert("Please enter a message");
         return;
      }

      setSubmitting(true);
      try {
         await addDoc(collection(db, "feedbacks"), {
            userEmail: user.email,
            role: "doctor",
            message: message.trim(),
            timestamp: new Date(),
         });
         setMessage("");
         fetchFeedbacks();
      } catch (error) {
         console.error("Error submitting feedback:", error);
         alert("Failed to submit feedback. Please try again.");
      } finally {
         setSubmitting(false);
      }
   };

   const startEdit = (id, currentMessage) => {
      setEditingId(id);
      setEditMessage(currentMessage);
   };

   const cancelEdit = () => {
      setEditingId(null);
      setEditMessage("");
   };

   const handleEdit = async (id) => {
      if (!editMessage.trim()) {
         alert("Please enter a message");
         return;
      }

      try {
         await updateDoc(doc(db, "feedbacks", id), {
            message: editMessage.trim(),
            updatedAt: new Date(),
         });
         setEditingId(null);
         setEditMessage("");
         fetchFeedbacks();
      } catch (error) {
         console.error("Error updating feedback:", error);
         alert("Failed to update feedback. Please try again.");
      }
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
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-6">
         <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
               <div className="flex items-center gap-3 mb-2">
                  <div className="bg-emerald-100 rounded-full p-2">
                     <Stethoscope className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div>
                     <h1 className="text-4xl font-bold text-gray-800">
                        Doctor Feedback
                     </h1>
                     <p className="text-gray-600 text-sm mt-1">
                        Share your insights and feedback
                     </p>
                  </div>
               </div>
            </div>

            {/* Submit Feedback Card */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-6">
               <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                  <h2 className="text-xl font-semibold text-gray-800">
                     Submit New Feedback
                  </h2>
               </div>

               <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your feedback here... Share your thoughts, suggestions, or concerns."
                  className="w-full h-32 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                  disabled={submitting}
               />

               <div className="flex justify-end mt-4">
                  <button
                     onClick={handleSubmit}
                     disabled={submitting || !message.trim()}
                     className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-sm">
                     {submitting ? (
                        <>
                           <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                           Submitting...
                        </>
                     ) : (
                        <>
                           <Send className="w-4 h-4" />
                           Submit Feedback
                        </>
                     )}
                  </button>
               </div>
            </div>

            {/* Your Feedbacks Section */}
            <div className="mb-4">
               <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-emerald-600" />
                  Your Feedback History
               </h2>
               <p className="text-gray-600 mt-1">
                  {feedbacks.length}{" "}
                  {feedbacks.length === 1 ? "submission" : "submissions"}
               </p>
            </div>

            {/* Feedbacks List */}
            {loading ? (
               <div className="flex items-center justify-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
               </div>
            ) : feedbacks.length === 0 ? (
               <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                  <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                     No Feedback Yet
                  </h3>
                  <p className="text-gray-500">
                     You haven't submitted any feedback. Share your thoughts
                     above!
                  </p>
               </div>
            ) : (
               <div className="space-y-4">
                  {feedbacks.map((fb) => (
                     <div
                        key={fb.id}
                        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-200">
                        {editingId === fb.id ? (
                           <div>
                              <textarea
                                 value={editMessage}
                                 onChange={(e) =>
                                    setEditMessage(e.target.value)
                                 }
                                 className="w-full h-32 px-4 py-3 border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                              />
                              <div className="flex gap-3 mt-4">
                                 <button
                                    onClick={() => handleEdit(fb.id)}
                                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors duration-200 font-medium">
                                    Save Changes
                                 </button>
                                 <button
                                    onClick={cancelEdit}
                                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-medium">
                                    Cancel
                                 </button>
                              </div>
                           </div>
                        ) : (
                           <>
                              <div className="flex items-start justify-between gap-4 mb-3">
                                 <div className="flex items-center gap-2 text-gray-500 text-sm">
                                    <Calendar className="w-4 h-4" />
                                    <span>{formatDate(fb.timestamp)}</span>
                                    {fb.updatedAt && (
                                       <span className="text-xs text-gray-400">
                                          (edited)
                                       </span>
                                    )}
                                 </div>
                                 <button
                                    onClick={() => startEdit(fb.id, fb.message)}
                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors duration-200 text-sm font-medium border border-emerald-200">
                                    <Edit3 className="w-4 h-4" />
                                    Edit
                                 </button>
                              </div>

                              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                                 {fb.message}
                              </p>
                           </>
                        )}
                     </div>
                  ))}
               </div>
            )}
         </div>
      </div>
   );
};

export default DoctorFeedback;
