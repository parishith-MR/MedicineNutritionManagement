import React, { useState } from "react";
import { auth, googleProvider, db } from "./Firebase";
import {
   signInWithPopup,
   signInWithEmailAndPassword,
   createUserWithEmailAndPassword,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Login() {
   const navigate = useNavigate();
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [isSignUp, setIsSignUp] = useState(false);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");

   const checkUserRole = async (userEmail, userName) => {
      const roles = ["admins", "doctors", "clients"];
      let foundRole = null;

      for (const role of roles) {
         const docRef = doc(db, role, userEmail);
         const docSnap = await getDoc(docRef);
         if (docSnap.exists()) {
            foundRole = role;
            break;
         }
      }

      if (!foundRole) {
         await setDoc(doc(db, "clients", userEmail), {
            email: userEmail,
            name: userName || userEmail.split("@")[0],
            createdAt: new Date().toISOString(),
         });
         foundRole = "clients";
      }

      return foundRole;
   };

   const navigateByRole = (role) => {
      if (role === "admins") navigate("/admin-dashboard");
      else if (role === "doctors") navigate("/doctor-dashboard");
      else navigate("/client-dashboard");
   };

   const handleGoogleLogin = async () => {
      setLoading(true);
      setError("");
      try {
         const result = await signInWithPopup(auth, googleProvider);
         const user = result.user;
         const foundRole = await checkUserRole(user.email, user.displayName);
         navigateByRole(foundRole);
      } catch (error) {
         setError(error.message);
         console.error("Error during login:", error);
      } finally {
         setLoading(false);
      }
   };

   const handleEmailAuth = async (e) => {
      e.preventDefault();
      setLoading(true);
      setError("");

      try {
         let result;
         if (isSignUp) {
            result = await createUserWithEmailAndPassword(
               auth,
               email,
               password
            );
         } else {
            result = await signInWithEmailAndPassword(auth, email, password);
         }

         const user = result.user;
         const foundRole = await checkUserRole(user.email, user.displayName);
         navigateByRole(foundRole);
      } catch (error) {
         setError(error.message.replace("Firebase: ", ""));
         console.error("Error during email auth:", error);
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
         {/* Animated background elements */}
         <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
         </div>

         {/* Login Card */}
         <div className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 w-full max-w-md transform transition-all duration-500 hover:scale-[1.02]">
            {/* Logo/Title */}
            <div className="text-center mb-8">
               <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  Welcome Back
               </h1>
            </div>

            {/* Error Message */}
            {error && (
               <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm animate-shake">
                  {error}
               </div>
            )}

            {/* Email/Password Form */}
            <form onSubmit={handleEmailAuth} className="space-y-5">
               <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Email Address
                  </label>
                  <div className="relative">
                     <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 outline-none group-hover:border-blue-300"
                        placeholder="parishith@gmail.com"
                        required
                     />
                     <svg
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           strokeWidth={2}
                           d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                        />
                     </svg>
                  </div>
               </div>

               <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                     Password
                  </label>
                  <div className="relative">
                     <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 outline-none group-hover:border-blue-300"
                        placeholder="••••••••"
                        required
                     />
                     <svg
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           strokeWidth={2}
                           d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                     </svg>
                  </div>
               </div>

               <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
                  {loading ? (
                     <span className="flex items-center justify-center">
                        <svg
                           className="animate-spin h-5 w-5 mr-3"
                           viewBox="0 0 24 24">
                           <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"></circle>
                           <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                     </span>
                  ) : isSignUp ? (
                     "Create Account"
                  ) : (
                     "Sign In"
                  )}
               </button>
            </form>

            {/* Toggle Sign Up/Sign In */}
            <div className="text-center mt-4">
               <button
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-sm text-blue-600 hover:text-purple-600 transition-colors duration-300 font-medium">
                  {isSignUp
                     ? "Already have an account? Sign In"
                     : "Don't have an account? Sign Up"}
               </button>
            </div>

            {/* Divider */}
            <div className="relative my-8">
               <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
               </div>
               <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500 font-medium">
                     Or continue with
                  </span>
               </div>
            </div>

            {/* Google Sign In Button */}
            <button
               onClick={handleGoogleLogin}
               disabled={loading}
               className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-400 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed group">
               <svg
                  className="w-5 h-5 group-hover:scale-110 transition-transform duration-300"
                  viewBox="0 0 24 24">
                  <path
                     fill="#4285F4"
                     d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                     fill="#34A853"
                     d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                     fill="#FBBC05"
                     d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                     fill="#EA4335"
                     d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
               </svg>
               Sign in with Google
            </button>
         </div>

         <style>{`
            @keyframes blob {
               0% { transform: translate(0px, 0px) scale(1); }
               33% { transform: translate(30px, -50px) scale(1.1); }
               66% { transform: translate(-20px, 20px) scale(0.9); }
               100% { transform: translate(0px, 0px) scale(1); }
            }
            .animate-blob {
               animation: blob 7s infinite;
            }
            .animation-delay-2000 {
               animation-delay: 2s;
            }
            .animation-delay-4000 {
               animation-delay: 4s;
            }
            @keyframes shake {
               0%, 100% { transform: translateX(0); }
               10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
               20%, 40%, 60%, 80% { transform: translateX(5px); }
            }
            .animate-shake {
               animation: shake 0.5s;
            }
         `}</style>
      </div>
   );
}

export default Login;
