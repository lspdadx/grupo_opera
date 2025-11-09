export function ProductCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-2xl w-64">
      <div className="bg-gray-100 rounded-xl p-4 mb-4">
        <img
          src="/brown-varsity-knit-cardigan-jacket.jpg"
          alt="Cardigan de tricô varsity"
          className="w-full h-40 object-contain"
        />
      </div>
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-900">Cardigan de tricô varsity</h3>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">35.60</span>
          <button className="bg-[#0a0e3d] text-white text-xs px-4 py-1.5 rounded-full hover:bg-[#0a0e3d]/90 transition-colors">
            Adicionar ao pedido
          </button>
        </div>
      </div>
    </div>
  )
}
