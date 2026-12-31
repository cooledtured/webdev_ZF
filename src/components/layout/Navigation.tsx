
import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, Search, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { resolvePath } from '../../utils/url';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const mediaRef = useRef<HTMLDivElement>(null);
  const desktopSearchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mediaRef.current &&
        !mediaRef.current.contains(event.target as Node)
      ) {
        setIsMediaOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMediaOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (searchQuery.trim()) {
      window.location.href = resolvePath(
        `/posts/search?q=${encodeURIComponent(searchQuery.trim())}`,
      );
    } else {
      if (window.innerWidth >= 640) {
        desktopSearchInputRef.current?.focus();
      } else {
        mobileSearchInputRef.current?.focus();
      }
    }
  };

  const navLinks = [
    { name: 'Home', href: resolvePath('/') },
    { name: 'Podcasts', href: resolvePath('/podcasts') },
    { name: 'Posts', href: resolvePath('/posts') },
    {
      name: 'CCRecommendations',
      href: 'https://ccrecommendations.netlify.app/',
      external: true,
    },
    { name: 'Contact', href: resolvePath('/contact') },
  ];

  const mediaLinks = [
    { name: 'Public Relations', href: resolvePath('/public-relations') },
    { name: 'Statistics', href: resolvePath('/statistics') },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/10">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href={resolvePath('/')}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <span className="text-lg md:text-xl font-black tracking-wider uppercase select-none">
                <span className="text-porcelain">ZEALED</span>
                <span className="text-razzmatazz">FUJOSHI</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav
              className="hidden md:flex items-center gap-8"
              aria-label="Main Navigation"
            >
              {navLinks.slice(0, 3).map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  whileHover={{ y: -2 }}
                  className="text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors border-b-2 border-transparent hover:border-[#FF1177] pb-1"
                >
                  {link.name}
                </motion.a>
              ))}

              {/* Media Dropdown */}
              <div className="relative" ref={mediaRef}>
                <button
                  type="button"
                  onClick={() => setIsMediaOpen((prev) => !prev)}
                  aria-expanded={isMediaOpen}
                  aria-haspopup="true"
                  className="flex items-center gap-1 text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors border-b-2 border-transparent hover:border-[#FF1177] pb-1 cursor-pointer"
                >
                  Media
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${
                      isMediaOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isMediaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 mt-3 w-48 bg-[#120A17] border border-white/10 shadow-xl py-2 z-50"
                      role="menu"
                    >
                      {mediaLinks.map((link) => (
                        <a
                          key={link.name}
                          href={link.href}
                          role="menuitem"
                          onClick={() => setIsMediaOpen(false)}
                          className="block px-4 py-3 text-xs uppercase tracking-wider text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          {link.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.slice(3).map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  whileHover={{ y: -2 }}
                  className="text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors border-b-2 border-transparent hover:border-[#FF1177] pb-1"
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2">
                <form
                  onSubmit={handleSearchSubmit}
                  className="relative group"
                  role="search"
                >
                  <input
                    ref={desktopSearchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search posts..."
                    aria-label="Search posts"
                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-[#FF1177] transition-all w-40 opacity-100"
                  />
                  <button
                    type="submit"
                    aria-label="Submit search or focus search input"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:text-[#FF1177] transition-colors cursor-pointer"
                  >
                    <Search size={14} className="text-white/50" />
                  </button>
                </form>
              </div>

              {/* Existing Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close menu' : 'Open navigation menu'}
                aria-expanded={isOpen}
                className="md:hidden p-2 hover:bg-white/5 rounded-lg transition cursor-pointer"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Existing Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden bg-black/90 backdrop-blur-xl border-t border-white/5"
        >
          <div className="px-4 py-4 space-y-3">
            <form
              onSubmit={handleSearchSubmit}
              className="relative mb-4"
              role="search"
            >
              <input
                ref={mobileSearchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts..."
                aria-label="Search posts"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-[#FF1177]"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/50 hover:text-white cursor-pointer"
              >
                <Search size={18} />
              </button>
            </form>

            <nav aria-label="Mobile Navigation" className="space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="block text-sm uppercase tracking-wider text-white/70 hover:text-white hover:pl-2 transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}

              {/* Media Links in Existing Mobile Menu */}
              <div className="pt-2 border-t border-white/10 space-y-3">
                <span className="block text-xs uppercase tracking-widest text-razzmatazz">
                  Media
                </span>

                {mediaLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block pl-3 text-sm uppercase tracking-wider text-white/70 hover:text-white hover:pl-5 transition-all"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </nav>
          </div>
        </motion.div>
      </header>
    </>
  );
}
