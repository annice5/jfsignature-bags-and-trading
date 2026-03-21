import React, { useState, useRef, useEffect } from 'react';
import { ShoppingCart, Search, User, Menu, X, ChevronDown } from 'lucide-react';
import logo from '../../assets/images/logo.jpg';

const navLinks = [
  { label: 'New In', href: '#' },
  {
    label: 'Clothing',
    href: '#',
    dropdown: [
      { label: 'Adults', href: '#' },
      { label: 'Kids', href: '#' },
    ],
  },
  {
    label: 'Bags',
    href: '#',
    dropdown: [
      { label: 'School Bags', href: '#' },
      { label: 'Lunch Bags', href: '#' },
      { label: 'Travelling Bags', href: '#' },
      { label: 'Handbags', href: '#' },
      { label: 'Laptop Bags', href: '#' },
    ],
  },
 {
    label: 'Shoes',
    href: '#',
    dropdown: [
      { label: 'Kids', href: '#' },
      { label: 'Adults', href: '#' },
    ],
  },
   { label: 'Water Bottle', href: '#' },
  { label: 'Stationery', href: '#' },
  { label: 'Sale', href: '#', accent: true },
];

const DropdownMenu = ({ items, isOpen }) => (
  <div
    className={
      "absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 rounded-xl overflow-hidden shadow-2xl border border-white/10 transition-all duration-200 z-50 " +
      (isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none")
    }
    style={{ background: '#0a2e2a' }}
  >
    {items.map((item) => (
      <a
        key={item.label}
        href={item.href}
        className="block px-5 py-3 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-150 border-b border-white/5 last:border-0"
      >
        {item.label}
      </a>
    ))}
  </div>
);

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [cartCount] = useState(0);
  const navRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggleMobileMenu = (label) => {
    setMobileExpanded((prev) => (prev === label ? null : label));
  };

  return (
    <>
      <div className="h-[110px] md:h-[120px]" />

      <header
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50"
        style={{ background: '#8A8B3A' }}
      >
        <div className="flex items-center justify-between px-6 md:px-10 py-3 border-b border-white/10">

          <button
            aria-label="Search"
            className="text-white/70 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10"
          >
            <Search size={20} />
          </button>

          <div className="flex-1 flex justify-center">
            <a href="/">
              <img src={logo} alt="Signature Bags Logo" className="h-12 md:h-14 object-contain" />
            </a>
          </div>

          <div className="flex items-center space-x-1 md:space-x-2">
            <button
              aria-label="Account"
              className="text-white/70 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10"
            >
              <User size={20} />
            </button>
            <button
              aria-label="Cart"
              className="relative text-white/70 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-400 text-[#06211E] text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              aria-label="Menu"
              className="md:hidden text-white/70 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10 ml-1"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <nav className="hidden md:flex items-center justify-center space-x-1 px-10 py-2">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.dropdown && setOpenDropdown(link.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <a
                href={link.href}
                className={
                  "flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium tracking-wide transition-all duration-150 " +
                  (link.accent
                    ? "text-white font-bold hover:text-white/80 hover:bg-white/10"
                    : "text-white/75 hover:text-white hover:bg-white/10")
                }
              >
                {link.label}
                {link.dropdown && (
                  <ChevronDown
                    size={14}
                    className={
                      "transition-transform duration-200 " +
                      (openDropdown === link.label ? "rotate-180" : "")
                    }
                  />
                )}
              </a>
              {link.dropdown && (
                <DropdownMenu items={link.dropdown} isOpen={openDropdown === link.label} />
              )}
            </div>
          ))}
        </nav>

        <div
          className={
            "md:hidden overflow-hidden transition-all duration-300 " +
            (mobileOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0")
          }
          style={{ background: '#7a7b34' }}
        >
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.dropdown ? (
                  <>
                    <button
                      onClick={() => toggleMobileMenu(link.label)}
                      className={
                        "w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors " +
                        (link.accent ? "text-white font-bold" : "text-white/80 hover:text-white hover:bg-white/10")
                      }
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        size={16}
                        className={
                          "transition-transform duration-200 " +
                          (mobileExpanded === link.label ? "rotate-180" : "")
                        }
                      />
                    </button>
                    <div
                      className={
                        "overflow-hidden transition-all duration-200 " +
                        (mobileExpanded === link.label ? "max-h-64" : "max-h-0")
                      }
                    >
                      <div className="ml-4 border-l border-white/10 pl-3 py-1 space-y-1">
                        {link.dropdown.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            className="block px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                          >
                            {item.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <a
                    href={link.href}
                    className={
                      "block px-4 py-3 rounded-lg text-sm font-medium transition-colors " +
                      (link.accent ? "text-white font-bold hover:text-white/80" : "text-white/80 hover:text-white hover:bg-white/10")
                    }
                  >
                    {link.label}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;