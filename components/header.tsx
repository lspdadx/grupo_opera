"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"

export function Header() {
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: "smooth" })
    window.history.pushState({}, "", "/")
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0e3d]/80 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center" onClick={handleLogoClick}>
            <Image src="/opera-logo.png" alt="Ópera" width={64} height={64} className="h-16 w-16 rounded-full" />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/nossa-historia" className="text-white hover:text-white/80 transition-colors">
              Nossa História
            </Link>
            <Link href="/recursos" className="text-white hover:text-white/80 transition-colors">
              O que oferecemos
            </Link>
            <Link href="/catalogo" className="text-white hover:text-white/80 transition-colors">
              Catálogo
            </Link>
            <Link href="/live" className="text-white hover:text-white/80 transition-colors">
              Live
            </Link>
            <a href="/pricing" className="text-white hover:text-white/80 transition-colors">
              Preços
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/cadastro"
              className="group relative flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border-2 hover:bg-gradient-to-r hover:from-[#7ed957] hover:via-[#4db8a8] hover:to-[#2c3e8f] transition-all duration-300 shadow-md hover:shadow-lg overflow-hidden"
            >
              {/* Gradient border effect */}
              <span
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] opacity-100 group-hover:opacity-0 transition-opacity"
                style={{ padding: "2px" }}
              >
                <span className="absolute inset-[2px] bg-white rounded-full" />
              </span>

              {/* Button content */}
              <span className="relative font-medium bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent group-hover:text-[#0a0e3d] transition-all">
                Cadastre-se
              </span>
            </Link>

            <Link
              href="/login"
              className="group relative flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border-2 hover:bg-gradient-to-r hover:from-[#7ed957] hover:via-[#4db8a8] hover:to-[#2c3e8f] transition-all duration-300 shadow-md hover:shadow-lg overflow-hidden"
            >
              {/* Gradient border effect */}
              <span
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] opacity-100 group-hover:opacity-0 transition-opacity"
                style={{ padding: "2px" }}
              >
                <span className="absolute inset-[2px] bg-white rounded-full" />
              </span>

              {/* Button content */}
              <span className="relative font-medium bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent group-hover:text-[#0a0e3d] transition-all">
                Entrar
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
