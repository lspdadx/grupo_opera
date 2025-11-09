"use client"

import { useEffect, useRef, useState } from "react"

export function HowItWorksSection() {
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

  const steps = [
    {
      number: 1,
      title: "Cadastro Gratuito",
      description:
        "Crie sua conta como fornecedor ou varejista em menos de 5 minutos. Processo simples sem burocracia.",
    },
    {
      number: 2,
      title: "Configure o Perfil",
      description: "Adicione seus produtos (fornecedores) ou configure suas preferências de compra (varejistas).",
    },
    {
      number: 3,
      title: "Comece a Vender/Comprar",
      description: "Conecte-se com outras empresas, faça pedidos ou receba pedidos. Tudo de forma segura e automática.",
    },
  ]

  return (
    <section ref={sectionRef} className="py-20 px-6 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 400C240 300 480 500 720 400C960 300 1200 500 1440 400V800H0V400Z" fill="url(#wave-gradient-1)" />
          <path d="M0 500C240 400 480 600 720 500C960 400 1200 600 1440 500V800H0V500Z" fill="url(#wave-gradient-2)" />
          <path d="M0 300C240 200 480 400 720 300C960 200 1200 400 1440 300V800H0V300Z" fill="url(#wave-gradient-3)" />
          <defs>
            <linearGradient id="wave-gradient-1" x1="0" y1="0" x2="1440" y2="0">
              <stop offset="0%" stopColor="#7ed957" />
              <stop offset="50%" stopColor="#4db8a8" />
              <stop offset="100%" stopColor="#2c5aa0" />
            </linearGradient>
            <linearGradient id="wave-gradient-2" x1="0" y1="0" x2="1440" y2="0">
              <stop offset="0%" stopColor="#2c5aa0" />
              <stop offset="50%" stopColor="#4db8a8" />
              <stop offset="100%" stopColor="#7ed957" />
            </linearGradient>
            <linearGradient id="wave-gradient-3" x1="0" y1="0" x2="1440" y2="0">
              <stop offset="0%" stopColor="#4db8a8" />
              <stop offset="50%" stopColor="#7ed957" />
              <stop offset="100%" stopColor="#2c5aa0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0a0e3d] mb-6">Como Funciona</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Em apenas 3 passos simples você estará vendendo ou comprando em nossa plataforma
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-12 left-0 right-0 h-1 px-[15%]">
            <div className="absolute inset-0 bg-gray-200 rounded-full" />
            <div
              className={`absolute inset-0 bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c5aa0] rounded-full origin-left ${
                isVisible ? "animate-progress-infinite" : ""
              }`}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="flex flex-col items-center text-center relative">
                <div
                  className={`w-24 h-24 rounded-full bg-gradient-to-br from-[#7ed957] via-[#4db8a8] to-[#2c5aa0] flex items-center justify-center mb-6 shadow-lg relative ${
                    isVisible ? "animate-pulse-infinite" : ""
                  }`}
                  style={{
                    animationDelay: `${index * 1000}ms`,
                  }}
                >
                  <span className="text-4xl font-bold text-white">{step.number}</span>

                  {isVisible && (
                    <div
                      className="absolute inset-0 rounded-full border-4 border-[#7ed957] animate-ping-infinite"
                      style={{
                        animationDelay: `${index * 1000}ms`,
                      }}
                    />
                  )}
                </div>

                <h3 className="text-2xl font-bold text-[#0a0e3d] mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed max-w-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progress-infinite {
          0% {
            transform: scaleX(0);
          }
          70% {
            transform: scaleX(1);
          }
          100% {
            transform: scaleX(1);
          }
        }

        @keyframes pulse-infinite {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes ping-infinite {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        .animate-progress-infinite {
          animation: progress-infinite 4s ease-in-out infinite;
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
