import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [mobileNumber, setMobileNumber] = useState("");
  const [otp, setOtp] = useState("");

  const handleSignIn = () => {
    if (
      (username === "Daruni" && password === "2622") ||
      (username === "Thoufik" && password === "8489")
    ) {
      navigate("/dashboard");
    } else {
      alert("Incorrect Username or Password");
      setShowForgotPassword(true);
    }
  };

  const handleSubmitMobile = () => {
    alert("OTP sent to " + mobileNumber);
    setShowOtpPopup(true);
  };

  const handleVerifyOtp = () => {
    if (otp === "1234") {
      navigate("/dashboard");
    } else {
      alert("Incorrect OTP");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141e30] to-[#2a6c56] flex items-center justify-center">
      {/* Main Sign In Container */}
      <div className="bg-black/80 p-10 rounded-xl shadow-2xl w-80 relative">
        <h2 className="text-[#03f484] text-3xl font-bold text-center mb-8">
          Sign In
        </h2>

        <div className="space-y-6">
          {/* Username Input */}
          <div className="relative">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full bg-transparent border-b-2 border-[#03f484] outline-none text-white text-lg p-2 peer"
            />
            <label
              className={`absolute left-2 transition-all duration-300 pointer-events-none ${
                username
                  ? "-top-4 text-xs text-[#03f484]"
                  : "top-2 text-white text-lg"
              }`}
            >
              Username
            </label>
          </div>

          {/* Password Input */}
          <div className="relative">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-transparent border-b-2 border-[#03f484] outline-none text-white text-lg p-2 peer"
            />
            <label
              className={`absolute left-2 transition-all duration-300 pointer-events-none ${
                password
                  ? "-top-4 text-xs text-[#03f484]"
                  : "top-2 text-white text-lg"
              }`}
            >
              Password
            </label>
          </div>

          {/* Sign In Button */}
          <button
            onClick={handleSignIn}
            className="relative w-full mt-10 py-3 bg-transparent border-2 border-transparent text-[#03f484] text-lg uppercase tracking-widest overflow-hidden group hover:bg-[#03f484] hover:text-white hover:shadow-[0_0_5px_#03f484,0_0_25px_#03f484,0_0_50px_#03f484,0_0_100px_#03f484] transition-all duration-500"
          >
            <span className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent to-[#03f484] animate-[slide-top_1s_linear_infinite]"></span>
            <span className="absolute top-0 right-0 w-0.5 h-full bg-gradient-to-b from-transparent to-[#03f484] animate-[slide-right_1s_linear_infinite_0.25s]"></span>
            <span className="absolute bottom-0 right-0 w-full h-0.5 bg-gradient-to-l from-transparent to-[#03f484] animate-[slide-bottom_1s_linear_infinite_0.5s]"></span>
            <span className="absolute bottom-0 left-0 w-0.5 h-full bg-gradient-to-t from-transparent to-[#03f484] animate-[slide-left_1s_linear_infinite_0.75s]"></span>
            Sign In
          </button>

          {/* Forgot Password */}
          {showForgotPassword && (
            <div
              onClick={() => setShowForgotPassword(true)}
              className="text-white text-center mt-4 cursor-pointer hover:underline hover:text-[#03f484] transition-colors"
            >
              Forgot Password?
            </div>
          )}
        </div>
      </div>

      {/* Forgot Password Popup */}
      {showForgotPassword && !showOtpPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-black/80 p-10 rounded-xl shadow-2xl w-80">
            <button
              onClick={() => setShowForgotPassword(false)}
              className="absolute top-4 right-4 text-white text-2xl hover:text-[#03f484]"
            >
              ×
            </button>
            <h2 className="text-[#03f484] text-3xl font-bold text-center mb-8">
              Forgot Password
            </h2>

            <div className="relative mb-6">
              <input
                type="text"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                required
                className="w-full bg-transparent border-b-2 border-[#03f484] outline-none text-white text-lg p-2"
              />
              <label
                className={`absolute left-2 transition-all duration-300 pointer-events-none ${
                  mobileNumber
                    ? "-top-4 text-xs text-[#03f484]"
                    : "top-2 text-white text-lg"
                }`}
              >
                Mobile Number
              </label>
            </div>

            <button
              onClick={handleSubmitMobile}
              className="w-full mt-10 py-3 bg-transparent border-2 border-transparent text-[#03f484] text-lg uppercase tracking-widest hover:bg-[#03f484] hover:text-white transition-all duration-500"
            >
              Submit
            </button>
          </div>
        </div>
      )}

      {/* OTP Popup */}
      {showOtpPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-black/80 p-10 rounded-xl shadow-2xl w-80">
            <button
              onClick={() => {
                setShowOtpPopup(false);
                setShowForgotPassword(false);
              }}
              className="absolute top-4 right-4 text-white text-2xl hover:text-[#03f484]"
            >
              ×
            </button>
            <h2 className="text-[#03f484] text-3xl font-bold text-center mb-8">
              Enter OTP
            </h2>

            <div className="relative mb-6">
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                className="w-full bg-transparent border-b-2 border-[#03f484] outline-none text-white text-lg p-2"
              />
              <label
                className={`absolute left-2 transition-all duration-300 pointer-events-none ${
                  otp
                    ? "-top-4 text-xs text-[#03f484]"
                    : "top-2 text-white text-lg"
                }`}
              >
                OTP
              </label>
            </div>

            <button
              onClick={handleVerifyOtp}
              className="w-full mt-10 py-3 bg-transparent border-2 border-transparent text-[#03f484] text-lg uppercase tracking-widest hover:bg-[#03f484] hover:text-white transition-all duration-500"
            >
              Verify
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-top {
          0% { left: -100%; }
          50%, 100% { left: 100%; }
        }
        @keyframes slide-right {
          0% { top: -100%; }
          50%, 100% { top: 100%; }
        }
        @keyframes slide-bottom {
          0% { right: -100%; }
          50%, 100% { right: 100%; }
        }
        @keyframes slide-left {
          0% { bottom: -100%; }
          50%, 100% { bottom: 100%; }
        }
      `}</style>
    </div>
  );
};

export default SignIn;
