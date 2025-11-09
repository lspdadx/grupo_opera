"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect } from "react"

// Mock data - em produção viria de uma API ou banco de dados
const brandData: Record<string, any> = {
  lete: {
    name: "L'été",
    subtitle: "",
    productType: "MODA",
    category: "Moda Praia",
    ageGroups: [],
    country: "Brasil",
    description:
      "A L'été é uma marca de moda praia infantil que une diversão, estilo e proteção. Com peças exclusivas e criativas, desenvolvidas com tecnologia e design pensados especialmente para as crianças, oferecemos conforto, qualidade e muita autenticidade em cada coleção. Nosso propósito é transformar momentos à beira-mar em lembranças inesquecíveis, sempre com o jeito leve e colorido que só a L'été tem.",
    logo: "/lete-logo.jpg",
    heroImages: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/19%20-%20L_%C3%A9t%C3%A9%20Beach%20Wear-924BzgbQG6ZRJOYrsTg9xM01UXya6b.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/18%20-%20L_%C3%A9t%C3%A9%20Beach%20Wear-TxSMvbKr4QrgmwY9W7pLibsnMxrXE3.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/41%20-%20L_%C3%A9t%C3%A9%20Beach%20Wear-205pZELq4rJLBc9HwKLahqV6XuMlQ3.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20%20-%20L_%C3%A9t%C3%A9%20Beach%20Wear-piHERANoN7Xqn8b9pcTBOQXLInjPHj.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/40%20-%20L_%C3%A9t%C3%A9%20Beach%20Wear-mpwiKUk2ocoRihlYOPsqMPCFiZPEE7.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/39%20-%20L_%C3%A9t%C3%A9%20Beach%20Wear.png-Re4RXqv9mZ8LYGK3m5TKdLns7YDE9l.jpeg",
      "/girls-in-nautical-beachwear-collection.jpg",
      "/children-wearing-summer-beach-outfits.jpg",
    ],
    productImages: [
      "/girls-beachwear-collection-display.jpg",
      "/colorful-kids-swimwear-items.jpg",
      "/beach-accessories-for-girls.jpg",
    ],
  },
  "opera-kids": {
    name: "Ópera Kids",
    subtitle: "",
    productType: "MODA",
    category: "Vestuário",
    ageGroups: ["Baby (0 a 1 anos)", "Infantil (1 a 4 anos)", "Kids (4 a 10 anos)", "Juvenil (12 a 18 anos)"],
    country: "Brasil",
    description:
      "Moda nacional com tecidos de muita qualidade. Modelagens que vão do bebê ao tamanho 20. Coleção nova toda semana, pronta entrega.",
    logo: "/opera-kids-logo.png",
    heroImages: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/_15A0387ago.%2027%202025%20copiar%20-%20%C3%93pera%20Kids-hdd2dtoQv1lXYW8l3QQy6w3NuApa1H.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/_15A0585ago.%2027%202025%20-%20%C3%93pera%20Kids-yEhAxU2i5AHknG2uq80b1thzfpqpUJ.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/_15A1780set.%2023%202025%20-%20%C3%93pera%20Kids-rMYwbiXhwhjvUrw83SATnFsIPCwLCx.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/_15A0163ago.%2013%202025%20copiar%20-%20%C3%93pera%20Kids-rifBEz7WbIgRvX4s6KTg5lMYLhUvN3.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/_15A1497set.%2010%202025%20-%20%C3%93pera%20Kids-1lFbsO0WixnO3HgZe9MfBZX2tCjcu0.jpeg",
      "/girl-in-elegant-contemporary-dress.jpg",
      "/child-in-stylish-casual-outfit.jpg",
      "/kids-wearing-modern-fashion-collection.jpg",
    ],
    productImages: [
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
    ],
  },
  "tip-toey-joey": {
    name: "Tip Toey Joey",
    subtitle: "",
    productType: "CALÇADO",
    category: "",
    ageGroups: ["Baby (0 a 1 anos)", "Infantil (1 a 4 anos)", "Kids (4 a 10 anos)", "Juvenil (12 a 18 anos)"],
    country: "Brasil",
    description:
      "Tip Toey Joey é a 1ª marca brasileira de sapatos barefoot. Macios, flexíveis e muito confortáveis, os Tips conquistaram uma geração inteira de pais e filhos com todas as suas características espertas, que respeitam a forma natural e promovem a saúde do pezinho. Inspirado na filha, o sapatinho original nasceu em 2005 pelas mãos do pai e designer Scott McInerney. Melhor que Tip Toey Joey, só descalço 👣",
    logo: "/tip-toey-joey-logo.png",
    heroImages: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tip%20Toey%20Joey%20AW25%205%20-%20Mariane%20Cristina%20Ferreira-RSuTMMiuB7Ii41bW0cnL4F3Tmnya8S.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tip%20Toey%20Joey%20AW25%203%20-%20Mariane%20Cristina%20Ferreira-KmKvfU5PDHVb8geIvZTyXbhWKvJCgI.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TTJ%20Barefoot%201%20-%20Mariane%20Cristina%20Ferreira-kIarO1mjCW2j2AP5XtdKLCrlYIASA2.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IG%20FEED%202%20D%20-%20Mariane%20Cristina%20Ferreira-NAcYySeqZvOeWwKU5UvNl8IcsNRaeC.png",
      "/colorful-kids-sneakers-collection-display.jpg",
      "/child-wearing-flexible-barefoot-shoes.jpg",
      "/baby-shoes-with-textured-grip-soles.jpg",
      "/toddler-footwear-in-vibrant-colors.jpg",
    ],
    productImages: [
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
    ],
  },
  doll: {
    name: "Doll",
    subtitle: "",
    productType: "ACESSÓRIOS",
    category: "",
    ageGroups: [],
    country: "Brasil",
    description:
      "A Doll é uma marca de moda infantil feminina que traduz a delicadeza e a imaginação das meninas em peças cheias de charme. Suas coleções incluem vestidos, saias, blusas, jardineiras e acessórios, pensadas para acompanhar cada fase da infância com conforto e estilo. Com design autoral e uma paleta de cores suaves, a Doll combina tecidos leves e naturais com acabamentos refinados e detalhes delicados, como rendas, bordados e laços. A marca celebra o lúdico e a individualidade das meninas, oferecendo moda com identidade, personalidade e um toque de poesia.",
    logo: "/doll-logo.png",
    heroImages: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DOLL%20%282%29%20-%20Renata%20Chamon-SeJfuh65Gfjs6q7mTVMf09ZeAypq7P.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_5353%20-%20Renata%20Chamon.JPG-XtSM5ee7Z2LMJda9KG4DRpsZEmJUuO.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DOLL%20%282%29%202%20-%20Renata%20Chamon-imQphFK0S2gc0lfcqpy1YoqDyP2aQI.jpg",
      "/girl-wearing-colorful-fabric-bow-headband.jpg",
      "/girls-hair-accessories-collection-display.jpg",
      "/girl-with-elegant-ribbon-bow-in-hair.jpg",
      "/delicate-fabric-bows-for-girls-various-colors.jpg",
      "/girl-wearing-pastel-bow-hair-accessory.jpg",
    ],
    productImages: [
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
    ],
  },
  "pima-baby": {
    name: "Pima Baby",
    subtitle: "",
    productType: "MODA",
    category: "Vestuário",
    ageGroups: [],
    country: "Brasil",
    description:
      "A Pima Baby é especializada em enxovais e roupas para bebês, confeccionadas exclusivamente em algodão pima peruano, considerado um dos mais puros e macios do mundo. A marca oferece uma linha completa de body, macacões, mantas, culotes, toucas, conjuntos e acessórios, todos pensados para o conforto e a segurança dos recém-nascidos. Cada peça é feita com atenção aos mínimos detalhes, priorizando a durabilidade, a respirabilidade e a suavidade no contato com a pele. A Pima Baby representa o verdadeiro conceito de luxo essencial para os primeiros momentos da vida, unindo qualidade superior e design minimalista.",
    logo: "/kids-fashion-photo-5.jpg",
    heroImages: [
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
    ],
    productImages: [
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
    ],
  },
  "mac-bebe": {
    name: "Mac Bebê",
    subtitle: "",
    productType: "CALÇADO",
    category: "",
    ageGroups: ["Baby (0 a 1 anos)", "Infantil (1 a 4 anos)"],
    country: "Brasil",
    description:
      "A Mac Bebê é uma marca tradicional de moda e acessórios para bebês e crianças pequenas, reconhecida pela combinação entre conforto, praticidade e estilo clássico. Suas coleções incluem macacões, conjuntos, vestidos, bodies, casaquinhos e pijamas, além de itens de enxoval e acessórios. Com uma trajetória sólida no mercado infantil, a Mac Bebê valoriza materiais de alta qualidade, modelagens funcionais e acabamentos delicados, resultando em peças que proporcionam aconchego e liberdade de movimento. A marca reflete o cuidado e o carinho de quem entende as necessidades das famílias nos primeiros anos da infância.",
    logo: "/mac-bebe-logo.png",
    heroImages: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/D569D1EE-733E-406A-A419-1D392A83198D%20-%20Sapatinho%20Mac%20Bebe-Z7Trk5BDpnUBZu912yEckJ5e21NOkC.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_2610%20-%20Sapatinho%20Mac%20Bebe-nhWG32oYUIwUlPzvXgGSuTfGXFoZzi.jpeg",
      "/baby-wearing-soft-leather-shoes.jpg",
      "/toddler-in-comfortable-casual-clothing.jpg",
      "/baby-shoes-and-accessories-collection.jpg",
      "/children-wearing-classic-footwear.jpg",
      "/baby-clothing-and-shoes-display.jpg",
      "/toddler-fashion-and-footwear-showcase.jpg",
    ],
    productImages: [
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
    ],
  },
  "badawii-beachwear": {
    name: "BADAWII",
    subtitle: "BEACHWEAR",
    country: "Espanha",
    category: "Moda & mais",
    description:
      "Badawii é tudo sobre cores frescas, verões quentes e vibrações de praia. Projetamos as roupas de banho UV mais elegantes para os dias mais ensolarados. Fundada pela Dra. Micaela Churruca, uma dermatologista espanhola apaixonada e mãe de três filhos, a missão da Badawii é defender a moda desde tenra idade. Na Badawii, combinamos moda e diversão com materiais ecológicos, abraçando práticas ecológicas para um planeta mais saudável. Cada peça de roupa de banho não apenas fica ótima, mas também oferece o mais alto nível de proteção solar. Nossos produtos são feitos de materiais reciclados, abraçando práticas ecológicas para um planeta mais saudável. Badawii significa 'Beduíno' - o povo do deserto - e presta homenagem à terra onde nossos fundadores sonharam em criar uma marca que celebra a vida ensolarada e o elegante beachwear - a cidade ensolarada de Dubai.",
    logo: "/badawii-logo.jpg",
    heroImages: [
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
      "/placeholder.svg?height=500&width=300",
    ],
    productImages: [
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
    ],
  },
  "noruega-baby": {
    name: "Noruega Baby",
    subtitle: "",
    productType: "MODA",
    category: "Vestuário",
    ageGroups: ["Baby (0 a 1 anos)", "Infantil (1 a 4 anos)", "Kids (4 a 10 anos)", "Juvenil (12 a 18 anos)"],
    country: "Brasil",
    description:
      "Fundada em 1953 por Jakow Zatyrko, imigrante polonês, a Noruega iniciou sua produção com malhas em lã natural, produto bastante demandado na época. Localizada no bairro do Bom Retiro, em São Paulo, a empresa atendia o mercado infanto-juvenil, com tamanhos do 2 ao 16. O nome 'Noruega' é uma combinação de 'tricot' e a inspiração em um país frio. Com mais de 70 anos de história, a Noruega é referência no mercado de moda infantil, sempre acreditando na excelência de seus produtos. Desde os anos 90, estabelecida em Osasco - SP, a empresa mantém uma produção verticalizada, garantindo exclusividade e pontualidade na entrega.",
    logo: "/noruega-logo.jpg",
    heroImages: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2%20-%20Marketing%20Noruega-jiFk93rV8JkzAdHtxTMRlfnjrRc8Bp.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4%20-%20Marketing%20Noruega-QHs7nBFjkmgQQer0rYHdrEW3xq3P3m.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8%20-%20Marketing%20Noruega-hJ74S32LSx3bMnaniJBTx8QWJhOG8W.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3%20-%20Marketing%20Noruega-j23giUH40TQpcOHcE0729lcrYJKgIh.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5%20-%20Marketing%20Noruega-ahlUvn0aOP7cJV17ugw0bVQSkf3noP.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6%20-%20Marketing%20Noruega-bWPSfD0FSpCJZyyQKCOczLKz84GKHv.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20-%20Marketing%20Noruega-otuMVKELGCfFfqntNLjQf7ssdIewXy.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7%20-%20Marketing%20Noruega-DDnfAilyRVGZP92IhbZpg1vLvzJWMH.jpg",
    ],
    productImages: [
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
    ],
  },
  "analu-tricot-bebe": {
    name: "Analu Tricot Bebê",
    subtitle: "",
    productType: "MODA",
    category: "Vestuário",
    ageGroups: ["Baby (0 a 1 anos)"],
    country: "Brasil",
    description:
      "A Analu Tricot Bebê é uma marca que carrega a tradição e o carinho do trabalho artesanal. Especializada em peças de tricô feitas à mão, utiliza fios macios, antialérgicos e cuidadosamente selecionados para envolver o bebê em conforto e proteção. Com um estilo clássico e cheio de ternura, a marca combina técnicas manuais com design moderno, resultando em coleções únicas que celebram a infância com delicadeza e sofisticação. Cada criação da Analu Tricot Bebê é um gesto de amor transformado em roupa — feita para durar, emocionar e criar memórias afetivas.",
    logo: "/analu-logo.png",
    heroImages: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/stories2%20-%20Kel%20Cotta-f59PFQB0Jkp3FKtZ40LxsXFE7Js6uD.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/stories1%20-%20Kel%20Cotta-EacTcNMPRbkYoOEwlkWmQu6fThoMsW.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/feed2%20-%20Kel%20Cotta-w4ziPenQNgSirmfw8lQVfKEZ3rgUy7.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/feed3%20-%20Kel%20Cotta-ickRIraOlKc1v5UeATz7lhPlxbn5hd.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/feed1%20-%20Kel%20Cotta-zvN5DBMgYai2PCdWCyKKVGD5Dx701S.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/stories3%20-%20Kel%20Cotta.png-kacUL1SLltul3Ft19rJGuSnRdSZw7Y.jpeg",
      "/baby-in-handmade-knit-romper-with-embroidery.jpg",
      "/handmade-baby-knitwear-collection-display.jpg",
    ],
    productImages: [
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
    ],
  },
}

