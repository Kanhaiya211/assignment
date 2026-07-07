import Navbar from "@/components/Navbar";
import AnimalCarousel from "@/components/AnimalCarousel";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFCFB]">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm font-semibold text-[#3D8361] uppercase tracking-wide mb-4">
            Get in touch with Wildlife
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1E2A1E] mb-4 leading-tight">
            Discover the animal kingdom
          </h1>
          <p className="text-lg text-[#1E2A1E]/70 mb-8">
            Sign up to explore wildlife stories and photos from the wild 
          </p>
          
        </div>

        <div className="flex justify-center">
          <AnimalCarousel />
        </div>
      </section>
    </main>
  );
}