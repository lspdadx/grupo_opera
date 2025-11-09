"use client"

import { ArrowRight, Check, FileText, ShoppingCart, MessageSquare, Eye, User } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export function SalesTeamSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const timelineEvents = [
    {
      date: "03/03/2025",
      icon: User,
      title: "Contato adicionado",
      description: "ao catálogo de endereços",
      color: "from-[#2c5aa0] to-[#2c3e8f]",
    },
    {
      date: "06/03/2025",
      icon: Eye,
      title: "Visitou seu showroom",
      description: "Visualizou 22 produtos",
      link: "Ver mais",
      color: "from-[#2c5aa0] to-[#2c3e8f]",
    },
    {
      date: "09/03/2025",
      icon: MessageSquare,
      title: "Mensagem instantânea",
      description: "Olá Kelly,",
      details: ["Adicionei um desconto de 5% para", "seu primeiro pedido"],
      link: "Ver mensagem completa",
      color: "from-[#4db8a8] to-[#2c5aa0]",
    },
    {
      date: "10/03/2025",
      icon: ShoppingCart,
      title: "Status do pedido",
      description: "Pedido confirmado",
      details: ["Pedido-091224-00389", "Total R$ 395,00"],
      link: "Ver detalhes do pedido",
      color: "from-[#4db8a8] to-[#2c5aa0]",
      highlight: true,
    },
    {
      date: "11/03/2025",
      icon: FileText,
      title: "Fatura enviada",
      description: "Fatura-091224-00389",
      details: ["Data: 03/03/2025", "Total R$ 395,00"],
      color: "from-[#7ed957] to-[#4db8a8]",
    },
    {
      date: "11/02/2025",
      icon: Check,
      title: "Pagamento realizado",
      description: "Pagamento Confirmado",
      details: ["Pedido-091224-00389", "Total R$ 395,00"],
      link: "Ver detalhes do pagamento",
      color: "from-[#7ed957] to-[#4db8a8]",
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative py-20 px-4 bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 overflow-hidden"
    >
      {/* Decorative curved line */}
      <div className="absolute top-0 right-0 w-1/3 h-32 opacity-30">
        <svg viewBox="0 0 400 100" className="w-full h-full">
          <path d="M 0,50 Q 100,0 200,50 T 400,50" fill="none" stroke="url(#gradient)" strokeWidth="2" />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7ed957" />
              <stop offset="100%" stopColor="#2c3e8f" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="bg-white rounded-3xl p-12 shadow-lg">
            <h3 className="text-lg font-medium mb-4 bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent">
              Para Marcas, Distribuidores e Representantes
            </h3>
            <h2 className="text-5xl font-bold text-[#0a0e3d] mb-6 leading-tight">
              Leve sua equipe de vendas para o próximo nível
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Uma <span className="font-bold text-[#0a0e3d]">plataforma tudo-em-um</span> para sua equipe de vendas B2B,
              para{" "}
              <span className="font-bold text-[#0a0e3d]">
                otimizar os processos de vendas, aumentar o engajamento do cliente
              </span>
              , e impulsionar o crescimento do negócio com gerenciamento de dados integrado, ferramentas avançadas de
              comunicação e análises poderosas.
            </p>
            <button className="group relative flex items-center gap-2 px-8 py-4 rounded-full bg-white border-2 hover:bg-gradient-to-r hover:from-[#7ed957] hover:via-[#4db8a8] hover:to-[#2c3e8f] transition-all duration-300 shadow-md hover:shadow-lg overflow-hidden">
              {/* Gradient border effect */}
              <span
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] opacity-100 group-hover:opacity-0 transition-opacity"
                style={{ padding: "2px" }}
              >
                <span className="absolute inset-[2px] bg-white rounded-full" />
              </span>

              {/* Button content */}
              <span className="relative flex items-center gap-2 font-medium">
                <a
                  href="/cadastro"
                  className="bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent group-hover:text-[#0a0e3d] transition-all"
                >
                  Cadastre-se
                </a>
                <ArrowRight className="w-5 h-5 text-[#2c3e8f] group-hover:text-[#0a0e3d] group-hover:translate-x-1 transition-all" />
              </span>
            </button>
          </div>

          {/* Right side - Timeline */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-8 shadow-xl relative">
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg z-20">
                <Image
                  src="/images/design-mode/v0_image.jpg"
                  alt="Compradora"
                  width={96}
                  height={96}
                  className="object-cover"
                />
              </div>

              {/* Timeline */}
              <div className="space-y-8 relative">
                <div className="absolute left-[15px] top-8 bottom-8 w-0.5 bg-gray-200">
                  <div
                    className={`absolute inset-0 bg-gradient-to-b from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] origin-top ${
                      isVisible ? "animate-timeline-infinite" : ""
                    }`}
                  />
                </div>

                {timelineEvents.map((event, index) => {
                  const Icon = event.icon
                  return (
                    <div
                      key={index}
                      className="relative flex gap-6"
                      style={{
                        animationDelay: `${index * 600}ms`,
                      }}
                    >
                      <div
                        className={`relative z-10 flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br ${event.color} flex items-center justify-center shadow-md ${
                          isVisible ? "animate-pulse-infinite" : ""
                        }`}
                        style={{
                          animationDelay: `${index * 600}ms`,
                        }}
                      >
                        <Icon className="w-4 h-4 text-white" />

                        {isVisible && (
                          <div
                            className={`absolute inset-0 rounded-full bg-gradient-to-br ${event.color} animate-ping-infinite opacity-75`}
                            style={{
                              animationDelay: `${index * 600}ms`,
                            }}
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 pt-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm text-gray-400">{event.date}</span>
                          <h4 className="font-semibold text-gray-900">{event.title}</h4>
                        </div>
                        <p
                          className={`text-sm mb-1 ${event.highlight ? "text-green-600 font-medium" : "text-gray-600"}`}
                        >
                          {event.description}
                        </p>
                        {event.details && (
                          <div className="text-sm text-gray-500 space-y-0.5">
                            {event.details.map((detail, i) => (
                              <p key={i}>{detail}</p>
                            ))}
                          </div>
                        )}
                        {event.link && (
                          <button className="text-sm text-gray-400 hover:text-gray-600 mt-1 underline">
                            {event.link}
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes timeline-infinite {
          0% {
            transform: scaleY(0);
          }
          70% {
            transform: scaleY(1);
          }
          100% {
            transform: scaleY(1);
          }
        }

        @keyframes pulse-infinite {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        @keyframes ping-infinite {
          0% {
            transform: scale(1);
            opacity: 0.75;
          }
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        .animate-timeline-infinite {
          animation: timeline-infinite 4s ease-in-out infinite;
        }

        .animate-pulse-infinite {
          animation: pulse-infinite 4s ease-in-out infinite;
        }

        .animate-ping-infinite {
          animation: ping-infinite 2s ease-out infinite;
        }
      `}</style>
    </section>
  )
}
