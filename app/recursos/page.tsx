"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ShoppingCart, CreditCard, BarChart3, Truck, Shield, Smartphone } from "lucide-react"
import { useEffect } from "react"

export default function RecursosPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const recursos = [
    {
      icon: ShoppingCart,
      title: "Carrinho Multi-Fornecedor",
      description: "Compre de vários fornecedores em um único pedido. Sistema inteligente de envio e pagamento.",
    },
    {
      icon: CreditCard,
      title: "Pagamentos Divididos",
      description:
        "Pagamentos automáticos divididos entre fornecedores. Integração com Pagar.me para máxima segurança.",
    },
    {
      icon: BarChart3,
      title: "Análises Avançadas",
      description: "Painel completo com métricas de vendas, produtos mais vendidos e relatórios detalhados.",
    },
    {
      icon: Truck,
      title: "Gestão de Envio",
      description: "Cálculo automático de frete com Melhor Envio. Múltiplas transportadoras e opções de entrega.",
    },
    {
      icon: Shield,
      title: "Segurança Total",
      description: "SSL, autenticação de dois fatores, logs de auditoria e proteção contra fraudes.",
    },
    {
      icon: Smartphone,
      title: "100% Responsivo",
      description: "Acesso de qualquer dispositivo. Interface otimizada para desktop, tablet e smartphone.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <main className="pt-36 pb-20">
        <div className="container mx-auto px-6">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#0a0e3d] mb-4">Recursos Poderosos</h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Tudo que você precisa para gerenciar seu negócio B2B em uma única plataforma
            </p>
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {recursos.map((recurso, index) => {
              const Icon = recurso.icon
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 cursor-pointer hover:scale-105 hover:-translate-y-2"
                >
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] flex items-center justify-center transition-transform duration-300 hover:rotate-6">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#0a0e3d] mb-3">{recurso.title}</h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed">{recurso.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
