import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function BuyersSection() {
  return (
    <section className="bg-white py-20 px-6 relative overflow-hidden">
      {/* Decorative pink curves in top right */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-20">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <path d="M 0,100 Q 50,50 100,100 T 200,100" stroke="#7ed957" strokeWidth="2" fill="none" opacity="0.3" />
          <path d="M 0,120 Q 50,70 100,120 T 200,120" stroke="#4db8a8" strokeWidth="2" fill="none" opacity="0.3" />
          <path d="M 0,140 Q 50,90 100,140 T 200,140" stroke="#2c3e8f" strokeWidth="2" fill="none" opacity="0.3" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Tablet mockup */}
          <div className="relative">
            <div className="relative w-full max-w-[600px] mx-auto">
              {/* Tablet shadow */}
              <div className="absolute inset-0 bg-black/20 blur-3xl translate-y-8 rounded-3xl" />

              {/* Tablet frame */}
              <div className="relative bg-black rounded-[2.5rem] p-3 shadow-2xl">
                <div className="bg-[#0a0e3d] rounded-[2rem] overflow-hidden">
                  <Image
                    src="/tablet-interface-new.png"
                    alt="Interface da plataforma mostrando marcas de moda infantil"
                    width={1100}
                    height={900}
                    className="w-full h-auto drop-shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent">
              Para Compradores
            </h3>

            <h2 className="text-4xl md:text-5xl font-bold text-[#0a0e3d] leading-tight">
              A Loja Única para compradores
            </h2>

            <p className="text-lg text-[#0a0e3d]/80 leading-relaxed">
              Um único login para <span className="font-bold text-[#0a0e3d]">acesso direto e ilimitado</span> a centenas
              de marcas top, <span className="font-bold text-[#0a0e3d]">pedidos fáceis</span>, pagamentos online,{" "}
              <span className="font-bold text-[#0a0e3d]">0% de comissões</span>, suporte ao cliente, passe gratuito para
              Playtime & Kid's Hub... Estas são algumas das coisas que fazem do SmarterONE o favorito dos compradores
              profissionais!
            </p>

            <button className="group relative px-8 py-3 rounded-full font-semibold transition-all duration-300 overflow-hidden">
              {/* Gradient border */}
              <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] p-[2px]">
                <span className="flex h-full w-full items-center justify-center rounded-full bg-white group-hover:bg-transparent transition-colors duration-300" />
              </span>

              {/* Button content */}
              <a
                href="/cadastro"
                className="relative flex items-center gap-2 bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent group-hover:text-[#0a0e3d] transition-colors duration-300"
              >
                Cadastre-se
                <ArrowRight className="w-5 h-5 text-[#7ed957] group-hover:text-[#0a0e3d] transition-colors duration-300" />
              </a>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
