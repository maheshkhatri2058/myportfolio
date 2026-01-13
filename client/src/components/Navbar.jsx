import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="fixed top-0 w-full bg-zinc-950/80 backdrop-blur border-b border-zinc-800 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
       <div className="flex items-center gap-3">
        <img
          src="icon.png"
          alt="Mahesh Khatri Logo"
          className="w-8 h-8 object-contain"
        />
        <span className="font-semibold text-lg">
          Mahesh Khatri
        </span>
      </div>


        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-sm text-zinc-300">
          <li><a href="#skills" className="hover:text-white">Skills</a></li>
          <li><a href="#projects" className="hover:text-white">Projects</a></li>
          <li><a href="#experience" className="hover:text-white">Experience</a></li>
          <li><a href="#contact" className="hover:text-white">Contact</a></li>
        </ul>

        {/* Hamburger Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-zinc-300 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-current"></span>
            <span className="block w-6 h-0.5 bg-current"></span>
            <span className="block w-6 h-0.5 bg-current"></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-zinc-950 border-t border-zinc-800">
          <ul className="flex flex-col px-6 py-6 space-y-4 text-sm text-zinc-300">
            <li>
              <a href="#skills" onClick={closeMenu} className="block hover:text-white">
                Skills
              </a>
            </li>
            <li>
              <a href="#projects" onClick={closeMenu} className="block hover:text-white">
                Projects
              </a>
            </li>
            <li>
              <a href="#experience" onClick={closeMenu} className="block hover:text-white">
                Experience
              </a>
            </li>
            <li>
              <a href="#contact" onClick={closeMenu} className="block hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
