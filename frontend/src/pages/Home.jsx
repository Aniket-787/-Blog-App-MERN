import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Work = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/blog/treasure", {
          withCredentials: true,
        });
        setBlogs(res.data.blogs || []);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-indigo-700 mb-10 border-b-2 border-indigo-200 pb-3">
          🌍 Explore All Blogs
        </h1>

        {blogs.length === 0 ? (
          <div className="bg-white p-10 text-center rounded-xl shadow-md border border-gray-100">
            <p className="text-gray-600 text-lg">No blogs found 😕</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg hover:border-indigo-200 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Thumbnail */}
                {blog.thumbnail ? (
                  <img
                    src={blog.thumbnail}
                    alt={blog.title}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                    No Image
                  </div>
                )}

                <div className="p-5 flex flex-col grow">
                  {/* Title */}
                  <h2 className="text-xl font-semibold mb-2 text-gray-800 hover:text-indigo-600 transition">
                    <Link to={`/blog/coin/${blog._id}`}>{blog.title}</Link>
                  </h2>

                  {/* Author + Date */}
                  <div className="text-xs text-gray-500 mb-3 flex justify-between">
                    <span>✍️ {blog.author}</span>
                    <span>
                      📅 {new Date(blog.createdAt).toLocaleDateString("en-IN")}
                    </span>
                  </div>

                  {/* Content Preview */}
                  <p className="text-gray-600 text-sm mb-4 grow">
                    {blog.content.length > 120
                      ? `${blog.content.substring(0, 120)}...`
                      : blog.content}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {blog.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full text-xs font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-center mt-auto">
                    <Link
                      to={`/blog/coin/${blog._id}`}
                      className="text-indigo-600 font-medium hover:text-indigo-800 transition"
                    >
                      Read more →
                    </Link>
                    <p className="text-sm text-gray-500">
                      ❤️ {blog.likes?.length || 0}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Work;
