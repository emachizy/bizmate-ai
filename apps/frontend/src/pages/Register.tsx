import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { registerRequest } from "../services/authService";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    await registerRequest(name, email, password);

    navigate("/login");
  };

  return <form onSubmit={submit}>{/* Inputs */}</form>;
}
