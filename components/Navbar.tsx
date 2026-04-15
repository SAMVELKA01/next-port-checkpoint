import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-black/40 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        
        <h1 className="text-lg font-bold tracking-wide">
          Samuel<span className="text-blue-500">.dev</span>
        </h1>

        <nav className="flex gap-6 text-sm text-gray-300">
          <Link className="hover:text-white transition" href="/">Home</Link>
          <Link className="hover:text-white transition" href="/about">About</Link>
          <Link className="hover:text-white transition" href="/projects">Projects</Link>
          <Link className="hover:text-white transition" href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}