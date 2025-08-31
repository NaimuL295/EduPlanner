// import React from "react";
// import { useQuery } from "@tanstack/react-query";
// import { Link } from "react-router-dom";
// import { BookOpen, Calendar, DollarSign, FileQuestion } from "lucide-react";

// const fetchDashboard = async () => {
//   const res = await fetch("http://localhost:5000/api/dashboard");
//   if (!res.ok) throw new Error("Failed to fetch");
//   return res.json();
// };

// const Dashboard = () => {
//   const { data, isLoading, isError, error } = useQuery({
//     queryKey: ["dashboard"],
//     queryFn: fetchDashboard,
//   });

//   if (isLoading) return <p>⏳ Loading dashboard...</p>;
//   if (isError) return <p className="text-red-500">❌ {error.message}</p>;

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold mb-6">📊 Student Dashboard</h1>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {/* Class Schedule */}
//         <Link to="/schedule" className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition">
//           <div className="flex items-center space-x-3">
//             <Calendar className="w-8 h-8 text-blue-500" />
//             <h2 className="text-lg font-semibold">Class Schedule</h2>
//           </div>
//           <p className="mt-3 text-gray-600">Total Classes: {data.totalClasses}</p>
//         </Link>

//         {/* Budget */}
//         <Link to="/budget" className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition">
//           <div className="flex items-center space-x-3">
//             <DollarSign className="w-8 h-8 text-green-500" />
//             <h2 className="text-lg font-semibold">Budget Tracker</h2>
//           </div>
//           <p className="mt-3 text-gray-600">Income: ${data.totalIncome}</p>
//           <p className="text-gray-600">Expenses: ${data.totalExpenses}</p>
//         </Link>

//         {/* Study Planner */}
//         <Link to="/planner" className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition">
//           <div className="flex items-center space-x-3">
//             <BookOpen className="w-8 h-8 text-purple-500" />
//             <h2 className="text-lg font-semibold">Study Planner</h2>
//           </div>
//           <p className="mt-3 text-gray-600">Tasks: {data.totalTasks}</p>
//         </Link>

//         {/* Exam Q&A */}
//         <Link to="/exam" className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition">
//           <div className="flex items-center space-x-3">
//             <FileQuestion className="w-8 h-8 text-red-500" />
//             <h2 className="text-lg font-semibold">Exam Q&A</h2>
//           </div>
//           <p className="mt-3 text-gray-600">Saved Q&As: {data.totalQAs}</p>
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
