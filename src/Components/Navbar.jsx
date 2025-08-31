
// src/components/Navbar.jsx
import { Link } from "react-router";

const Navbar= () =>{
  return (
    <div className="navbar ">
      {/* Left / Logo */}
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow  bg-white text-black rounded-box w-52">
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/schedule">Class Schedule</Link></li>
            <li><Link to="/planner">Study Planner</Link></li>
            <li><Link to="/budget">Budget Tracker</Link></li>
            <li><Link to="/qa">Exam Q&A</Link></li>
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost normal-case text-xl">🎓 Student Smart</Link>
      </div>
      {/* Center (Desktop Menu) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li><Link to="/schedule">Class Schedule</Link></li>
          <li><Link to="/planner">Study Planner</Link></li>
          <li><Link to="/budget">Budget Tracker</Link></li>
          <li><Link to="/qa">Exam Q&A</Link></li>
        </ul>
      </div>

      {/* Right (Profile / Login Future) */}
      <div className="navbar-end">
        <Link to="/login" className="btn btn-sm bg-white text-blue-600">Login</Link>
      </div>
    </div>
  );
}
export default Navbar