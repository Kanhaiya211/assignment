import Link from "next/link";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-[#E5E1DA] max-w-6xl mx-auto">
      <Link href="/" className="text-xl font-bold text-[#1E2A1E]">
        Home
      </Link>
      <nav className="flex items-center gap-4">
        <Link
          href="/signin"
          className="text-sm font-medium text-[#1E2A1E]/70 hover:text-[#1E2A1E]"
        >
          Sign in
        </Link>
        <Link
          href="/signup"
          className="text-sm font-medium px-4 py-2 rounded-lg bg-[#3D8361] text-white hover:bg-[#2f684c] transition-colors"
        >
          Sign up
        </Link>
      </nav>
    </header>
  );
}