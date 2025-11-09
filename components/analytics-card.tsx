export function AnalyticsCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-2xl w-80">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Análises</h3>
      <div className="space-y-4">
        <div>
          <div className="text-xs text-gray-500 mb-1">Vendas Totais</div>
          <div className="text-2xl font-bold text-gray-900">R$ 249.008,00</div>
        </div>
        <div className="relative h-32">
          <svg viewBox="0 0 300 120" className="w-full h-full">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7ed957" />
                <stop offset="100%" stopColor="#2c3e8f" />
              </linearGradient>
            </defs>
            <path
              d="M 0 100 Q 50 80, 100 70 T 200 50 T 300 30"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="240" cy="40" r="6" fill="#4db8a8" />
            <rect x="220" y="20" width="60" height="24" rx="4" fill="#1e293b" />
            <text x="250" y="36" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
              R$ 52.709,46
            </text>
          </svg>
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400">
            <span>Jan</span>
            <span>Fev</span>
            <span>Mar</span>
            <span>Abr</span>
          </div>
        </div>
      </div>
    </div>
  )
}