export default function BrandDetailPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string
  const brand = brandData[slug] || brandData["badawii-beachwear"]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] via-white to-[#f0fdf4]">
      <Header />

      <main className="pt-24 pb-20">
        {/* Hero Gallery */}
        <div className="relative bg-gray-100 h-[500px]">
          <div className="grid grid-cols-4 md:grid-cols-8 h-full">
            {brand.heroImages.map((image: string, index: number) => (
              <div key={index} className="relative h-full">
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${brand.name} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Brand Name Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className="text-center">
              <h1 className="text-6xl md:text-8xl font-bold text-white drop-shadow-2xl mb-2">{brand.name}</h1>
              {brand.productType && (
                <p className="text-2xl md:text-4xl font-light text-white drop-shadow-2xl tracking-wider mb-2">
                  {brand.productType}
                </p>
              )}
              <p className="text-3xl md:text-5xl font-light text-white drop-shadow-2xl tracking-wider">
                {brand.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="container mx-auto px-6 py-16">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Sobre {brand.name} {brand.subtitle}
            </h2>

            <div className="grid md:grid-cols-[200px_1fr] gap-12">
              {/* Logo */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-40 h-40 relative bg-gray-100 rounded-lg overflow-hidden">
                  <Image
                    src={brand.logo || "/placeholder.svg"}
                    alt={`${brand.name} logo`}
                    fill
                    className="object-contain p-4"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">{brand.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Gallery */}
        <div className="container mx-auto px-6 py-8">
          <div className="grid md:grid-cols-3 gap-6">
            {brand.productImages.map((image: string, index: number) => (
              <div key={index} className="relative h-96 rounded-2xl overflow-hidden shadow-lg group">
                <Image src={image || "/placeholder.svg"} alt={`Produto ${index + 1}`} fill className="object-cover" />
                {index === 1 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <Link href="/login">
                      <button className="group relative flex items-center gap-2 px-6 py-3 rounded-full bg-white border-2 hover:bg-gradient-to-r hover:from-[#7ed957] hover:via-[#4db8a8] hover:to-[#2c3e8f] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 overflow-hidden">
                        <span
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] opacity-100 group-hover:opacity-0 transition-opacity"
                          style={{ padding: "2px" }}
                        >
                          <span className="absolute inset-[2px] bg-white rounded-full" />
                        </span>
                        <span className="relative font-bold bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent group-hover:text-white transition-all">
                          VER TODAS AS LINHAS
                        </span>
                      </button>
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Botão voltar no final da página */}
        <div className="container mx-auto px-6 py-6">
          <button
            onClick={() => router.back()}
            className="group relative flex items-center gap-2 px-6 py-3 rounded-full bg-white border-2 hover:bg-gradient-to-r hover:from-[#7ed957] hover:via-[#4db8a8] hover:to-[#2c3e8f] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 overflow-hidden"
          >
            <span
              className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] opacity-100 group-hover:opacity-0 transition-opacity"
              style={{ padding: "2px" }}
            >
              <span className="absolute inset-[2px] bg-white rounded-full" />
            </span>
            <ArrowLeft className="relative w-5 h-5 text-[#4db8a8] group-hover:text-white transition-colors" />
            <span className="relative font-bold bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] bg-clip-text text-transparent group-hover:text-white transition-all">
              Voltar
            </span>
          </button>
        </div>
      </main>

      <Footer />
    </div>
  )
}
