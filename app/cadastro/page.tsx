"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useState, useEffect } from "react"
import { Check, Building2, Store, Info, CheckCircle2 } from "lucide-react"

export default function CadastroPage() {
  const [step, setStep] = useState(1)
  const [userType, setUserType] = useState<"fornecedor" | "varejista" | null>(null)
  const [selectedPlan, setSelectedPlan] = useState<"mensal" | "semestral" | "anual" | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const totalSteps = userType === "fornecedor" ? 4 : 3
  const stepLabels =
    userType === "fornecedor" ? ["Tipo", "Dados", "Plano", "Confirmação"] : ["Tipo", "Dados", "Confirmação"]

  const plans = [
    {
      id: "mensal",
      name: "MENSAL",
      price: "317,60",
      originalPrice: "397,00",
      period: "/ mês",
      promo: true,
      promoText: "Válido até 31/10/2025",
      observation: "Pagamento mensal + 3% sob as vendas",
      features: [
        "1 usuário",
        "Acesso mensal à plataforma on-line B2B Ópera de venda no atacado",
        "Participação da revista mensal enviada a todos os +de 10mil lojistas cadastrados no sistema Ópera",
      ],
    },
    {
      id: "semestral",
      name: "SEMESTRAL",
      price: "297,00",
      period: "/ mês",
      total: "R$ 1.782,00/semestre",
      observation: "25% de desconto no pagamento semestral + 3% sob as vendas",
      features: [
        "1 usuário",
        "Acesso mensal à plataforma on-line B2B Ópera de venda no atacado",
        "Participação da revista mensal enviada a todos os +de 10mil lojistas cadastrados no sistema Ópera",
      ],
    },
    {
      id: "anual",
      name: "ANUAL",
      price: "197,00",
      period: "/ mês",
      total: "R$ 2.364,00/ano",
      popular: true,
      observation: "50% de desconto no pagamento anual + 3% sob as vendas",
      features: [
        "1 usuário",
        "Acesso mensal à plataforma on-line B2B Ópera de venda no atacado",
        "Participação da revista mensal enviada a todos os +de 10mil lojistas cadastrados no sistema Ópera",
      ],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gradient-to-br from-green-50 via-teal-50 to-blue-50 pt-36 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-center gap-2">
              {Array.from({ length: totalSteps }).map((_, index) => {
                const num = index + 1
                return (
                  <div key={num} className="flex items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                        step >= num
                          ? "bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] text-white"
                          : "bg-gray-200 text-gray-400"
                      }`}
                    >
                      {num}
                    </div>
                    {num < totalSteps && (
                      <div
                        className={`w-12 h-1 mx-1 transition-all ${
                          step > num ? "bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f]" : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>
                )
              })}
            </div>
            <div className="flex justify-between mt-4 text-xs text-gray-600 max-w-2xl mx-auto px-2">
              {stepLabels.map((label, index) => (
                <span key={index} className={totalSteps === 3 ? "flex-1 text-center" : ""}>
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Step 1: User Type Selection */}
          {step === 1 && (
            <div className="bg-white rounded-3xl p-12 shadow-xl">
              <h2 className="text-3xl font-bold text-[#0a0e3d] mb-4 text-center">Escolha o tipo de conta</h2>
              <p className="text-gray-600 text-center mb-8">Selecione como você deseja usar a plataforma</p>

              <div className="grid md:grid-cols-2 gap-6">
                <button
                  onClick={() => setUserType("fornecedor")}
                  className={`p-8 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${
                    userType === "fornecedor"
                      ? "border-[#4db8a8] bg-gradient-to-br from-green-50 to-teal-50 shadow-lg"
                      : "border-gray-200 hover:border-[#4db8a8]"
                  }`}
                >
                  <Building2 className="w-12 h-12 mx-auto mb-4 text-[#4db8a8] transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="text-xl font-bold text-[#0a0e3d] mb-2">Fornecedor</h3>
                  <p className="text-gray-600 text-sm">
                    Para marcas, distribuidores e representantes que desejam vender produtos
                  </p>
                </button>

                <button
                  onClick={() => setUserType("varejista")}
                  className={`p-8 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${
                    userType === "varejista"
                      ? "border-[#4db8a8] bg-gradient-to-br from-green-50 to-teal-50 shadow-lg"
                      : "border-gray-200 hover:border-[#4db8a8]"
                  }`}
                >
                  <Store className="w-12 h-12 mx-auto mb-4 text-[#4db8a8] transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="text-xl font-bold text-[#0a0e3d] mb-2">Varejista</h3>
                  <p className="text-gray-600 text-sm">Para compradores profissionais que desejam adquirir produtos</p>
                </button>
              </div>

              <button
                onClick={() => userType && setStep(2)}
                disabled={!userType}
                className="mt-8 w-full py-4 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
              >
                Continuar
              </button>
            </div>
          )}

          {/* Step 2: Personal Data */}
          {step === 2 && (
            <div className="bg-white rounded-3xl p-12 shadow-xl">
              <h2 className="text-3xl font-bold text-[#0a0e3d] mb-4 text-center">Dados pessoais</h2>
              <p className="text-gray-600 text-center mb-8">Preencha suas informações</p>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nome completo</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4db8a8] focus:ring-2 focus:ring-[#4db8a8]/20 outline-none transition-all"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4db8a8] focus:ring-2 focus:ring-[#4db8a8]/20 outline-none transition-all"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4db8a8] focus:ring-2 focus:ring-[#4db8a8]/20 outline-none transition-all"
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CNPJ</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#4db8a8] focus:ring-2 focus:ring-[#4db8a8]/20 outline-none transition-all"
                      placeholder="00.000.000/0000-00"
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 rounded-full border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-all"
                  >
                    Voltar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (userType === "fornecedor") {
                        setStep(3)
                      } else {
                        setStep(3) // Goes to success (step 3 for varejista)
                      }
                    }}
                    className="flex-1 py-4 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] text-white font-semibold hover:shadow-lg transition-all"
                  >
                    Continuar
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 3: Plan Selection (Only for Fornecedor) */}
          {step === 3 && userType === "fornecedor" && (
            <div className="bg-white rounded-3xl p-12 shadow-xl">
              <h2 className="text-3xl font-bold text-[#0a0e3d] mb-4 text-center">Escolha seu plano</h2>
              <p className="text-gray-600 text-center mb-12">Selecione o plano ideal para seu negócio</p>

              <div className="grid md:grid-cols-3 gap-8 mb-8">
                {/* Mensal Plan */}
                <div
                  onClick={() => setSelectedPlan("mensal")}
                  className={`bg-white rounded-3xl overflow-hidden shadow-lg border-2 hover:shadow-xl transition-all relative cursor-pointer ${
                    selectedPlan === "mensal" ? "border-[#4db8a8] ring-2 ring-[#4db8a8]" : "border-gray-200"
                  }`}
                >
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
                        <span className="font-bold text-[#0a0e3d] text-3xl">R$</span>
                        <span className="font-bold text-[#0a0e3d] text-3xl">317,60</span>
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
                          Participação da revista mensal enviada a todos os +de 10mil lojistas cadastrados no sistema
                          Ópera
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Semestral Plan */}
                <div
                  onClick={() => setSelectedPlan("semestral")}
                  className={`bg-white rounded-3xl overflow-hidden shadow-lg border-2 hover:shadow-xl transition-all cursor-pointer ${
                    selectedPlan === "semestral" ? "border-[#4db8a8] ring-2 ring-[#4db8a8]" : "border-gray-200"
                  }`}
                >
                  <div className="p-8">
                    <h3 className="text-3xl font-bold text-[#0a0e3d] mb-8 text-left">SEMESTRAL</h3>

                    <div className="mb-8">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="font-bold text-[#0a0e3d] text-3xl">R$</span>
                        <span className="font-bold text-[#0a0e3d] text-3xl">297,00</span>
                        <span className="text-gray-600 text-lg">/mês</span>
                      </div>
                      <p className="text-gray-500 text-sm">Total: R$ 1.782,00/sem</p>
                    </div>

                    <hr className="border-gray-200 mb-6" />

                    <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-start gap-3">
                        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-700">
                          25% de desconto no pagamento semestral + 3% sob as vendas
                        </p>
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
                          Participação da revista mensal enviada a todos os +de 10mil lojistas cadastrados no sistema
                          Ópera
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Anual Plan */}
                <div
                  onClick={() => setSelectedPlan("anual")}
                  className={`bg-gradient-to-br from-[#d4f4dd] to-[#b8f4d4] rounded-3xl overflow-hidden shadow-lg border-2 hover:shadow-xl transition-all relative cursor-pointer ${
                    selectedPlan === "anual" ? "border-[#4db8a8] ring-2 ring-[#4db8a8]" : "border-gray-200"
                  }`}
                >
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
                        <span className="font-bold text-[#0a0e3d] text-3xl">R$</span>
                        <span className="font-bold text-[#0a0e3d] text-3xl">197,00</span>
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
                          Participação da revista mensal enviada a todos os +de 10mil lojistas cadastrados no sistema
                          Ópera
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="flex-1 py-4 rounded-full border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-all"
                >
                  Voltar
                </button>
                <button
                  type="button"
                  onClick={() => selectedPlan && setStep(4)}
                  disabled={!selectedPlan}
                  className="flex-1 py-4 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                >
                  Continuar
                </button>
              </div>
            </div>
          )}

          {/* Step 3/4: Success Message (Step 3 for Varejista, Step 4 for Fornecedor) */}
          {((step === 3 && userType === "varejista") || (step === 4 && userType === "fornecedor")) && (
            <div className="bg-white rounded-3xl p-12 shadow-xl text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12 text-white" />
              </div>

              <h2 className="text-3xl font-bold text-[#0a0e3d] mb-4">Pré-cadastro realizado com sucesso!</h2>

              <div className="max-w-2xl mx-auto space-y-4 text-gray-600 mb-8">
                <p className="text-lg">Obrigado por se cadastrar na plataforma Ópera!</p>
                <p>Em breve você receberá um email com:</p>
                <ul className="text-left space-y-3 bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-xl">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#4db8a8] flex-shrink-0 mt-0.5" />
                    <span>A aprovação do seu registro</span>
                  </li>
                  {userType === "fornecedor" && (
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#4db8a8] flex-shrink-0 mt-0.5" />
                      <span>O link para realizar o pagamento</span>
                    </li>
                  )}
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#4db8a8] flex-shrink-0 mt-0.5" />
                    <span>As instruções para liberação do acesso à plataforma</span>
                  </li>
                </ul>
                <p className="text-sm text-gray-500 mt-6">
                  Fique atento à sua caixa de entrada e também à pasta de spam.
                </p>
              </div>

              <button
                onClick={() => (window.location.href = "/")}
                className="py-4 px-8 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] text-white font-semibold hover:shadow-lg transition-all"
              >
                Voltar para a página inicial
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
