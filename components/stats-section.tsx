"use client"

import { useEffect, useRef, useState } from "react"

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [counts, setCounts] = useState([0, 0, 0, 0])
  const sectionRef = useRef<HTMLElement>(null)

  const stats = [
    {
      number: "500+",
      targetValue: 500,
      label: "Fornecedores Ativos",
      suffix: "+",
    },
    {
      number: "1.2k+",
      targetValue: 1.2,
      label: "Varejistas Cadastrados",
      suffix: "k+",
    },
    {
      number: "R$ 2M+",
      targetValue: 2,
      label: "Volume Transacionado",
      prefix: "R$ ",
      suffix: "M+",
    },
    {
      number: "99.8%",
      targetValue: 99.8,
      label: "Disponibilidade Garantida",
      suffix: "%",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    const duration = 1500 // 1.5 segundos (mais rápido)
    const steps = 120 // Mais passos para animação mais suave
    const interval = duration / steps

    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setCounts(
        stats.map((stat) => {
          const value = stat.targetValue * progress
          return Math.min(value, stat.targetValue)
        }),
      )

      if (currentStep >= steps) {
        clearInterval(timer)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [isVisible])

  const formatNumber = (value: number, stat: (typeof stats)[0]) => {
    let formattedValue = ""

    if (stat.suffix === "k+") {
      formattedValue = value.toFixed(1)
    } else if (stat.suffix === "M+") {
      if (value >= stat.targetValue) {
        formattedValue = Math.floor(value).toString()
      } else {
        formattedValue = value.toFixed(1)
      }
    } else if (stat.suffix === "%") {
      formattedValue = value.toFixed(1)
    } else {
      formattedValue = Math.floor(value).toString()
    }

    return `${stat.prefix || ""}${formattedValue}${stat.suffix}`
  }

  return (
    <section ref={sectionRef} className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <h3 className="text-5xl md:text-6xl font-bold text-[#0a0e3d] mb-3 whitespace-nowrap">
                {formatNumber(counts[index], stat)}
              </h3>
              <p className="text-xl font-semibold bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
