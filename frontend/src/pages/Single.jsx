import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";

const Single = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [editing, setEditing] = useState(false);
  const navigate = useNavigate();

  const { register, reset, handleSubmit } = useForm({
    defaultValues: {
      title: "",
      thumbnail: "",
      content: "",
      tags: "",
    },
  });

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/blog/coin/${id}`,
          { withCredentials: true }
        );
        setBlog(res.data.blog);
        reset(res.data.blog);
      } catch (error) {
        console.error("Error fetching blog:", error);
      }
    };
    fetchBlog();
  }, [id, reset]);

  const editHandler = () => setEditing((prev) => !prev);

  const submitHandler = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("content", data.content);
      formData.append("tags", data.tags);
      if (data.thumbnail?.[0]) {
        formData.append("thumbnail", data.thumbnail[0]);
      }

      const res = await axios.put(
        `http://localhost:3000/api/blog/edit/${id}`,
        formData,
        { withCredentials: true }
      );

      setBlog(res.data.blog);
      setEditing(false);
      alert("✅ Blog updated successfully!");
    } catch (error) {
      console.error("Error updating blog:", error);
      alert("❌ Failed to update blog.");
    }
  };

  const deleteHandler = async () => {
    try {
      await axios.delete(`http://localhost:3000/api/blog/delete/${id}`, {
        withCredentials: true,
      });
      alert("🗑️ Blog deleted successfully!");
      navigate("/blog/");
    } catch (error) {
      console.error("Error deleting blog:", error);
      alert("❌ Failed to delete blog.");
    }
  };

  if (!blog) return <p className="text-center mt-10 text-gray-500">Loading...</p>;

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 py-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        {/* Thumbnail */}
        {blog.thumbnail && (
          <img
            src={blog.thumbnail}
            alt={blog.title}
            className="w-full max-h-[450px] object-cover rounded-xl shadow-sm mb-6"
          />
        )}

        {/* Title */}
        <h1 className="text-4xl font-bold text-indigo-700 mb-4">
          {blog.title}
        </h1>

        {/* Author & Date */}
        <div className="flex justify-between text-gray-500 text-sm mb-6">
          <p>✍️ Author: {blog.author}</p>
          <p>
            📅 {new Date(blog.createdAt).toLocaleDateString()} •{" "}
            {new Date(blog.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

        {/* Content */}
        <p className="text-gray-700 leading-relaxed mb-8 whitespace-pre-wrap text-lg">
          {blog.content}
        </p>

        {/* Tags */}
        {blog.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {blog.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Likes */}
        <div className="mb-6 flex items-center gap-2">
          <span className="text-2xl">❤️</span>
          <p className="text-gray-800 font-medium">
            {blog.likes?.length || 0} {blog.likes?.length === 1 ? "Like" : "Likes"}
          </p>
        </div>

        {/* Comments Section */}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-700">
            💬 Comments
          </h2>
          {blog.comments?.length > 0 ? (
            <div className="space-y-4">
              {blog.comments.map((comment, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-3 border border-gray-200 rounded-md"
                >
                  <p className="text-gray-800">{comment.text}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    By: {comment.user} •{" "}
                    {new Date(comment.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">No comments yet.</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={editHandler}
            className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-md font-medium transition-transform hover:scale-[1.02]"
          >
            {editing ? "Cancel" : "Edit"}
          </button>

          <button
            onClick={deleteHandler}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-md font-medium transition-transform hover:scale-[1.02]"
          >
            Delete
          </button>
        </div>

        {/* Edit Form */}
        {editing && (
          <form
            className="mt-8 flex flex-col gap-4 border-t border-gray-200 pt-6"
            onSubmit={handleSubmit(submitHandler)}
          >
            <h3 className="text-xl font-semibold text-gray-700">
              ✏️ Edit Blog
            </h3>

            <input
              {...register("title", { required: "Title is required!" })}
              type="text"
              placeholder="Title..."
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />

            <textarea
              {...register("content", { required: "Content is required!" })}
              placeholder="Content..."
              className="border border-gray-300 rounded-md px-3 py-2 min-h-[120px] focus:ring-2 focus:ring-indigo-400 outline-none"
            ></textarea>

            <input
              {...register("thumbnail")}
              type="file"
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />

            <input
              {...register("tags")}
              type="text"
              placeholder="Tags (comma separated)"
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />

            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-md font-medium transition-transform hover:scale-[1.02]"
            >
              Update
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Single;
