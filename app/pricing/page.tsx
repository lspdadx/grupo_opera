"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useEffect } from "react"
import { Check, Info } from "lucide-react"

export default function PricingPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          {/* Header Section */}
          <div className="text-center mb-16">
            <p className="text-lg font-medium mb-4">
              <span className="bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent">
                Preços
              </span>
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-[#0a0e3d] mb-8">Planos de Preços</h1>
            <h2 className="text-3xl md:text-4xl font-semibold">
              <span className="bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent">
                Marcas
              </span>{" "}
              <span className="bg-gradient-to-r from-[#4db8a8] via-[#7ed957] to-[#2c3e8f] bg-clip-text text-transparent">
                & Distribuidores
              </span>
            </h2>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Mensal Plan */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition-all relative">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-lg z-10">
                <div className="text-center">
                  <p className="text-white text-sm font-bold leading-tight">PROMO</p>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-3xl font-bold text-[#0a0e3d] mb-8 text-left">MENSAL</h3>

                <div className="mb-8">
                  <div className="flex items-baseline gap-2 mb-2 opacity-50">
                    <span className="text-2xl font-bold text-gray-400 line-through">R$</span>
                    <span className="font-bold text-gray-400 line-through text-3xl">397,00</span>
                    <span className="text-gray-400 text-sm line-through">/mês</span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-[#0a0e3d]">R$</span>
                    <span className="font-bold text-[#0a0e3d] text-5xl">317,60</span>
                    <span className="text-gray-600 text-lg leading-4">/mês</span>
                  </div>

                  <p className="text-orange-600 text-sm font-semibold">Válido até 31/10/2025</p>
                </div>

                <hr className="border-gray-200 mb-6" />

                <div className="mb-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">20% de desconto no pagamento mensal + 3% sob as vendas</p>
                  </div>
                </div>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#4db8a8] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700">1 usuário</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#4db8a8] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700">
                      Acesso mensal à plataforma on-line B2B Ópera de venda no atacado
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#4db8a8] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700">
                      Participação da revista mensal enviada a todos os +de 10mil lojistas cadastrados no sistema Ópera
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Semestral Plan */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition-all">
              <div className="p-8">
                <h3 className="text-3xl font-bold text-[#0a0e3d] mb-8 text-left">SEMESTRAL</h3>

                <div className="mb-8">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-[#0a0e3d]">R$</span>
                    <span className="font-bold text-[#0a0e3d] text-5xl">297,00</span>
                    <span className="text-gray-600 text-lg">/mês</span>
                  </div>
                  <p className="text-gray-500 text-sm">Total: R$ 1.782,00/semestre</p>
                </div>

                <hr className="border-gray-200 mb-6" />

                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">25% de desconto no pagamento semestral + 3% sob as vendas</p>
                  </div>
                </div>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#4db8a8] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700">1 usuário</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#4db8a8] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700">
                      Acesso mensal à plataforma on-line B2B Ópera de venda no atacado
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#4db8a8] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700">
                      Participação da revista mensal enviada a todos os +de 10mil lojistas cadastrados no sistema Ópera
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Anual Plan */}
            <div className="bg-gradient-to-br from-[#d4f4dd] to-[#b8f4d4] rounded-3xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition-all relative">
              {/* Most Popular Badge */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#1a1f4d] rounded-full flex items-center justify-center shadow-lg z-10">
                <div className="text-center">
                  <p className="text-white text-xs font-bold leading-tight">MAIS</p>
                  <p className="text-white text-xs font-bold leading-tight">POPULAR</p>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-3xl font-bold text-[#0a0e3d] mb-8 text-left">ANUAL</h3>

                <div className="mb-8">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-[#0a0e3d]">R$</span>
                    <span className="font-bold text-[#0a0e3d] text-5xl">197,00</span>
                    <span className="text-gray-700 text-lg">/mês</span>
                  </div>
                  <p className="text-gray-600 text-sm">Total: R$ 2.364,00/ano</p>
                </div>

                <hr className="border-gray-300 mb-6" />

                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">50% de desconto no pagamento anual + 3% sob as vendas</p>
                  </div>
                </div>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#4db8a8] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700">1 usuário</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#4db8a8] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700">
                      Acesso mensal à plataforma on-line B2B Ópera de venda no atacado
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#4db8a8] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-700">
                      Participação da revista mensal enviada a todos os +de 10mil lojistas cadastrados no sistema Ópera
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
