"use client"

import Link from "next/link"

export function CTASection() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/kids-fashion-background.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(2px)",
        }}
      />

      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black/20 z-0" />

      <div className="container mx-auto relative z-10">
        {/* Title and description */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Pronto para Começar?</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Junte-se a milhares de empresas que já transformaram seus negócios com nossa plataforma.
          </p>
        </div>

        {/* Two cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Vendor card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-12 shadow-2xl flex flex-col items-center text-center transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:-translate-y-2">
            <h3 className="text-3xl font-bold text-[#0a0e3d] mb-6">Fornecedores</h3>
            <p className="text-lg text-[#0a0e3d]/80 mb-8 leading-relaxed">
              Fale com um especialista e coloque seu showroom no caminho certo
            </p>
            <Link href="/cadastro">
              <button className="group relative px-8 py-3 rounded-full font-semibold transition-all duration-300 overflow-hidden">
                {/* Gradient border */}
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] p-[2px]">
                  <span className="flex h-full w-full items-center justify-center rounded-full bg-white group-hover:bg-transparent transition-colors duration-300" />
                </span>

                {/* Button content */}
                <span className="relative bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent group-hover:text-white transition-colors duration-300">
                  Sou Fornecedor
                </span>
              </button>
            </Link>
          </div>

          {/* Retailer card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-12 shadow-2xl flex flex-col items-center text-center transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:-translate-y-2">
            <h3 className="text-3xl font-bold text-[#0a0e3d] mb-6">Varejistas</h3>
            <p className="text-lg text-[#0a0e3d]/80 mb-8 leading-relaxed">
              Crie sua conta hoje e ganhe acesso instantâneo a centenas de showrooms
            </p>
            <Link href="/cadastro">
              <button className="group relative px-8 py-3 rounded-full font-semibold transition-all duration-300 overflow-hidden">
                {/* Gradient border */}
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] p-[2px]">
                  <span className="flex h-full w-full items-center justify-center rounded-full bg-white group-hover:bg-transparent transition-colors duration-300" />
                </span>

                {/* Button content */}
                <span className="relative bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent group-hover:text-white transition-colors duration-300">
                  Sou Varejista
                </span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
