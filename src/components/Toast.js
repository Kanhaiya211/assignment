"use client";

export default function Toast({ message, type = "success", visible }) {
  if (!visible) return null;

  return (
    <div
      className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-lg shadow-lg text-sm font-medium text-white transition-all ${
        type === "success" ? "bg-[#3D8361]" : "bg-red-600"
      }`}
    >
      {message}
    </div>
  );
}