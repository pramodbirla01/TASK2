"use client";
import { useState } from "react";
import LoginForm from "../components/LoginForm";
import CategoryManager from "../components/category/CategoryManager";

export default function Home() {
  const [token, setToken] = useState<string | null>(null);
  const handleLogout = () => setToken(null);
  return (
    <>
      {!token ? (
        <LoginForm onLogin={setToken} />
      ) : (
        <CategoryManager token={token} onLogout={handleLogout} />
      )}
    </>
  );
}
