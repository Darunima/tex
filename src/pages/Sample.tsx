import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Sample = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeDescription, setActiveDescription] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const showDescription = (num: number) => {
    setActiveDescription(num);
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-[#141e30] to-[#2a6c56] flex items-center justify-center z-50">
        <div className="animate-pulse">
          <img src="/placeholder.svg" alt="Logo" className="w-32 h-32" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141e30] to-[#2a6c56]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="flex justify-between items-center px-6 py-4">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-[#03f484] text-2xl hover:scale-110 transition-transform"
          >
            ☰
          </button>
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/freetrial")}
              className="px-6 py-2 text-[#03f484] border border-[#03f484] rounded-lg hover:bg-[#03f484] hover:text-white transition-all duration-300"
            >
              Start Free Trial
            </button>
            <button
              onClick={() => navigate("/signin")}
              className="px-6 py-2 bg-[#03f484] text-white rounded-lg hover:shadow-[0_0_20px_#03f484] transition-all duration-300"
            >
              Sign In
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-black/90 backdrop-blur-md border-r border-white/10 z-50 transition-all duration-300 ${
          isSidebarOpen ? "w-64" : "w-0"
        } overflow-hidden`}
      >
        <div className="p-6">
          <div className="flex items-center gap-4 mb-8">
            <img src="/placeholder.svg" alt="Logo" className="w-12 h-12" />
            <div>
              <h3 className="text-[#03f484] font-bold text-xl">ECOTEX</h3>
              <p className="text-white/60 text-sm">AI designing</p>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="ml-auto text-[#03f484] text-2xl"
            >
              ×
            </button>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:border-[#03f484]"
              />
            </div>

            <nav className="space-y-2">
              <a
                href="/about"
                className="flex items-center gap-3 px-4 py-3 text-white/80 hover:text-[#03f484] hover:bg-white/5 rounded-lg transition-all"
              >
                <span>📊</span>
                <span>About</span>
              </a>
              <a
                href="/collab"
                className="flex items-center gap-3 px-4 py-3 text-white/80 hover:text-[#03f484] hover:bg-white/5 rounded-lg transition-all"
              >
                <span>🔔</span>
                <span>Collabs</span>
              </a>
              <a
                href="/example"
                className="flex items-center gap-3 px-4 py-3 text-white/80 hover:text-[#03f484] hover:bg-white/5 rounded-lg transition-all"
              >
                <span>📈</span>
                <span>Sample Projects</span>
              </a>
              <a
                href="/tutorial"
                className="flex items-center gap-3 px-4 py-3 text-white/80 hover:text-[#03f484] hover:bg-white/5 rounded-lg transition-all"
              >
                <span>❤️</span>
                <span>Tutorial</span>
              </a>
            </nav>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="pt-24">
        {/* Section 1: Typing Animation */}
        <section className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-white mb-4">
              Introducing{" "}
              <span className="text-[#03f484] animate-pulse">Freelancer</span>
            </h1>
          </div>
        </section>

        {/* Section 2: Step-by-step descriptions */}
        <section className="min-h-screen py-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              {activeDescription === 1 && (
                <div className="flex items-center gap-8 animate-fade-in">
                  <img
                    src="/placeholder.svg"
                    alt="AI"
                    className="w-64 h-64 rounded-2xl shadow-2xl"
                  />
                  <p className="text-white text-xl leading-relaxed">
                    Users input specific measurements into the AI system,
                    ensuring precision for a custom-fit garment.
                  </p>
                </div>
              )}
              {activeDescription === 2 && (
                <div className="flex items-center gap-8 flex-row-reverse animate-fade-in">
                  <img
                    src="/placeholder.svg"
                    alt="2D Pattern"
                    className="w-64 h-64 rounded-2xl shadow-2xl"
                  />
                  <p className="text-white text-xl leading-relaxed">
                    The AI transforms the provided measurements into a detailed
                    2D pattern, outlining the initial design on a flat surface.
                  </p>
                </div>
              )}
              {activeDescription === 3 && (
                <div className="flex items-center gap-8 animate-fade-in">
                  <img
                    src="/placeholder.svg"
                    alt="3D Model"
                    className="w-64 h-64 rounded-2xl shadow-2xl"
                  />
                  <p className="text-white text-xl leading-relaxed">
                    Using NLP-processed, eco-friendly measurements, the 2D
                    pattern is elevated into a 3D model, showcasing the cloth
                    design from all angles.
                  </p>
                </div>
              )}
              {activeDescription === 4 && (
                <div className="flex items-center gap-8 flex-row-reverse animate-fade-in">
                  <img
                    src="/placeholder.svg"
                    alt="360 View"
                    className="w-64 h-64 rounded-2xl shadow-2xl"
                  />
                  <p className="text-white text-xl leading-relaxed">
                    The 3D garment can be rotated and viewed in a 360-degree
                    virtual space, allowing for a comprehensive examination of
                    its fit and style.
                  </p>
                </div>
              )}
              {activeDescription === 5 && (
                <div className="flex items-center gap-8 animate-fade-in">
                  <img
                    src="/placeholder.svg"
                    alt="Details"
                    className="w-64 h-64 rounded-2xl shadow-2xl"
                  />
                  <p className="text-white text-xl leading-relaxed">
                    Detailed explanations of fabric type, texture, and other
                    minute details are displayed adjacent to the 3D model for
                    clarity and better understanding.
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-center gap-4">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  onClick={() => showDescription(num)}
                  className={`w-12 h-12 rounded-full font-bold text-lg transition-all duration-300 ${
                    activeDescription === num
                      ? "bg-[#03f484] text-white shadow-[0_0_20px_#03f484] scale-110"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Efficiency and Creativity */}
        <section className="min-h-screen py-20 px-8 bg-black/30">
          <div className="max-w-7xl mx-auto flex items-center gap-12">
            <img
              src="/placeholder.svg"
              alt="Efficiency"
              className="w-1/2 rounded-2xl shadow-2xl"
            />
            <div className="w-1/2 text-white">
              <h2 className="text-4xl font-bold text-[#03f484] mb-6">
                Efficiency and Creativity
              </h2>
              <p className="text-lg leading-relaxed mb-4">
                Our AI-powered textile design website combines{" "}
                <strong>speed</strong> and <strong>ingenuity</strong> to
                provide unparalleled <strong>efficiency</strong> and{" "}
                <strong>creativity</strong>. Leveraging state-of-the-art machine
                learning algorithms, our platform can generate unique,
                eye-catching designs in a fraction of the time it would take a
                human designer.
              </p>
              <p className="text-lg leading-relaxed">
                Moreover, the <strong>creativity</strong> of our designs is
                unmatched. By analyzing current fashion trends and historical
                patterns, our AI generates innovative textile designs that are
                both aesthetically pleasing and trendsetting.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Portability and Flexibility */}
        <section className="min-h-screen py-20 px-8">
          <div className="max-w-7xl mx-auto flex items-center gap-12">
            <div className="w-1/2 text-white">
              <h2 className="text-4xl font-bold text-[#03f484] mb-6">
                Portability and Flexibility
              </h2>
              <p className="text-lg leading-relaxed mb-4">
                Our website is built with <strong>portability</strong> and{" "}
                <strong>flexibility</strong> in mind. Accessible from any device
                with an internet connection, you can design textiles on the
                go—whether you're at home, in the office, or traveling.
              </p>
              <p className="text-lg leading-relaxed">
                In addition, our platform's <strong>flexibility</strong> allows
                for <strong>customization</strong> to suit your specific needs.
                You can easily tweak designs, adjust parameters, and experiment
                with different styles without any hassle.
              </p>
            </div>
            <img
              src="/placeholder.svg"
              alt="Flexibility"
              className="w-1/2 rounded-2xl shadow-2xl"
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-md border-t border-white/10 py-12 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
          <div>
            <h4 className="text-[#03f484] font-bold text-lg mb-4">About Us</h4>
            <p className="text-white/70 text-sm">
              We are pioneers in eco-friendly textile designs, creating
              sustainable and stylish fabrics that are kind to the environment.
            </p>
          </div>
          <div>
            <h4 className="text-[#03f484] font-bold text-lg mb-4">
              Contact Us
            </h4>
            <p className="text-white/70 text-sm">
              <strong>Address:</strong> 123 Green Street, Eco City, TX 75001
              <br />
              <strong>Email:</strong> info@ecofriendlytextiles.com
              <br />
              <strong>Phone:</strong> +1 (234) 567-8900
            </p>
          </div>
          <div>
            <h4 className="text-[#03f484] font-bold text-lg mb-4">
              Follow Us
            </h4>
            <div className="flex gap-4 text-[#03f484] text-2xl">
              <a href="#" className="hover:scale-110 transition-transform">
                📘
              </a>
              <a href="#" className="hover:scale-110 transition-transform">
                🐦
              </a>
              <a href="#" className="hover:scale-110 transition-transform">
                📷
              </a>
              <a href="#" className="hover:scale-110 transition-transform">
                💼
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-[#03f484] font-bold text-lg mb-4">
              Newsletter
            </h4>
            <p className="text-white/70 text-sm mb-4">
              Subscribe to our newsletter to get the latest updates.
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:border-[#03f484]"
            />
          </div>
        </div>
        <div className="text-center mt-8 text-white/50 text-sm">
          © 2025 Eco Friendly Textiles. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Sample;
