import React, { useEffect, useState, useRef } from "react";
import {
   collection,
   addDoc,
   onSnapshot,
   orderBy,
   query,
   serverTimestamp,
} from "firebase/firestore";
import { db } from "./Firebase";

const ChatWindow = ({ currentUserEmail, selectedUserEmail }) => {
   const [messages, setMessages] = useState([]);
   const [text, setText] = useState("");
   const messagesEndRef = useRef(null);

   const chatId = [currentUserEmail, selectedUserEmail].sort().join("_");

   const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
   };

   useEffect(() => {
      const q = query(
         collection(db, "chats", chatId, "messages"),
         orderBy("timestamp", "asc")
      );
      const unsubscribe = onSnapshot(q, (snapshot) => {
         const list = snapshot.docs.map((doc) => doc.data());
         setMessages(list);
         scrollToBottom();
      });
      return () => unsubscribe();
   }, [chatId]);

   const sendMessage = async () => {
      if (text.trim() === "") return;
      await addDoc(collection(db, "chats", chatId, "messages"), {
         sender: currentUserEmail,
         text,
         timestamp: serverTimestamp(),
      });
      setText("");
   };

   const handleKeyPress = (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
         e.preventDefault();
         sendMessage();
      }
   };

   const getInitials = (email) => {
      return email.charAt(0).toUpperCase();
   };

   return (
      <div className="flex flex-col h-screen max-h-[800px] bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
         {/* Header */}
         <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 shadow-lg">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-semibold border-2 border-white/30">
                  {getInitials(selectedUserEmail)}
               </div>
               <div>
                  <h3 className="text-white font-semibold text-lg">
                     {selectedUserEmail.split("@")[0]}
                  </h3>
                  <p className="text-indigo-100 text-xs">Online</p>
               </div>
            </div>
         </div>

         {/* Messages Container */}
         <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
            {messages.length === 0 ? (
               <div className="flex items-center justify-center h-full text-slate-400">
                  <div className="text-center">
                     <svg
                        className="w-16 h-16 mx-auto mb-4 opacity-50"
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
                     <p className="text-sm">
                        No messages yet. Start the conversation!
                     </p>
                  </div>
               </div>
            ) : (
               messages.map((m, i) => {
                  const isCurrentUser = m.sender === currentUserEmail;
                  return (
                     <div
                        key={i}
                        className={`flex ${
                           isCurrentUser ? "justify-end" : "justify-start"
                        } animate-[slideIn_0.3s_ease-out]`}>
                        <div
                           className={`flex gap-2 max-w-[70%] ${
                              isCurrentUser ? "flex-row-reverse" : "flex-row"
                           }`}>
                           <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${
                                 isCurrentUser
                                    ? "bg-gradient-to-br from-indigo-500 to-purple-500 text-white"
                                    : "bg-gradient-to-br from-emerald-400 to-cyan-400 text-white"
                              }`}>
                              {isCurrentUser
                                 ? "Y"
                                 : getInitials(selectedUserEmail)}
                           </div>
                           <div>
                              <div
                                 className={`px-4 py-3 rounded-2xl shadow-md transition-all hover:shadow-lg ${
                                    isCurrentUser
                                       ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-tr-sm"
                                       : "bg-white text-slate-800 rounded-tl-sm border border-slate-200"
                                 }`}>
                                 <p className="text-sm leading-relaxed break-words">
                                    {m.text}
                                 </p>
                              </div>
                              <p
                                 className={`text-xs text-slate-400 mt-1 px-1 ${
                                    isCurrentUser ? "text-right" : "text-left"
                                 }`}>
                                 {m.timestamp
                                    ?.toDate()
                                    ?.toLocaleTimeString([], {
                                       hour: "2-digit",
                                       minute: "2-digit",
                                    }) || "Now"}
                              </p>
                           </div>
                        </div>
                     </div>
                  );
               })
            )}
            <div ref={messagesEndRef} />
         </div>

         {/* Input Area */}
         <div className="bg-white border-t border-slate-200 px-6 py-4 shadow-lg">
            <div className="flex gap-3 items-end">
               <div className="flex-1 relative">
                  <textarea
                     value={text}
                     onChange={(e) => setText(e.target.value)}
                     onKeyPress={handleKeyPress}
                     placeholder="Type your message..."
                     rows="1"
                     className="w-full px-4 py-3 pr-12 bg-slate-50 border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition-all placeholder:text-slate-400 text-slate-800"
                     style={{ minHeight: "48px", maxHeight: "120px" }}
                  />
                  <button className="absolute right-3 bottom-3 text-slate-400 hover:text-slate-600 transition-colors">
                     <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           strokeWidth={2}
                           d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                     </svg>
                  </button>
               </div>
               <button
                  onClick={sendMessage}
                  disabled={!text.trim()}
                  className="flex-shrink-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-2xl font-medium shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
                  <svg
                     className="w-5 h-5"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24">
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                     />
                  </svg>
               </button>
            </div>
         </div>
      </div>
   );
};

export default ChatWindow;
