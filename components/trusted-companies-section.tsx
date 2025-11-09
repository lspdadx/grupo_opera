"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const companies = [
  { name: "Ópera Kids", logo: "/opera-kids-logo.png" },
  { name: "Tip Toey Joey", logo: "/tip-toey-joey-logo.png" },
  { name: "Doll", logo: "/doll-logo.png" },
  { name: "Mac Bebê", logo: "/mac-bebe-logo.png" },
  { name: "Noruega", logo: "/noruega-logo.jpg" },
  { name: "Analu Tricot Bebê", logo: "/analu-logo.png" },
  { name: "Felize", logo: "/felize-logo.png" },
  { name: "Coquelicot", logo: "/coquelicot-logo.jpg" },
  { name: "Bicho Brasil", logo: "/bicho-brasil-logo.jpg" },
  { name: "Children Fantasias", logo: "/children-fantasias-logo.jpeg" },
  { name: "Donavana", logo: "/donavana-logo.jpg" },
  { name: "Aramis Next", logo: "/aramis-next-logo.jpg" },
  { name: "Estúdio Casa Mila", logo: "/estudio-casa-mila-logo.png" },
  { name: "Empapelados", logo: "/empapelados-logo.png" },
  { name: "Casulo de Anjo", logo: "/casulo-de-anjo-logo.png" },
  { name: "Estella & Co", logo: "/estella-co-logo.png" },
  { name: "Camu Camu", logo: "/camu-camu-logo.png" },
  { name: "Banho Maria", logo: "/banho-maria-logo.png" },
  { name: "Bembé Atelier", logo: "/bembe-atelier-logo.png" },
  { name: "Amici Bebe", logo: "/amici-bebe-logo.png" },
  { name: "Bioland", logo: "/bioland-logo.png" },
  { name: "Aline Almeida Prado", logo: "/aline-almeida-prado-logo.png" },
  { name: "BSD Brinquedos", logo: "/bsd-brinquedos-logo.jpg" },
  { name: "Aaran Baby", logo: "/aaran-baby-logo.jpeg" },
  { name: "La Magie Kids", logo: "/logos/la-magie-kids.jpg" },
  { name: "Kidstar", logo: "/logos/kidstar.jpeg" },
  { name: "Lumilu", logo: "/logos/lumilu.png" },
  { name: "Kiddo", logo: "/logos/kiddo.png" },
  { name: "Laços Blush", logo: "/logos/lacos-blush.png" },
  { name: "MAM Baby", logo: "/logos/mam-baby.png" },
  { name: "Keko", logo: "/logos/keko.png" },
  { name: "Luft Shoes", logo: "/logos/luft-shoes.png" },
  { name: "Lolly Brasil", logo: "/logos/lolly-brasil.png" },
  { name: "Luna Kids", logo: "/logos/luna-kids.png" },
  { name: "Tati Delphino", logo: "/logos/tati-delphino.jpeg" },
  { name: "Tomorrow People", logo: "/logos/tomorrow-people.png" },
  { name: "Petit Mouton", logo: "/logos/petit-mouton.png" },
  { name: "Poupon", logo: "/logos/poupon.png" },
  { name: "Roupa Para Brincar", logo: "/logos/roupa-para-brincar.png" },
  { name: "Modernice Kids", logo: "/logos/modernice-kids.jpg" },
  { name: "Minusca", logo: "/logos/minusca.png" },
  { name: "Petit Môme", logo: "/logos/petit-mome.jpg" },
  { name: "Pimpolho", logo: "/logos/pimpolho.jpg" },
  { name: "Vik Viola", logo: "/logos/vik-viola.jpg" },
  { name: "Vira & Mexe", logo: "/logos/vira-mexe.jpg" },
  { name: "Xodó Acessórios", logo: "/logos/xodo-acessorios.jpg" },
  { name: "SHEIN Marketplace", logo: "/logos/shein-marketplace.png" },
]

export function TrustedCompaniesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerView = 5

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % companies.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + companies.length) % companies.length)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % companies.length)
  }

  const getVisibleCompanies = () => {
    const visible = []
    for (let i = 0; i < itemsPerView; i++) {
      visible.push(companies[(currentIndex + i) % companies.length])
    }
    return visible
  }

  return (
    <section className="py-20 px-6 bg-[#0a0e3d] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c5aa0] bg-clip-text text-transparent">
          Confiada por centenas de marcas e empresas do universo da moda e lifestyle infantil
        </h2>

        <div className="relative">
          {/* Botão anterior */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors"
            aria-label="Empresa anterior"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          {/* Carrossel de logos */}
          <div className="flex items-center justify-center gap-8 px-16">
            {getVisibleCompanies().map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="flex-shrink-0 w-48 h-28 flex items-center justify-center bg-white rounded-xl p-6 hover:shadow-lg transition-all"
              >
                <Image
                  src={company.logo || "/placeholder.svg"}
                  alt={company.name}
                  width={180}
                  height={100}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>

          {/* Botão próximo */}
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors"
            aria-label="Próxima empresa"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="flex justify-center mt-12">
          <Link href="/catalogo">
            <button className="group relative flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border-2 hover:bg-gradient-to-r hover:from-[#7ed957] hover:via-[#4db8a8] hover:to-[#2c3e8f] transition-all duration-300 shadow-md hover:shadow-lg overflow-hidden">
              {/* Gradient border effect */}
              <span
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] opacity-100 group-hover:opacity-0 transition-opacity"
                style={{ padding: "2px" }}
              >
                <span className="absolute inset-[2px] bg-white rounded-full" />
              </span>

              {/* Button content */}
              <span className="relative font-medium bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent group-hover:text-[#0a0e3d] transition-all">
                Todas as Marcas
              </span>
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
