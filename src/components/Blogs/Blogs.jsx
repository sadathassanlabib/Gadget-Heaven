import { useState } from "react";

const blogs = [
  { id: "01", title: "Gizmodo", tag: "Tech & Humor", desc: "Known for its humorous take on tech news — covers gadgets, electronics, and emerging technology with an entertaining voice.", dayNum: "bg-purple-100 text-purple-800", dayTag: "bg-purple-100 text-purple-800" },
  { id: "02", title: "The Verge", tag: "Tech & Culture", desc: "Combines tech, science, and culture with in-depth reviews. Offers videos and podcasts alongside written articles.", dayNum: "bg-blue-100 text-blue-800", dayTag: "bg-blue-100 text-blue-800" },
  { id: "03", title: "Engadget", tag: "Reviews", desc: "One of the most reliable sources for gadget reviews, comparisons, and tech news — from smartphones to gaming consoles.", dayNum: "bg-teal-100 text-teal-800", dayTag: "bg-teal-100 text-teal-800" },
  { id: "04", title: "TechRadar", tag: "Buying Guides", desc: "A global perspective on gadgets and gear, with well-rounded reviews, buying guides, and future tech insights.", dayNum: "bg-amber-100 text-amber-800", dayTag: "bg-amber-100 text-amber-800" },
  { id: "05", title: "Android Authority", tag: "Android", desc: "Specializing in Android devices — ideal for fans of new phones, accessories, and app news from the world's top mobile platform.", dayNum: "bg-orange-100 text-orange-800", dayTag: "bg-orange-100 text-orange-800" },
];

const nightNum = [
  "bg-purple-900 text-purple-200",
  "bg-blue-900 text-blue-200",
  "bg-teal-900 text-teal-200",
  "bg-amber-900 text-amber-200",
  "bg-orange-900 text-orange-200",
];

const Blogs = () => {
  const [isNight, setIsNight] = useState(false);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isNight ? "bg-gray-950" : "bg-gray-50"}`}>
      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className={`text-xl font-semibold mb-1 ${isNight ? "text-gray-100" : "text-gray-900"}`}>
              Top gadget blogs
            </h2>
            <p className={`text-sm ${isNight ? "text-gray-500" : "text-gray-400"}`}>
              Handpicked sources for tech enthusiasts
            </p>
          </div>

          {/* Toggle */}
          <button
            onClick={() => setIsNight(!isNight)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200
              ${isNight
                ? "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                : "bg-white border-gray-200 text-gray-600 hover:bg-gray-100"
              }`}
          >
            <span className="text-base">{isNight ? "☀️" : "🌙"}</span>
            {isNight ? "Day" : "Night"}
          </button>
        </div>

        {/* Blog Cards */}
        <div className="flex flex-col gap-3">
          {blogs.map((blog, i) => (
            <div
              key={blog.id}
              className={`flex items-start gap-4 p-4 rounded-2xl border transition-all duration-200
                ${isNight
                  ? "bg-gray-900 border-gray-800 hover:border-gray-600"
                  : "bg-white border-gray-100 hover:border-gray-300"
                }`}
            >
              {/* Number badge */}
              <div className={`min-w-[36px] h-9 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 transition-colors duration-300
                ${isNight ? nightNum[i] : blog.dayNum}`}>
                {blog.id}
              </div>

              {/* Content */}
              <div className="flex-1">
                <p className={`text-sm font-semibold mb-1 transition-colors duration-300 ${isNight ? "text-gray-100" : "text-gray-900"}`}>
                  {blog.title}
                </p>
                <p className={`text-xs leading-relaxed transition-colors duration-300 ${isNight ? "text-gray-400" : "text-gray-500"}`}>
                  {blog.desc}
                </p>
                <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full mt-2 transition-colors duration-300
                  ${isNight ? nightNum[i] : blog.dayNum}`}>
                  {blog.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;