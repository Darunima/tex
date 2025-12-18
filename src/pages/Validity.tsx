import { useNavigate } from "react-router-dom";

const Validity = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141e30] to-[#2a6c56] p-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate("/dashboard")}
          className="mb-8 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-lg hover:bg-[#03f484] hover:border-[#03f484] transition-all duration-300"
        >
          ← Back to Dashboard
        </button>

        <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-8">
          <h1 className="text-4xl font-bold text-[#03f484] mb-6">
            Subscription & Validity
          </h1>
          <p className="text-white/70 text-lg">
            Your subscription and validity information will be displayed here.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Validity;
