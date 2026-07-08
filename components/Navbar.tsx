"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-24">
        {/* Logo */}
        <a href="/" className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt="FloraNorte"
            width={60}
            height={60}
            priority
          />

          <div>
            <h1 className="text-2xl font-bold text-[#324226]">
              FloraNorte
            </h1>

            <p className="text-sm text-gray-500">
              Dale vida a tu hogar
            </p>
          </div>
        </a>

        {/* Menú escritorio */}
        <nav className="hidden lg:flex gap-10 font-medium text-gray-700">
          <a className="nav-link" href="#">
            Inicio
          </a>

          <a className="nav-link" href="#nosotros">
            Nosotros
          </a>

          <a className="nav-link" href="#productos">
            Productos
          </a>

          <a className="nav-link" href="#contacto">
            Contacto
          </a>
        </nav>

        {/* Botón escritorio */}
        <a
          href="https://wa.me/526141234567"
          className="hidden lg:inline-block btn-primary"
        >
          WhatsApp
        </a>

        {/* Botón menú móvil */}
        <button
          className="lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <X size={30} />
          ) : (
            <Menu size={30} />
          )}
        </button>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="flex flex-col p-6 gap-5">
            <a href="#">Inicio</a>

            <a href="#nosotros">Nosotros</a>

            <a href="#productos">Productos</a>

            <a href="#contacto">Contacto</a>

            <a
              href="https://wa.me/526141234567"
              className="btn-primary text-center"
            >
              WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}