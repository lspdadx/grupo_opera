"use client"

import { ProductCard } from "@/components/product-card"
import { AnalyticsCard } from "@/components/analytics-card"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center max-w-5xl mx-auto mb-16">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">A Plataforma </span>
            <span className="bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent">
              B2B Completa para moda e lifestyle infantil
            </span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
            SmarterONE é uma plataforma B2B completa de pedidos e CRM, oferecendo à equipe de vendas de uma marca o
            showroom perfeito para centralizar e gerenciar todas as suas vendas, além de conectar-se com novos
            compradores.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto h-[600px]">
          {/* Product Card - Left */}
          <div className="absolute left-0 top-20 z-20 animate-float">
            <ProductCard />
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 top-0 z-30 animate-float-delayed">
            <Badge className="bg-gradient-to-r from-[#7ed957] to-[#4db8a8] text-white px-6 py-2 text-sm font-medium rounded-full border-0">
              Plataforma B2B 360°
            </Badge>
          </div>

          {/* Photo Grid - Center */}
          <div className="absolute left-1/2 -translate-x-1/2 top-32 z-10">
            <div className="grid grid-cols-3 gap-2 w-[500px] bg-white/5 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
              <img
                src="/kids-fashion-photo-1.jpg"
                alt="Moda infantil"
                className="w-full h-32 object-cover rounded-lg"
              />
              <img
                src="/kids-fashion-photo-2.jpg"
                alt="Moda infantil"
                className="w-full h-32 object-cover rounded-lg"
              />
              <img
                src="/kids-fashion-photo-3.jpg"
                alt="Moda infantil"
                className="w-full h-32 object-cover rounded-lg"
              />
              <img
                src="/kids-fashion-photo-4.jpg"
                alt="Moda infantil"
                className="w-full h-32 object-cover rounded-lg"
              />
              <img
                src="/kids-fashion-photo-5.jpg"
                alt="Moda infantil"
                className="w-full h-32 object-cover rounded-lg"
              />
              <img
                src="/kids-fashion-photo-6.jpg"
                alt="Moda infantil"
                className="w-full h-32 object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Analytics Card - Right */}
          <div className="absolute right-0 top-16 z-20 animate-float">
            <AnalyticsCard />
          </div>

          <div className="absolute right-20 bottom-32 z-30 animate-float-delayed">
            <Badge className="bg-gradient-to-r from-[#7ed957] to-[#4db8a8] text-white px-6 py-2 text-sm font-medium rounded-full border-0">
              Do pedido ao faturamento
            </Badge>
          </div>

          <div className="absolute left-20 bottom-0 z-30 animate-float">
            <Badge className="bg-gradient-to-r from-[#7ed957] to-[#4db8a8] text-white px-6 py-2 text-sm font-medium rounded-full border-0">
              Conecte-se com o mundo
            </Badge>
          </div>

          {/* Orders Card - Bottom Center */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 z-20">
            <div className="bg-white rounded-2xl p-6 shadow-2xl w-64">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Pedidos</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Pendentes</span>
                  <span className="text-sm font-semibold text-gray-900">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Processando</span>
                  <span className="text-sm font-semibold text-gray-900">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Concluídos</span>
                  <span className="text-sm font-semibold text-gray-900">156</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 6s ease-in-out infinite 1s;
        }
      `}</style>
    </section>
  )
}
