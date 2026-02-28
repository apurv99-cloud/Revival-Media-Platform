import { useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import RevivalLogo from "../../assets/revival-logo.png";
import API from "../../api/axios";
import { Mail, Lock, User } from "lucide-react";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (isLogin) {
        const res = await API.post("/auth/login", {
          email: form.email,
          password: form.password,
        });
        login(res.data.token);
        navigate("/");
      } else {
        await API.post("/auth/signup", form);
        alert("Account created 🎉");
        setIsLogin(true);
      }
    } catch (err) {
      alert(isLogin ? "Invalid credentials" : "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden">
      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#220878] via-[#0F5F5C] to-[#3FA66B] text-white flex-col justify-center items-center p-12">
        <motion.img
          src={RevivalLogo}
          alt="Revival Logo"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-56 h-56 object-contain mb-10 drop-shadow-2xl"
        />

        <motion.h1
          key={isLogin ? "loginText" : "signupText"}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-4xl font-bold mb-4"
        >
          {isLogin ? "Welcome to" : "Join"}{" "}
          <span className="text-[#BEE6D5]">Revival</span>
        </motion.h1>

        <p className="text-center text-lg text-[#BEE6D5] max-w-md">
          Build something extraordinary. Your journey starts here.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 bg-[#0C1C26] flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          <motion.h2
            key={isLogin ? "titleLogin" : "titleSignup"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-3xl font-semibold text-white mb-2"
          >
            {isLogin ? "Sign in" : "Create Account"}
          </motion.h2>

          <p className="text-[#BEE6D5] mb-6">
            {isLogin
              ? "Enter your credentials to access your account"
              : "Enter your details to get started"}
          </p>

          {/* TOGGLE */}
          <div className="relative flex bg-[#0F5F5C]/30 rounded-xl p-1 mb-6 overflow-hidden">
            {/* Sliding Background */}
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`absolute top-1 bottom-1 w-1/2 bg-[#220878] rounded-lg`}
              style={{ left: isLogin ? "4px" : "50%" }}
            />

            <button
              onClick={() => setIsLogin(true)}
              className="relative z-10 flex-1 py-2 text-sm font-medium text-white"
            >
              Sign in
            </button>

            <button
              onClick={() => setIsLogin(false)}
              className="relative z-10 flex-1 py-2 text-sm font-medium text-white"
            >
              Sign up
            </button>
          </div>

          {/* Animated Form */}
          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? "loginForm" : "signupForm"}
              initial={{ opacity: 0, x: 40, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {!isLogin && (
                <div>
                  <label className="text-sm text-[#BEE6D5]">Full Name</label>
                  <div className="flex items-center border border-[#0F5F5C] rounded-lg px-3 py-3 mt-1 bg-[#0F5F5C]/20">
                    <User size={18} className="text-[#BEE6D5] mr-2" />
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full outline-none text-sm bg-transparent text-white placeholder-gray-400"
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-sm text-[#BEE6D5]">Email address</label>
                <div className="flex items-center border border-[#0F5F5C] rounded-lg px-3 py-3 mt-1 bg-[#0F5F5C]/20">
                  <Mail size={18} className="text-[#BEE6D5] mr-2" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full outline-none text-sm bg-transparent text-white placeholder-gray-400"
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-[#BEE6D5]">Password</label>
                <div className="flex items-center border border-[#0F5F5C] rounded-lg px-3 py-3 mt-1 bg-[#0F5F5C]/20">
                  <Lock size={18} className="text-[#BEE6D5] mr-2" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full outline-none text-sm bg-transparent text-white placeholder-gray-400"
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#220878] hover:bg-[#3FA66B] text-white py-3 rounded-lg font-medium transition duration-300 shadow-lg"
              >
                {loading
                  ? isLogin
                    ? "Signing in..."
                    : "Creating..."
                  : isLogin
                    ? "Sign in →"
                    : "Sign Up →"}
              </button>
            </motion.form>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
