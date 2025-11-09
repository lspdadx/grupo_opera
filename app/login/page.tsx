"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Mail, Lock, EyeOff } from "lucide-react"
import { useEffect } from "react"

export default function LoginPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] via-white to-[#f0f9ff]">
      <Header />

      <main className="pt-36 pb-20 px-4">
        <div className="container mx-auto max-w-md">
          {/* Login Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-[#0a0e3d] mb-2">Bem-vindo</h1>
              <p className="text-gray-600">Entre com suas credenciais para acessar sua conta</p>
            </div>

            {/* Login Form */}
            <form className="space-y-6">
              {/* Email/Username Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email ou Usuário
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    id="email"
                    name="email"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4db8a8] focus:border-transparent transition-all"
                    placeholder="seu@email.com"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4db8a8] focus:border-transparent transition-all"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    aria-label="Toggle password visibility"
                  >
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-[#4db8a8] focus:ring-[#4db8a8] border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Lembrar-me
                  </label>
                </div>

                <Link href="#" className="text-sm font-medium text-[#4db8a8] hover:text-[#2c3e8f] transition-colors">
                  Esqueci minha senha
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-lg font-semibold text-white bg-gradient-to-r from-[#7ed957] via-[#4db8a8] to-[#2c3e8f] hover:shadow-lg transform hover:scale-[1.02] transition-all duration-300"
              >
                Entrar
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">ou</span>
              </div>
            </div>

            {/* Sign Up Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Não tem uma conta?{" "}
                <Link href="/cadastro" className="font-medium text-[#4db8a8] hover:text-[#2c3e8f] transition-colors">
                  Cadastre-se
                </Link>
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 text-center text-sm text-gray-500">
            <p>Ao entrar, você concorda com nossos</p>
            <div className="flex items-center justify-center gap-2 mt-1">
              <Link href="#" className="text-[#4db8a8] hover:text-[#2c3e8f] transition-colors">
                Termos de Serviço
              </Link>
              <span>e</span>
              <Link href="#" className="text-[#4db8a8] hover:text-[#2c3e8f] transition-colors">
                Política de Privacidade
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
