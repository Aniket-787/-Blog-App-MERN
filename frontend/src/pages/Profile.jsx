import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:3000/api/auth/logout", {
        withCredentials: true,
      });
      localStorage.removeItem("user");
      window.location.reload();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="min-h-[80vh] flex justify-center items-center bg-linear-to-br from-indigo-50 via-white to-purple-50">
      {user ? (
        <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-center border border-gray-100">
          <img
            src={`https://api.dicebear.com/7.x/identicon/svg?seed=${user.username}`}
            alt="avatar"
            className="w-24 h-24 mx-auto rounded-full mb-4"
          />
          <h1 className="text-2xl font-semibold text-gray-800">
            Welcome, <span className="text-indigo-600">{user.username}</span> 👋
          </h1>
          <p className="text-gray-500 mt-2">📧 {user.email}</p>

          <button
            onClick={handleLogout}
            className="mt-6 bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-2 rounded-lg transition-transform hover:scale-105"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-center border border-gray-100">
          <h1 className="text-2xl font-semibold text-gray-800 mb-4">
            Please <span className="text-indigo-600">Login</span> or{" "}
            <span className="text-blue-600">Register</span>
          </h1>
          <div className="flex justify-center gap-4 mt-6">
            <Link
              to="/blog/login"
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-medium px-6 py-2 rounded-lg transition-transform hover:scale-105"
            >
              Login
            </Link>
            <Link
              to="/blog/register"
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-2 rounded-lg transition-transform hover:scale-105"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
