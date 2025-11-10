import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const navigate = useNavigate();

  const submitHandler = async (data) => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/register",
        data,
        { withCredentials: true }
      );
      console.log(res);
      reset();
      navigate("/blog/login");
    } catch (error) {
      console.error("Registration failed:", error);
      alert("Error while registering. Please try again!");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-linear-to-br from-indigo-50 via-white to-purple-50">
      <form
        className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md border border-gray-100"
        onSubmit={handleSubmit(submitHandler)}
      >
        <h2 className="text-3xl font-semibold text-center text-indigo-600 mb-6">
          Create an Account
        </h2>

        {/* Username */}
        <div className="mb-4">
          <label className="block text-gray-600 mb-1 font-medium">
            Username
          </label>
          <input
            {...register("username", { required: "Username is required!" })}
            type="text"
            placeholder="Enter your username"
            className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
          {errors.username && (
            <p className="text-red-500 text-sm mt-1">
              {errors.username.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-gray-600 mb-1 font-medium">Email</label>
          <input
            {...register("email", { required: "Email is required!" })}
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-gray-600 mb-1 font-medium">
            Password
          </label>
          <input
            {...register("password", { required: "Password is required!" })}
            type="password"
            placeholder="********"
            className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-md font-medium transition-transform hover:scale-[1.02]"
        >
          Register
        </button>

        {/* Footer */}
        <p className="text-center text-gray-600 text-sm mt-4">
          Already registered?{" "}
          <Link
            to="/blog/login"
            className="text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
