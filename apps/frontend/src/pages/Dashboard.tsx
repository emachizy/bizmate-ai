import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { useAuthStore } from "../store/authStore";

export default function Dashboard() {
  const [message, setMessage] = useState("");

  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    api.get("/health").then((res) => {
      setMessage(res.data.message);
    });
  }, []);

  return (
    <div className="p-8">
      {user?.role === "admin" && <button>Manage Users</button>}
      <h1 className="text-3xl font-bold">BizMate AI</h1>

      <p>Welcome, {user?.name}!</p>
      <p>{message}</p>
    </div>
  );
}
