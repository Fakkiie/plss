// src/components/Header.tsx
import Image from "next/image";
import logo from "@/assets/logo.png";

export default function Header() {
  return (
    <header className="fixed top-0 z-20 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <Image
            src={logo}
            alt="Pre-Law Student Society logo"
            width={80}
            height={80}
            className="h-16 w-16 object-contain"
          />
          <div className="text-lg font-semibold text-slate-900">
            Pre-Law Student Society
          </div>
        </div>

        <nav className="hidden gap-6 text-sm font-medium text-slate-700 md:flex">
          <a href="#about" className="hover:text-primary">
            About
          </a>
          <a href="#team" className="hover:text-primary">
            Team
          </a>
          <a href="#resources" className="hover:text-primary">
            Resources & Events
          </a>
          <a href="#join" className="hover:text-primary">
            Join Us
          </a>
          <a href="#contact" className="hover:text-primary">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
