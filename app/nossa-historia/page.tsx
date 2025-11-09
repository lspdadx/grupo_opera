"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useEffect } from "react"

export default function NossaHistoriaPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] via-white to-[#f0fdf4]">
      <Header />

      <main className="pt-36 pb-20">
        {/* Hero Section */}
        <div className="container mx-auto px-6 mb-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent">
              Nossa História
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Conheça a trajetória do Grupo Ópera e nossa missão de conectar marcas e lojistas no mercado infantil
              brasileiro
            </p>
          </div>
        </div>

        {/* Sobre o Grupo Ópera Section */}
        <div className="container mx-auto px-6 mb-20">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Sobre o Grupo Ópera</h2>

              <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                <p>
                  Formado pelos empresários <strong>Fernanda Menezes</strong> e <strong>Frederico De Cunto</strong>,
                  desde 2004, o Grupo Ópera se estabeleceu como uma das maiores plataformas de lançamentos de tendências
                  para o mercado infantil brasileiro. Com dois eventos presenciais por ano, a Feira Ópera projeta marcas
                  e conecta fabricantes e lojistas em busca de produtos selecionados.
                </p>

                <p>
                  A inovação não para, agora o Ópera tem sua própria plataforma on-line B2B, onde os lojistas terão
                  acesso aos melhores produtos e poderão fazer seus pedidos a qualquer hora durante os 12 meses do ano.
                </p>

                <p>
                  Com mais de <strong>150 marcas nacionais e internacionais</strong>, a feira se consolida como um dos
                  maiores eventos do setor, reunindo expositores e lojistas de todo país, com foco no público A e B.
                </p>

                <p>
                  O Grupo Ópera permite aos visitantes conhecerem marcas de grande representatividade dos segmentos de{" "}
                  <strong>
                    decoração, enxoval, moda materna, baby, kids e teen, calçados, acessórios, puericultura leve e
                    pesada, beachwear e underwear
                  </strong>
                  .
                </p>

                <div className="bg-gradient-to-r from-[#7ed957]/10 via-[#4db8a8]/10 to-[#2c3e8f]/10 border-l-4 border-[#4db8a8] p-6 rounded-r-lg italic">
                  <p className="text-gray-800">
                    "O mix de produtos é pensado de forma que o lojista encontre tudo o que precisa desde o nascimento
                    do bebê; e a missão da Feira Ópera é trazer sempre novas marcas e inovações do setor"
                  </p>
                  <p className="text-right mt-4 font-semibold text-[#2c3e8f]">— Fernanda Menezes, Diretora Comercial</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Section */}
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">Conheça a Feira Ópera</h2>

              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-xl"
                  src="https://www.youtube.com/embed/Ni7fvPbCPNA"
                  title="Feira Ópera"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
