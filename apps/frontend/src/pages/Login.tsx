import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginRequest } from "../services/authService";

import { useAuthStore } from "../store/authStore";

export default function Login() {
  const navigate = useNavigate();

  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const result = await loginRequest(email, password);

      login(result.token, result.user);

      navigate("/dashboard");
    } catch {
      alert("Login failed");
    }
  };

  const logout = useAuthStore((state) => state.logout);
  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit} className="w-96 p-6 shadow-lg rounded-xl">
        <h1 className="text-3xl font-bold mb-6">BizMate Login</h1>

        <input
          className="border p-3 w-full mb-4"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border p-3 w-full mb-4"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-black text-white p-3 w-full rounded">
          Login
        </button>
      </form>
      <button
        onClick={() => {
          logout();

          navigate("/login");
        }}
      >
        Logout
      </button>
    </div>
  );
}
