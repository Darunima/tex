import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const options = [
    {
      title: "Design Page",
      icon: "🎨",
      description: "Create stunning AI-powered textile designs",
      path: "/design",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "Validity Page",
      icon: "📅",
      description: "Check your subscription and validity",
      path: "/validity",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Tutorial Page",
      icon: "📚",
      description: "Learn how to use the platform",
      path: "/tutorial",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "Saved Designs",
      icon: "💾",
      description: "View your previously created designs",
      path: "/saved-designs",
      gradient: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141e30] to-[#2a6c56] flex flex-col items-center justify-center p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4">
          Welcome to{" "}
          <span className="text-[#03f484]">AI Textile Designer</span>
        </h1>
        <p className="text-white/70 text-xl">
          Choose an option to get started
        </p>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full">
        {options.map((option, index) => (
          <div
            key={index}
            onClick={() => navigate(option.path)}
            className="group relative bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#03f484]/20"
          >
            {/* Gradient Overlay */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${option.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}
            ></div>

            {/* Icon */}
            <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-500">
              {option.icon}
            </div>

            {/* Title */}
            <h2 className="text-3xl font-bold text-white mb-3 group-hover:text-[#03f484] transition-colors duration-300">
              {option.title}
            </h2>

            {/* Description */}
            <p className="text-white/70 text-lg group-hover:text-white/90 transition-colors duration-300">
              {option.description}
            </p>

            {/* Arrow Icon */}
            <div className="absolute bottom-6 right-6 text-[#03f484] text-2xl opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
              →
            </div>

            {/* Border Glow Effect */}
            <div className="absolute inset-0 rounded-2xl border-2 border-[#03f484] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        ))}
      </div>

      {/* Logout Button */}
      <button
        onClick={() => navigate("/signin")}
        className="mt-12 px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-lg hover:bg-[#03f484] hover:border-[#03f484] hover:shadow-[0_0_20px_#03f484] transition-all duration-300"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
