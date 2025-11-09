"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Calendar, Youtube } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Live events data from all brands
const liveEvents = [
  {
    brandName: "L'été",
    brandSlug: "lete",
    brandLogo: "/lete-logo.jpg",
    event: {
      name: "Live Meeting",
      location: "Feira Ópera",
      date: "29 Junho 2024",
      time: "18:30hrs",
      platform: "YouTube Live",
      link: "https://youtube.com/live/lete-meeting",
    },
  },
  {
    brandName: "Ópera Kids",
    brandSlug: "opera-kids",
    brandLogo: "/opera-kids-logo.png",
    event: {
      name: "Live Meeting",
      location: "Feira Ópera",
      date: "29 Junho 2024",
      time: "18:30hrs",
      platform: "YouTube Live",
      link: "https://youtube.com/live/opera-kids-meeting",
    },
  },
  {
    brandName: "Tip Toey Joey",
    brandSlug: "tip-toey-joey",
    brandLogo: "/tip-toey-joey-logo.png",
    event: {
      name: "Live Meeting",
      location: "Feira Ópera",
      date: "29 Junho 2024",
      time: "18:30hrs",
      platform: "YouTube Live",
      link: "https://youtube.com/live/tip-toey-joey-meeting",
    },
  },
  {
    brandName: "Doll",
    brandSlug: "doll",
    brandLogo: "/doll-logo.png",
    event: {
      name: "Live Meeting",
      location: "Feira Ópera",
      date: "29 Junho 2024",
      time: "18:30hrs",
      platform: "YouTube Live",
      link: "https://youtube.com/live/doll-meeting",
    },
  },
  {
    brandName: "Pima Baby",
    brandSlug: "pima-baby",
    brandLogo: "/kids-fashion-photo-5.jpg",
    event: {
      name: "Live Meeting",
      location: "Feira Ópera",
      date: "29 Junho 2024",
      time: "18:30hrs",
      platform: "YouTube Live",
      link: "https://youtube.com/live/pima-baby-meeting",
    },
  },
  {
    brandName: "Mac Bebê",
    brandSlug: "mac-bebe",
    brandLogo: "/mac-bebe-logo.png",
    event: {
      name: "Live Meeting",
      location: "Feira Ópera",
      date: "29 Junho 2024",
      time: "18:30hrs",
      platform: "YouTube Live",
      link: "https://youtube.com/live/mac-bebe-meeting",
    },
  },
  {
    brandName: "BADAWII",
    brandSlug: "badawii-beachwear",
    brandLogo: "/badawii-logo.jpg",
    event: {
      name: "Live Meeting",
      location: "Feira Ópera",
      date: "29 Junho 2024",
      time: "18:30hrs",
      platform: "YouTube Live",
      link: "https://youtube.com/live/badawii-meeting",
    },
  },
  {
    brandName: "Noruega Baby",
    brandSlug: "noruega-baby",
    brandLogo: "/noruega-logo.jpg",
    event: {
      name: "Live Meeting",
      location: "Feira Ópera",
      date: "29 Junho 2024",
      time: "18:30hrs",
      platform: "YouTube Live",
      link: "https://youtube.com/live/noruega-baby-meeting",
    },
  },
  {
    brandName: "Analu Tricot Bebê",
    brandSlug: "analu-tricot-bebe",
    brandLogo: "/analu-logo.png",
    event: {
      name: "Live Meeting",
      location: "Feira Ópera",
      date: "29 Junho 2024",
      time: "18:30hrs",
      platform: "YouTube Live",
      link: "https://youtube.com/live/analu-tricot-bebe-meeting",
    },
  },
]

export default function LivePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] via-white to-[#f0fdf4]">
      <Header />

      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] py-16">
          <div className="container mx-auto px-6">
            <div className="text-center">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Lives das Marcas</h1>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Acompanhe os eventos ao vivo das nossas marcas parceiras
              </p>
            </div>
          </div>
        </div>

        {/* Live Events Grid */}
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {liveEvents.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
              >
                {/* Brand Logo Header */}
                <div className="bg-gray-50 p-6 border-b border-gray-200">
                  <Link href={`/catalogo/${item.brandSlug}`} className="block">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 relative bg-white rounded-lg overflow-hidden shadow-sm">
                        <Image
                          src={item.brandLogo || "/placeholder.svg"}
                          alt={`${item.brandName} logo`}
                          fill
                          className="object-contain p-2"
                        />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 hover:text-[#4db8a8] transition-colors">
                        {item.brandName}
                      </h3>
                    </div>
                  </Link>
                </div>

                {/* Event Details */}
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-900">{item.event.name}</h4>
                      <p className="text-gray-600 text-sm">{item.event.location}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-gray-700">
                      <span className="font-semibold text-sm">Data:</span>
                      <span className="text-sm">{item.event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <span className="font-semibold text-sm">Hora:</span>
                      <span className="text-sm">{item.event.time}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-700">Plataforma:</span>
                      <span className="text-sm text-gray-600">{item.event.platform}</span>
                      <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center ml-auto">
                        <Youtube className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <a
                      href={item.event.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center px-4 py-2.5 bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
                    >
                      Assistir Live
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
