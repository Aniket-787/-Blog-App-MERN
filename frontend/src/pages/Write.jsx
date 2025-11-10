import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const Write = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submitHandler = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("content", data.content);
      formData.append("tags", data.tags);
      formData.append("thumbnail", data.thumbnail[0]);

      const res = await axios.post(
        "http://localhost:3000/api/blog/create",
        formData,
        { withCredentials: true }
      );
      console.log(res);
      alert("Blog published successfully!");
      reset();
    } catch (error) {
      console.log(error);
      alert("Error publishing blog.");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 py-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-md border border-gray-100">
        <h1 className="text-3xl font-bold text-indigo-700 mb-8 border-b-2 border-indigo-200 pb-3">
          ✍️ Write a New Blog
        </h1>

        <form
          className="flex flex-col gap-6"
          onSubmit={handleSubmit(submitHandler)}
        >
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Blog Title
            </label>
            <input
              {...register("title", { required: "Title is required!" })}
              type="text"
              placeholder="Enter your blog title..."
              className="w-full border border-gray-300 focus:border-indigo-400 rounded-lg px-4 py-2 outline-none text-gray-700"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
            )}
          </div>

          {/* Content */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Blog Content
            </label>
            <textarea
              {...register("content", { required: "Content is required!" })}
              rows="8"
              placeholder="Write your story here..."
              className="w-full border border-gray-300 focus:border-indigo-400 rounded-lg px-4 py-2 outline-none text-gray-700 resize-none"
            ></textarea>
            {errors.content && (
              <p className="text-red-500 text-sm mt-1">
                {errors.content.message}
              </p>
            )}
          </div>

          {/* Thumbnail */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Upload Thumbnail
            </label>
            <input
              {...register("thumbnail", { required: "Thumbnail is required!" })}
              type="file"
              accept="image/*"
              className="w-full border border-gray-300 focus:border-indigo-400 rounded-lg px-4 py-2 bg-gray-50 outline-none cursor-pointer"
            />
            {errors.thumbnail && (
              <p className="text-red-500 text-sm mt-1">
                {errors.thumbnail.message}
              </p>
            )}
          </div>

          {/* Tags */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Tags
            </label>
            <input
              {...register("tags", { required: "Tags are required!" })}
              type="text"
              placeholder="e.g. tech, ai, india"
              className="w-full border border-gray-300 focus:border-indigo-400 rounded-lg px-4 py-2 outline-none text-gray-700"
            />
            {errors.tags && (
              <p className="text-red-500 text-sm mt-1">{errors.tags.message}</p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-32 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded-lg transition-transform transform hover:scale-105"
          >
            Publish 🚀
          </button>
        </form>
      </div>
    </div>
  );
};

export default Write;
