import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";

const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const tag = searchParams.get("tag");
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    if (!tag) return;

    const fetchBlogs = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/blog/search?tag=${encodeURIComponent(tag)}`
        );
        setBlogs(res.data.blogs || []);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, [tag]);

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 py-10">
      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-indigo-700 mb-8 border-b-2 border-indigo-200 pb-3">
          Search Results for <span className="text-gray-800">“{tag}”</span>
        </h1>

        {/* Results */}
        {blogs.length === 0 ? (
          <div className="bg-white p-10 text-center rounded-xl shadow-md border border-gray-100">
            <p className="text-gray-600 text-lg">No blogs found for this tag 😕</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow border border-gray-100 hover:border-indigo-200"
              >
                {/* Thumbnail */}
                {blog.thumbnail && (
                  <img
                    src={blog.thumbnail}
                    alt={blog.title}
                    className="w-full h-60 object-cover rounded-lg mb-4"
                  />
                )}

                {/* Title */}
                <h2 className="text-2xl font-semibold mb-2 text-gray-800 hover:text-indigo-600 transition">
                  <Link to={`/blog/coin/${blog._id}`}>{blog.title}</Link>
                </h2>

                {/* Content */}
                <p className="text-gray-600 mb-3 leading-relaxed">
                  {blog.content.length > 150
                    ? `${blog.content.substring(0, 150)}...`
                    : blog.content}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-2">
                  {blog.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex justify-between text-sm text-gray-500 mt-3">
                  <p>❤️ {blog.likes?.length || 0} likes</p>
                  <p>
                    📅{" "}
                    {new Date(blog.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResult;
