



import { useContext } from "react";
import { CgProfile } from "react-icons/cg";
import { MdElectricBolt } from "react-icons/md";
import { Link, NavLink, useLocation } from "react-router-dom";
import AuthContext from "../AuthContext";
import { signOut } from "firebase/auth";
import auth from "../firebase.init";
import Swal from "sweetalert2";

const Navbar = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const handleSignOut = () => {
    signOut(auth);
    Swal.fire({
      position: "top-center",
      icon: "success",
      title: "User Sign Out Successful",
      showConfirmButton: false,
      timer: 1500,
    });
  };

  const links = (
    <>
      <li>
        <NavLink to="/" className="hover:text-blue-600">Home</NavLink>
      </li>
      <li>
        <NavLink to="/alumniPage" className="hover:text-blue-600">Alumni</NavLink>
      </li>
      <li>
        <NavLink to="/notice" className="hover:text-blue-600">Notice</NavLink>
      </li>
      <li>
        <NavLink to="/teachers" className="hover:text-blue-600">Teachers</NavLink>
      </li>
    </>
  );

  return (
    <div className="shadow-sm border-b border-gray-200 backdrop-blur-lg sticky top-0 bg-white/40 z-50">
      <div className="navbar container mx-auto">
        {/* Left: Logo */}
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-lg mt-3 w-52 p-3 shadow-lg"
            >
              {links}
            </ul>
          </div>
          <div className="flex items-center text-2xl font-bold gap-1">
            <MdElectricBolt className="text-blue-700" />
            <h3>
              EE<span className="text-red-600">C</span>E
            </h3>
          </div>
        </div>

        {/* Middle: Links (hidden on small screens) */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-4 font-medium">{links}</ul>
        </div>

        {/* Right: User/Profile */}
        <div className="navbar-end">
          {user ? (
            <div className="flex items-center gap-3">
              {/* Profile Picture */}
              {user.photoURL ? (
                <img
                  src={user.photoURL || "https://i.pravatar.cc/150?img=3"}
                  alt="profile"
                  className="w-9 h-9 rounded-full object-cover border"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <CgProfile className="text-3xl" />
              )}

              {/* User Name (hidden on small screens to save space) */}
              <p className="hidden sm:block font-medium">
                {user.displayName || "User"}
              </p>

              {/* Logout Button */}
              <button
                onClick={handleSignOut}
                className="btn btn-xs sm:btn-sm bg-red-500 text-white hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          ) : (
            location.pathname !== "/login" && (
              <Link to="/login" className="btn btn-sm bg-blue-500 text-white hover:bg-blue-600 flex items-center gap-1">
                <CgProfile className="text-lg" />
                <span className="hidden sm:block">Login</span>
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;

