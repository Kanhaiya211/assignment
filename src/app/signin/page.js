"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Toast from "@/components/Toast";

export default function SignIn() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [toast, setToast] = useState({ visible: false, message: "", type: "success" });

  const showToast = (message, type = "success") => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast({ visible: false, message: "", type }), 2500);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      showToast("Please fill in all fields", "error");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const matchedUser = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!matchedUser) {
      showToast("Invalid email or password", "error");
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
    showToast("Login successful!", "success");

    setTimeout(() => {
      router.push("/");
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#FDFCFB] flex items-center justify-center px-6">
      <Toast {...toast} />
      <div className="w-full max-w-sm border border-[#3D8361] rounded-xl p-8">
        <h1 className="text-2xl font-bold text-[#1E2A1E] text-center mb-2">
          Welcome back
        </h1>
        <p className="text-sm text-[#1E2A1E]/60 text-center mb-8">
          Sign in to your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1E2A1E]/80 mb-1.5">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-lg border border-[#E5E1DA] focus:outline-none focus:ring-2 focus:ring-[#3D8361]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1E2A1E]/80 mb-1.5">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg border border-[#E5E1DA] focus:outline-none focus:ring-2 focus:ring-[#3D8361]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-[#3D8361] text-white font-medium hover:bg-[#2f684c] transition-colors"
          >
            Sign in
          </button>
        </form>

        <p className="text-center text-sm text-[#1E2A1E]/60 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-[#3D8361] font-medium hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </main>
  );
}