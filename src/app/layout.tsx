"use client";

import "./globals.css";
import Link from "next/link";
import { useState } from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <html lang="en">

      <body className="bg-white text-slate-900 overflow-x-hidden">

        {/* NAVBAR */}

        <header className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-white/10">

          <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">

            {/* LOGO */}

            <Link
              href="/"
              className="flex items-center gap-3"
            >

              <img
                src="/logo.png"
                alt="Hiteck Logo"
                className="h-14 md:h-20 w-auto object-contain"
              />

              <div>

                <h1 className="text-white text-lg md:text-3xl font-black leading-none">
                  Hiteck Transport
                </h1>

                <p className="text-slate-300 text-[10px] md:text-sm mt-1 tracking-[2px] uppercase">
                  Packers • Movers • Logistics
                </p>

              </div>

            </Link>

            {/* DESKTOP MENU */}

            <nav className="hidden md:flex items-center gap-10 text-white font-medium text-lg">

              <Link href="/" className="hover:text-sky-400 transition">
                Home
              </Link>

              <Link href="/about" className="hover:text-sky-400 transition">
                About
              </Link>

              <Link href="/services" className="hover:text-sky-400 transition">
                Services
              </Link>

              <Link href="/contact" className="hover:text-sky-400 transition">
                Contact
              </Link>

            </nav>

            {/* MOBILE HAMBURGER */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-white text-3xl"
            >
              ☰
            </button>

          </div>

          {/* MOBILE MENU */}

          {menuOpen && (

            <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10">

              <div className="flex flex-col p-6 gap-6 text-white text-lg font-medium">

                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                >
                  Home
                </Link>

                <Link
                  href="/about"
                  onClick={() => setMenuOpen(false)}
                >
                  About
                </Link>

                <Link
                  href="/services"
                  onClick={() => setMenuOpen(false)}
                >
                  Services
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact
                </Link>

              </div>

            </div>

          )}

        </header>

        {/* PAGE CONTENT */}

        <div className="min-h-screen">
          {children}
        </div>

        {/* WHATSAPP FLOATING BUTTON */}

        <a
          href="https://wa.me/919337176600"
          target="_blank"
          className="fixed bottom-6 right-6 z-50"
        >

          <div className="bg-green-500 hover:bg-green-400 transition w-16 h-16 rounded-full flex items-center justify-center shadow-2xl">

            <img
              src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
              className="w-9 h-9"
            />

          </div>

        </a>

        {/* FOOTER */}

        <footer className="bg-slate-950 text-white py-16">

          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

            <div>

              <img
                src="/logo.png"
                alt="Hiteck Logo"
                className="h-20 mb-6 object-contain"
              />

              <p className="text-slate-400 leading-8">
                Plot No- S3/96,
                Mancheswar Industrial Estate,
                Rasulgarh
              </p>

            </div>

            <div>

              <h2 className="text-xl font-semibold mb-4">
                Contact
              </h2>

              <p className="text-slate-400">
                +91 9337176600
              </p>

              <p className="text-slate-400">
                hiteck_packers@yahoo.com
              </p>

            </div>

            <div>

              <h2 className="text-xl font-semibold mb-4">
                Services
              </h2>

              <p className="text-slate-400">
                Packers & Movers
              </p>

              <p className="text-slate-400">
                Warehouse Services
              </p>

              <p className="text-slate-400">
                Industrial Logistics
              </p>

            </div>

          </div>

        </footer>

      </body>

    </html>
  );
}