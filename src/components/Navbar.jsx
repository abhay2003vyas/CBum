import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Training", href: "#training" },
    { name: "Workouts", href: "#workouts" },
    { name: "Philosophy", href: "#philosophy" },
    { name: "About", href: "#about" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-md border-b border-white/10" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-red-600 flex items-center justify-center font-black">
            A
          </div>

          <div>
            <p className="font-black tracking-widest text-lg leading-none">
              ASCEND
            </p>

            <span className="text-[9px] tracking-[0.35em] text-gray-400">
              TRAINING SYSTEM
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#training"
          className="hidden md:block bg-white text-black px-6 py-3 text-sm font-bold hover:bg-red-600 hover:text-white transition"
        >
          START TRAINING
        </a>

        {/* Mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="relative md:hidden bg-black border-t border-white/10">
          <nav className="flex flex-col px-6 py-6 gap-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-gray-300 hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;