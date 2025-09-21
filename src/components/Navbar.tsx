"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-6">
        <h1 className="text-lg font-bold tracking-wide">Visionary Hub</h1>
        <ul className="flex space-x-6 font-medium">
          <li><Link href="/">🏠 Home</Link></li>
          <li><Link href="/about">📖 About</Link></li>
          <li><Link href="/services">🛠 Services</Link></li>
          <li><Link href="/portfolio">📂 Portfolio</Link></li>
          <li><Link href="/contact">📩 Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
