import React, { useState } from "react";
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff } from "react-icons/fi";
import bgImage from "../assets/agroconnectlogin.jpg";
import { loginUser, registerUser } from "../api"; // ✅ import API

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const toggleForm = () => setIsLogin(!isLogin);
  const togglePassword = () => setShowPassword(!showPassword);

  // ✅ Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const res = await loginUser({ email: form.email, password: form.password });
        alert("✅ Login successful!");
        console.log("Login Response:", res.data);

        // Save token for future requests
        localStorage.setItem("token", res.data.token);
      } else {
        const res = await registerUser(form);
        alert("✅ Registration successful!");
        console.log("Register Response:", res.data);
      }
    } catch (err) {
      console.error("Auth Error:", err);
      alert("❌ Something went wrong, please try again.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${bgImage})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-40"></div>

      {/* Auth Card */}
      <div className="relative z-10 bg-white bg-opacity-70 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-full max-w-md sm:p-6">
        {/* Logo + Title */}
        <div className="flex items-center justify-center mb-8">
          <span className="text-3xl">🌱</span>
          <h2 className="text-3xl font-bold ml-2 text-green-700">
            Agro-Connect
          </h2>
        </div>

        <h3 className="text-xl font-semibold text-center mb-6">
          {isLogin ? "Login to your account" : "Create a new account"}
        </h3>

        {/* Form */}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="relative">
              <FiUser className="absolute top-3 left-3 text-gray-400" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="w-full border border-gray-300 px-10 py-2 rounded-lg focus:ring-2 focus:ring-green-500 outline-none shadow-sm"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="relative">
            <FiMail className="absolute top-3 left-3 text-gray-400" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full border border-gray-300 px-10 py-2 rounded-lg focus:ring-2 focus:ring-green-500 outline-none shadow-sm"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="relative">
            <FiLock className="absolute top-3 left-3 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="w-full border border-gray-300 px-10 py-2 rounded-lg focus:ring-2 focus:ring-green-500 outline-none shadow-sm"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              onClick={togglePassword}
              className="absolute top-3 right-3 text-gray-500"
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <button
            type="submit"
            className="bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-500 transition-transform transform hover:scale-105 shadow-md"
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        {/* Toggle Login/Register */}
        <p className="text-sm text-gray-700 mt-6 text-center">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <button
            onClick={toggleForm}
            className="text-green-600 font-semibold hover:underline"
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}





