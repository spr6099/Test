import React from "react";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white px-6 py-3 flex items-center justify-between">
      <span className="text-lg font-semibold text-gray-600">
        User Panel
      </span>
      <h2 className="hidden md:block text-gray-600 font-medium">Dashboard</h2>
      <div className="flex items-center gap-2">
        <span className="hidden sm:block text-gray-700 text-sm font-medium ">
          {user?.name}
        </span>

        <button
          onClick={logout}
          className="px-3 py-1.5 text-sm rounded-md bg-red-500 text-white hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
