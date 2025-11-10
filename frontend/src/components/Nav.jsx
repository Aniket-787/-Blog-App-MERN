import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Nav = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/blog/search/tags?tag=${encodeURIComponent(search)}`);
    setSearch("");
  };

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
        {/* Left Section - Brand */}
        <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">
          Blog<span className="text-gray-800">Verse</span>
        </h1>

        {/* Center Links */}
        <div className="flex gap-6 text-gray-700 font-medium">
          <NavLink
            to="/blog/"
            className={({ isActive }) =>
              `hover:text-indigo-600 transition ${
                isActive ? "text-indigo-600 font-semibold" : ""
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/blog/write"
            className={({ isActive }) =>
              `hover:text-indigo-600 transition ${
                isActive ? "text-indigo-600 font-semibold" : ""
              }`
            }
          >
            Write
          </NavLink>
          <NavLink
            to="/blog/work"
            className={({ isActive }) =>
              `hover:text-indigo-600 transition ${
                isActive ? "text-indigo-600 font-semibold" : ""
              }`
            }
          >
            Work
          </NavLink>
          <NavLink
            to="/blog/profile"
            className={({ isActive }) =>
              `hover:text-indigo-600 transition ${
                isActive ? "text-indigo-600 font-semibold" : ""
              }`
            }
          >
            Profile
          </NavLink>
        </div>

        {/* Right - Search */}
        <form
          onSubmit={handleSearch}
          className="flex items-center gap-2 border border-gray-300 rounded-full px-3 py-1 bg-gray-50 hover:shadow-sm transition"
        >
          <input
            type="text"
            placeholder="Search by tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none text-sm px-1 w-32 md:w-48"
          />
          <button
            type="submit"
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 text-sm rounded-full transition"
          >
            Search
          </button>
        </form>
      </div>
    </nav>
  );
};

export default Nav;
