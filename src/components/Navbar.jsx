import React, { useState } from "react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-2xl">S</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">SAMBAL</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#about"
              className="text-gray-900 font-medium hover:text-red-600 transition-colors relative"
            >
              Tentang Kami
              <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-red-600"></div>
            </a>
            <a
              href="#harga"
              className="text-gray-700 font-medium hover:text-red-600 transition-colors"
            >
              Daftar Harga
            </a>
            <a
              href="#contact"
              className="text-gray-700 font-medium hover:text-red-600 transition-colors"
            >
              Kontak
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            {/* Contact Info */}
            <div className="hidden sm:flex items-center space-x-2 text-gray-600">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span className="text-sm">+62 812-3456-7890</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-600 hover:text-red-600 transition-colors"
            >
              {isMobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
              <a
                href="#about"
                className="block px-3 py-2 text-gray-900 font-medium hover:text-red-600 transition-colors"
              >
                Tentang Kami
              </a>
              <a
                href="#harga"
                className="block px-3 py-2 text-gray-700 font-medium hover:text-red-600 transition-colors"
              >
                Daftar Harga
              </a>
              <a
                href="#contact"
                className="block px-3 py-2 text-gray-700 font-medium hover:text-red-600 transition-colors"
              >
                Kontak
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
