import Link from "next/link"
import Image from "next/image"
import { Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="col-span-1">
            <Link href="/" className="inline-block mb-4">
              <Image src="/opera-logo.png" alt="Ópera Logo" width={120} height={40} className="h-10 w-auto" />
            </Link>
            <p className="text-sm text-gray-600 leading-relaxed">
              Conectando marcas e varejistas do universo da moda infantil.
            </p>
          </div>

          {/* Mapa do Site - Navegação */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Navegação</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-gray-600 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#10b981] hover:via-[#06b6d4] hover:to-[#3b82f6] transition-all"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-gray-600 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#10b981] hover:via-[#06b6d4] hover:to-[#3b82f6] transition-all"
                >
                  Nossa História
                </Link>
              </li>
              <li>
                <Link
                  href="/recursos"
                  className="text-sm text-gray-600 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#10b981] hover:via-[#06b6d4] hover:to-[#3b82f6] transition-all"
                >
                  O que oferecemos
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo"
                  className="text-sm text-gray-600 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#10b981] hover:via-[#06b6d4] hover:to-[#3b82f6] transition-all"
                >
                  Catálogo
                </Link>
              </li>
              <li>
                <Link
                  href="/live"
                  className="text-sm text-gray-600 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#10b981] hover:via-[#06b6d4] hover:to-[#3b82f6] transition-all"
                >
                  Live
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-sm text-gray-600 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#10b981] hover:via-[#06b6d4] hover:to-[#3b82f6] transition-all"
                >
                  Preços
                </Link>
              </li>
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Recursos</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/cadastro"
                  className="text-sm text-gray-600 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#10b981] hover:via-[#06b6d4] hover:to-[#3b82f6] transition-all"
                >
                  Para Fornecedores
                </Link>
              </li>
              <li>
                <Link
                  href="/cadastro"
                  className="text-sm text-gray-600 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#10b981] hover:via-[#06b6d4] hover:to-[#3b82f6] transition-all"
                >
                  Para Varejistas
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="text-sm text-gray-600 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#10b981] hover:via-[#06b6d4] hover:to-[#3b82f6] transition-all"
                >
                  Central de Ajuda
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-gray-600 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#10b981] hover:via-[#06b6d4] hover:to-[#3b82f6] transition-all"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Siga-nos</h3>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/feiraopera/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-[#10b981] via-[#06b6d4] to-[#3b82f6] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://br.linkedin.com/company/opera-eventos-corporativos"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-[#10b981] via-[#06b6d4] to-[#3b82f6] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-600 text-center">
            © {new Date().getFullYear()} Ópera. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
