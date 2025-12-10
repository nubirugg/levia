// Loading shell que aparece INSTANTANEAMENTE antes do JavaScript carregar
// Este é o segredo para LCP rápido - o texto já está no HTML

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#0f0a1f] text-white">
      {/* Header com logo e texto - CRÍTICO PARA LCP */}
      <header className="sticky top-0 z-30 px-4 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo placeholder que carrega rápido */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center">
              <span className="text-2xl">✨</span>
            </div>
            <div>
              {/* ESTE É O TEXTO LCP - Deve estar no HTML inicial */}
              <h2 className="text-2xl font-semibold text-white mb-1">
                Bem-vinda à Lévia
              </h2>
              <p className="text-sm text-purple-300/80">
                Seu espaço de autocuidado
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Content skeleton */}
      <main className="px-4 pb-24 space-y-6">
        {/* Quick actions skeleton */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {[1, 2, 3, 4].map((i) => (
            <div 
              key={i}
              className="flex-shrink-0 w-28 h-14 rounded-2xl bg-white/5 animate-pulse"
            />
          ))}
        </div>

        {/* Card skeleton */}
        <div className="rounded-3xl bg-white/5 p-6 space-y-4">
          <div className="h-6 w-48 bg-white/10 rounded-lg animate-pulse" />
          <div className="h-4 w-full bg-white/5 rounded animate-pulse" />
          <div className="h-4 w-3/4 bg-white/5 rounded animate-pulse" />
        </div>

        {/* Habits skeleton */}
        <div className="space-y-3">
          <div className="h-5 w-32 bg-white/10 rounded animate-pulse" />
          {[1, 2, 3].map((i) => (
            <div 
              key={i}
              className="h-20 rounded-2xl bg-white/5 animate-pulse"
            />
          ))}
        </div>
      </main>

      {/* Bottom nav skeleton */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4">
        <div className="bg-slate-900/90 backdrop-blur-xl rounded-2xl border border-white/10 py-3">
          <div className="flex items-center justify-around">
            {[1, 2, 3, 4, 5].map((i) => (
              <div 
                key={i}
                className={`w-10 h-10 rounded-xl ${i === 3 ? 'bg-purple-500/30 -mt-6 w-14 h-14 rounded-full' : 'bg-white/5'}`}
              />
            ))}
          </div>
        </div>
      </nav>
    </div>
  )
}
