import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const menuItem = [
    // { name: "dashboard", path: "/dashboard" },
    { name: "Task", path: "/taskList" }

  ];

  return (
    <aside className="w-48 md:w-64  min-h-screen bg-gray-900 text-white flex flex-col p-5">
      <h3 className=" text-xl font-semibold mb-6">User</h3>
      <ul className="space-y-2">
        {menuItem.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.path}
              className={({
                isActive,
              }) => `block px-4 py-2 rounded-lg transition
                  ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }
                `}
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
      <button className="mt-auto">Logout</button>
    </aside>
  );
};

export default Sidebar;
