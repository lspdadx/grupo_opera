"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useState, useEffect } from "react"
import { Search, Heart, ChevronDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const productTypes = [
  "ACESSÓRIOS",
  "BRINQUEDO",
  "DECORAÇÃO",
  "ENXOVAL",
  "MÓVEIS",
  "PERFUME E ESSÊNCIA",
  "PUERICULTURA",
  "MODA",
  "BOLSAS E MALAS",
  "CALÇADO",
]

const categories = [
  "ACESSÓRIOS",
  "BATIZADO",
  "BRINQUEDO",
  "CALÇADO",
  "DECORAÇÃO",
  "EMBALAGEM",
  "ENXOVAL",
  "FANTASIA",
  "KITS PRESENTE",
  "MÃE E FILHO(A) PAI E FILHO(A)",
  "MÓVEIS",
  "PERFUME E ESSÊNCIA",
  "PUERICULTURA LEVE",
  "PUERICULTURA PESADA",
  "SAÍDA DE MATERNIDADE",
  "VESTUÁRIO",
  "ESPORTE",
  "BOLSAS E MALAS",
  "ESTAMPARIA",
]

const products = [
  {
    id: 1,
    brand: "Aaran Baby",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "aaran-baby",
    image: "/newborn-baby-in-classic-comfortable-clothing.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 2,
    brand: "Aline Almeida Prado",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "aline-almeida-prado",
    image: "/girl-in-premium-custom-made-dress.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 3,
    brand: "Amici Bebê",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "amici-bebe",
    image: "/newborn-baby-in-soft-layette-outfit.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 4,
    brand: "Analu Tricot Bebê",
    productType: "MODA",
    category: "Vestuário",
    ageGroups: ["Baby (0 a 1 anos)"],
    slug: "analu-tricot-bebe",
    image: "/baby-wearing-handmade-knit-sweater.jpg",
    badges: [],
    inStock: true,
    available: true,
  },
  {
    id: 43,
    brand: "Aramis Next",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "aramis-next",
    image: "/teenage-boy-in-casual-and-formal-wear.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 5,
    brand: "Banho Maria",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "banho-maria",
    image: "/kids-in-colorful-swimwear-and-beach-accessories.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 6,
    brand: "Bembê Atelier",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "bembe-atelier",
    image: "/child-in-handmade-artisan-clothing.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 44,
    brand: "Bicho Brasil",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "bicho-brasil",
    image: "/kids-wearing-colorful-tropical-print-clothes.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 7,
    brand: "Bioland",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "bioland",
    image: "/natural-baby-care-and-hygiene-products.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 8,
    brand: "BSD Brinquedos",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "bsd-brinquedos",
    image: "/educational-sustainable-wooden-toys.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 9,
    brand: "Camu Camu",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "camu-camu",
    image: "/children-in-natural-playful-clothing.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 10,
    brand: "Casulo de Anjo",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "casulo-de-anjo",
    image: "/luxury-baby-layette-and-nursery-items.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 11,
    brand: "Children Fantasias",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "children-fantasias",
    image: "/children-in-creative-costume-outfits.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 12,
    brand: "Coquelicot Confecções",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "coquelicot-confeccoes",
    image: "/girl-in-classic-romantic-dress.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 40,
    brand: "Doll",
    productType: "ACESSÓRIOS",
    category: "",
    ageGroups: [],
    slug: "doll",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DOLL%20%282%29%20-%20Renata%20Chamon-SeJfuh65Gfjs6q7mTVMf09ZeAypq7P.jpg",
    badges: [],
    inStock: true,
    available: true,
  },
  {
    id: 45,
    brand: "Donavana",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "donavana",
    image: "/teenage-girl-in-contemporary-trendy-outfit.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 13,
    brand: "Empapelados",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "empapelados",
    image: "/colorful-children-s-room-wallpaper-patterns.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 14,
    brand: "Estella & co",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "estella-co",
    image: "/baby-in-refined-modern-designer-outfit.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 15,
    brand: "Estúdio Casa Mila",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "estudio-casa-mila",
    image: "/modern-kids-room-furniture-and-decor.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 16,
    brand: "Felize",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "felize",
    image: "/kids-in-casual-comfortable-everyday-wear.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 17,
    brand: "Happy Hug",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "happy-hug",
    image: "/baby-in-soft-comfortable-onesie.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 18,
    brand: "Keko",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "keko",
    image: "/child-car-seat-and-safety-accessories.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 19,
    brand: "Kiddo",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "kiddo",
    image: "/baby-stroller-and-pram-display.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 46,
    brand: "Kidstar",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "kidstar",
    image: "/children-in-colorful-affordable-fashion.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 20,
    brand: "L'été",
    productType: "MODA",
    category: "Moda Praia",
    ageGroups: [],
    slug: "lete",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/19%20-%20L_%C3%A9t%C3%A9%20Beach%20Wear-924BzgbQG6ZRJOYrsTg9xM01UXya6b.png",
    badges: [],
    inStock: true,
    available: true,
  },
  {
    id: 47,
    brand: "La Magie Kids",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "la-magie-kids",
    image: "/girl-in-festive-party-dress.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 21,
    brand: "Laços Blush",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "lacos-blush",
    image: "/colorful-hair-bows-and-accessories-for-girls.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 22,
    brand: "Lolly Brasil",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "lolly-brasil",
    image: "/baby-feeding-and-care-items.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 23,
    brand: "Luft Shoes",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "luft-shoes",
    image: "/high-quality-children-s-shoes-display.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 24,
    brand: "Lumilu",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "lumilu",
    image: "/decorative-children-s-room-lighting.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 25,
    brand: "Luna Kids Underwear",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "luna-kids-underwear",
    image: "/kids-underwear-and-pajamas-display.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 41,
    brand: "Mac bebê",
    productType: "CALÇADO",
    category: "",
    ageGroups: ["Baby (0 a 1 anos)", "Infantil (1 a 4 anos)"],
    slug: "mac-bebe",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_2610%20-%20Sapatinho%20Mac%20Bebe-nhWG32oYUIwUlPzvXgGSuTfGXFoZzi.jpeg",
    badges: [],
    inStock: true,
    available: true,
  },
  {
    id: 26,
    brand: "MAM Baby",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "mam-baby",
    image: "/baby-pacifiers-and-bottles-display.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 27,
    brand: "Minusca",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "minusca",
    image: "/kids-in-creative-casual-outfits.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 28,
    brand: "Modernice Kids",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "modernice-kids",
    image: "/children-in-modern-urban-streetwear.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 29,
    brand: "Noruega Baby",
    productType: "MODA",
    category: "Vestuário",
    ageGroups: ["Baby (0 a 1 anos)", "Infantil (1 a 4 anos)", "Kids (4 a 10 anos)", "Juvenil (12 a 18 anos)"],
    slug: "noruega-baby",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4%20-%20Marketing%20Noruega-QHs7nBFjkmgQQer0rYHdrEW3xq3P3m.jpg",
    badges: [],
    inStock: true,
    available: true,
  },
  {
    id: 30,
    brand: "Ópera Kids",
    productType: "MODA",
    category: "Vestuário",
    ageGroups: ["Baby (0 a 1 anos)", "Infantil (1 a 4 anos)", "Kids (4 a 10 anos)", "Juvenil (12 a 18 anos)"],
    slug: "opera-kids",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/_15A0387ago.%2027%202025%20copiar%20-%20%C3%93pera%20Kids-hdd2dtoQv1lXYW8l3QQy6w3NuApa1H.jpeg",
    badges: [],
    inStock: true,
    available: true,
  },
  {
    id: 48,
    brand: "Petit Môme",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "petit-mome",
    image: "/baby-in-elegant-classic-outfit.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 31,
    brand: "Petit Mouton",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "petit-mouton",
    image: "/refined-children-knitwear-and-accessories.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 42,
    brand: "Pima Baby",
    productType: "MODA",
    category: "Vestuário",
    ageGroups: [],
    slug: "pima-baby",
    image: "/baby-in-premium-cotton-clothing.jpg",
    badges: [],
    inStock: true,
    available: true,
  },
  {
    id: 32,
    brand: "Pimpolho",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "pimpolho",
    image: "/colorful-kids-shoes-and-accessories.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 49,
    brand: "Poupon",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "poupon",
    image: "/baby-in-premium-layette-ensemble.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 33,
    brand: "Roupa para Brincar",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "roupa-para-brincar",
    image: "/children-in-playful-functional-clothing.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 34,
    brand: "Shein Marketplace",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "shein-marketplace",
    image: "/diverse-kids-fashion-marketplace-display.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 35,
    brand: "Tati Delphino",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "tati-delphino",
    image: "/kids-wearing-clothes-with-unique-prints.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 36,
    brand: "Tip Toey Joey",
    productType: "CALÇADO",
    category: "",
    ageGroups: ["Baby (0 a 1 anos)", "Infantil (1 a 4 anos)", "Kids (4 a 10 anos)", "Juvenil (12 a 18 anos)"],
    slug: "tip-toey-joey",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IG%20FEED%202%20D%20-%20Mariane%20Cristina%20Ferreira-NAcYySeqZvOeWwKU5UvNl8IcsNRaeC.png",
    badges: [],
    inStock: true,
    available: true,
  },
  {
    id: 37,
    brand: "Tomorrow People",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "tomorrow-people",
    image: "/teen-boy-in-modern-sustainable-fashion.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 38,
    brand: "VIK Viola",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "vik-viola",
    image: "/teen-girl-in-modern-stylish-clothing.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 39,
    brand: "Vira & Mexe",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "vira-mexe",
    image: "/children-in-colorful-comfortable-outfits.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
  {
    id: 50,
    brand: "Xodó Acessórios",
    productType: "",
    category: "",
    ageGroups: [],
    slug: "xodo-acessorios",
    image: "/handmade-children-jewelry-and-accessories.jpg",
    badges: [],
    inStock: false,
    available: true,
  },
]

export default function CatalogoPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showInStockOnly, setShowInStockOnly] = useState(false)
  const [selectedProductType, setSelectedProductType] = useState("TIPO DE PRODUTO")
  const [selectedCategory, setSelectedCategory] = useState("CATEGORIA")
  const [showProductTypeDropdown, setShowProductTypeDropdown] = useState(false)
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  const filteredProducts = products.filter((product) => {
    if (showInStockOnly && !product.inStock) return false
    if (showFavoritesOnly && !favorites.includes(product.id)) return false
    if (searchQuery && !product.brand.toLowerCase().includes(searchQuery.toLowerCase())) return false
    if (selectedProductType !== "TIPO DE PRODUTO" && product.productType !== selectedProductType) return false
    if (selectedCategory !== "CATEGORIA" && product.category !== selectedCategory) return false
    return true
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] via-white to-[#f0fdf4]">
      <Header />

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 flex flex-wrap items-center gap-4">
            <div className="relative">
              <button
                onClick={() => {
                  setShowProductTypeDropdown(!showProductTypeDropdown)
                  setShowCategoryDropdown(false)
                }}
                className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-lg hover:border-[#4db8a8] transition-colors min-w-[200px]"
              >
                <span className="font-semibold text-gray-700">{selectedProductType}</span>
                <ChevronDown className="w-5 h-5 text-gray-600" />
              </button>

              {showProductTypeDropdown && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 max-h-96 overflow-y-auto z-50">
                  <button
                    onClick={() => {
                      setSelectedProductType("TIPO DE PRODUTO")
                      setShowProductTypeDropdown(false)
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors font-medium"
                  >
                    Todos os Tipos
                  </button>
                  {productTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        setSelectedProductType(type)
                        setShowProductTypeDropdown(false)
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setShowCategoryDropdown(!showCategoryDropdown)
                  setShowProductTypeDropdown(false)
                }}
                className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-lg hover:border-[#4db8a8] transition-colors min-w-[200px]"
              >
                <span className="font-semibold text-gray-700">{selectedCategory}</span>
                <ChevronDown className="w-5 h-5 text-gray-600" />
              </button>

              {showCategoryDropdown && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 max-h-96 overflow-y-auto z-50">
                  <button
                    onClick={() => {
                      setSelectedCategory("CATEGORIA")
                      setShowCategoryDropdown(false)
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors font-medium"
                  >
                    Todas as Categorias
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category)
                        setShowCategoryDropdown(false)
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-gray-100 transition-colors"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1" />

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showInStockOnly}
                onChange={(e) => setShowInStockOnly(e.target.checked)}
                className="w-5 h-5 rounded border-gray-300 text-[#4db8a8] focus:ring-[#4db8a8]"
              />
              <span className="font-medium text-gray-700">Disponível em estoque</span>
            </label>

            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`p-2 rounded-lg transition-all ${
                showFavoritesOnly ? "bg-pink-100 hover:bg-pink-200" : "hover:bg-gray-100"
              }`}
            >
              <Heart
                className={`w-6 h-6 transition-colors ${
                  showFavoritesOnly ? "text-pink-500 fill-pink-500" : "text-pink-500"
                }`}
              />
            </button>

            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-6 py-3 border-2 border-gray-300 rounded-lg focus:border-[#4db8a8] focus:outline-none transition-colors w-64"
              />
            </div>
          </div>

          {showFavoritesOnly && filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Heart className="w-20 h-20 text-gray-300 mb-4" />
              <h3 className="text-2xl font-bold text-gray-700 mb-2">Nenhum favorito encontrado</h3>
              <p className="text-gray-500 text-center max-w-md">
                Você ainda não adicionou nenhum produto aos favoritos. Clique no ícone de coração nos produtos para
                salvá-los aqui.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const CardWrapper = product.inStock ? Link : "div"
                const cardProps = product.inStock ? { href: `/catalogo/${product.slug}` } : {}

                return (
                  <CardWrapper
                    key={product.id}
                    {...cardProps}
                    className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 ${
                      product.inStock
                        ? "hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
                        : "cursor-default opacity-90"
                    }`}
                  >
                    <div className="relative h-96 overflow-hidden">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.brand}
                        fill
                        className={`object-cover transition-transform duration-500 ${
                          product.inStock ? "group-hover:scale-110" : ""
                        }`}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          toggleFavorite(product.id)
                        }}
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-white transition-colors z-10"
                      >
                        <Heart
                          className={`w-5 h-5 transition-colors ${
                            favorites.includes(product.id) ? "text-pink-500 fill-pink-500" : "text-gray-700"
                          }`}
                        />
                      </button>

                      <div className="absolute bottom-16 left-6 right-6">
                        <h3 className="text-3xl font-bold text-white mb-1 drop-shadow-lg">{product.brand}</h3>
                        {product.productType && (
                          <p className="text-lg text-white/90 drop-shadow-lg">{product.productType}</p>
                        )}
                      </div>
                    </div>

                    <div className={`py-4 px-6 ${product.inStock ? "bg-[#0a0e3d]" : "bg-[#FF5757]"}`}>
                      <p className="text-white text-center font-semibold text-sm tracking-wide">
                        {product.inStock ? "PRODUTOS DISPONÍVEIS EM ESTOQUE" : "PRODUTOS INDISPONÍVEIS"}
                      </p>
                    </div>
                  </CardWrapper>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
