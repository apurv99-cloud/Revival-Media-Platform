import { useState, useContext, useRef, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import RevivalLogo from "../assets/revival-logo.png";

const Navbar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="w-full fixed top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10 px-10 py-4 flex justify-between items-center shadow-lg">
      {/* LEFT SIDE — Logo + Name */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <img
          src={RevivalLogo}
          alt="Revival Logo"
          className="w-9 h-9 object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
        />

        <span className="text-2xl font-bold bg-gradient-to-r from-[#220878] to-[#3FA66B] bg-clip-text text-transparent">
          Revival
        </span>
      </div>

      {/* PROFILE SECTION */}
      <div className="relative" ref={dropdownRef}>
        <div
          onClick={() => setOpen(!open)}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-[#220878] to-[#3FA66B] flex items-center justify-center text-white font-semibold cursor-pointer hover:scale-110 transition duration-300 shadow-md"
        >
          U
        </div>

        {open && (
          <div className="absolute right-0 mt-4 w-48 backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
            <button
              onClick={() => navigate("/")}
              className="w-full text-left px-4 py-3 text-white hover:bg-white/10 transition"
            >
              Dashboard
            </button>

            <button
              onClick={() => {
                logout();
                navigate("/auth");
              }}
              className="w-full text-left px-4 py-3 text-white hover:bg-white/10 transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
