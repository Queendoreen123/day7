
export default function Home(){
  return(
    <h1>hello</h1>
  )
}
// "use client";
// import Link from "next/link";
// import { useState } from "react";



// export default function Home() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">
      
//       {/* Navigation */}
//       <div className="absolute top-5 left-5">
//         <Link href="/About" className="text-blue-700 font-semibold hover:underline">
//           About
//         </Link>
//       </div>

//       {/* Form Card */}
//       <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
//         <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
//           Create Account
//         </h1>

//         <form className="space-y-4">
          
//           {/* Username */}
//           <div>
//             <label className="block text-gray-700 mb-1">Username</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               placeholder="Enter username"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-gray-700 mb-1">Email</label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               placeholder="Enter email"
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block text-gray-700 mb-1">Password</label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               placeholder="Enter password"
//             />
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
//           >
//             Submit
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }