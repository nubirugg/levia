"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { 
  ArrowLeft, Lock, Crown, Sparkles, Star, Gift, Heart, 
  BookOpen, Headphones, Palette, Image as ImageIcon,
  Gem, ShoppingBag, Check, ChevronRight, Zap, X,
  Play, Download, Eye
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useUserStore } from "@/lib/store"

// ============================================
// TIPOS
// ============================================
interface MarketplaceItem {
  id: string
  title: string
  description: string
  price: number
  originalPrice?: number
  category: "ebook" | "frequency" | "wallpaper" | "theme" | "exclusive" | "bundle"
  coverImage: string
  isPurchased?: boolean
  isNew?: boolean
  isFeatured?: boolean
  rating?: number
  reviews?: number
  previewUrl?: string
}

interface MarketplaceStoreProps {
  onBack: () => void
  onShowPaywall: () => void
}

// ============================================
// DADOS DO MARKETPLACE
// ============================================
const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  // E-BOOKS
  {
    id: "ebook-1",
    title: "Manifestação Magnética",
    description: "O guia definitivo para atrair abundância usando a lei da atração e neurociência.",
    price: 47,
    originalPrice: 97,
    category: "ebook",
    coverImage: "/prosperity-abundance-book-cover-green.webp",
    isNew: true,
    isFeatured: true,
    rating: 4.9,
    reviews: 234
  },
  {
    id: "ebook-2",
    title: "Diário de Gratidão: 90 Dias",
    description: "Transforme sua mentalidade em 90 dias com exercícios práticos de gratidão.",
    price: 37,
    originalPrice: 67,
    category: "ebook",
    coverImage: "/morning-goddess-book-cover-gold.webp",
    rating: 4.8,
    reviews: 189
  },
  {
    id: "ebook-3",
    title: "Rituais da Lua",
    description: "Aprenda a usar as fases da lua para manifestar seus desejos.",
    price: 27,
    category: "ebook",
    coverImage: "/detox-mental-book-cover-purple.webp",
    rating: 4.7,
    reviews: 156
  },

  // FREQUÊNCIAS
  {
    id: "freq-1",
    title: "Pack Sono Profundo",
    description: "5 frequências exclusivas para dormir como um bebê. Delta waves + natureza.",
    price: 37,
    originalPrice: 67,
    category: "frequency",
    coverImage: "/stars-constellation-pattern.webp",
    isFeatured: true,
    rating: 4.9,
    reviews: 312
  },
  {
    id: "freq-2",
    title: "Frequências de Abundância",
    description: "528Hz + 888Hz combinados para atrair prosperidade financeira.",
    price: 47,
    category: "frequency",
    coverImage: "/prosperity-abundance-book-cover-green.webp",
    isNew: true,
    rating: 4.8,
    reviews: 178
  },
  {
    id: "freq-3",
    title: "Ansiedade Zero",
    description: "Mix de frequências calmantes para momentos de estresse e ansiedade.",
    price: 27,
    category: "frequency",
    coverImage: "/detox-mental-book-cover-purple.webp",
    rating: 4.9,
    reviews: 267
  },

  // WALLPAPERS
  {
    id: "wall-1",
    title: "Coleção Deusa Interior",
    description: "12 wallpapers exclusivos com afirmações de poder feminino.",
    price: 17,
    originalPrice: 27,
    category: "wallpaper",
    coverImage: "/glow-up-protocol-book-cover-pink.webp",
    isFeatured: true,
    rating: 4.8,
    reviews: 456
  },
  {
    id: "wall-2",
    title: "Minimalista Luxo",
    description: "8 wallpapers clean com toques dourados para mulheres sofisticadas.",
    price: 12,
    category: "wallpaper",
    coverImage: "/morning-goddess-book-cover-gold.webp",
    rating: 4.7,
    reviews: 234
  },

  // TEMAS
  {
    id: "theme-1",
    title: "Tema Rosa Quartzo",
    description: "Transforme seu app com tons de rosa quartzo e energia de amor próprio.",
    price: 9.90,
    category: "theme",
    coverImage: "/glow-up-protocol-book-cover-pink.webp",
    isNew: true,
    rating: 4.9,
    reviews: 567
  },
  {
    id: "theme-2",
    title: "Tema Cosmos Dourado",
    description: "Visual luxuoso com gradientes dourados e elementos celestiais.",
    price: 14.90,
    category: "theme",
    coverImage: "/stars-constellation-pattern.webp",
    rating: 4.8,
    reviews: 345
  },
  {
    id: "theme-3",
    title: "Tema Floresta Encantada",
    description: "Verdes suaves e elementos naturais para uma experiência zen.",
    price: 9.90,
    category: "theme",
    coverImage: "/prosperity-abundance-book-cover-green.webp",
    rating: 4.7,
    reviews: 234
  },

  // EXCLUSIVOS
  {
    id: "excl-1",
    title: "Masterclass: Rotina de Sucesso",
    description: "3 horas de conteúdo em vídeo sobre como criar a rotina perfeita.",
    price: 97,
    originalPrice: 197,
    category: "exclusive",
    coverImage: "/morning-goddess-book-cover-gold.webp",
    isFeatured: true,
    isNew: true,
    rating: 5.0,
    reviews: 89
  },
  {
    id: "excl-2",
    title: "Meditações Guiadas Premium",
    description: "30 meditações exclusivas narradas por especialistas.",
    price: 67,
    category: "exclusive",
    coverImage: "/detox-mental-book-cover-purple.webp",
    rating: 4.9,
    reviews: 234
  },

  // BUNDLES
  {
    id: "bundle-1",
    title: "Bundle Transformação Total",
    description: "Todos os e-books + frequências + wallpapers. Economia de R$200+",
    price: 147,
    originalPrice: 347,
    category: "bundle",
    coverImage: "/glow-up-protocol-book-cover-pink.webp",
    isFeatured: true,
    rating: 5.0,
    reviews: 67
  }
]

const CATEGORIES = [
  { id: "all", label: "Todos", icon: <Sparkles className="w-4 h-4" /> },
  { id: "ebook", label: "E-books", icon: <BookOpen className="w-4 h-4" /> },
  { id: "frequency", label: "Frequências", icon: <Headphones className="w-4 h-4" /> },
  { id: "wallpaper", label: "Wallpapers", icon: <ImageIcon className="w-4 h-4" /> },
  { id: "theme", label: "Temas", icon: <Palette className="w-4 h-4" /> },
  { id: "exclusive", label: "Exclusivos", icon: <Crown className="w-4 h-4" /> },
  { id: "bundle", label: "Bundles", icon: <Gift className="w-4 h-4" /> },
]

// ============================================
// COMPONENTE CADEADO DE CRISTAL
// ============================================
function CrystalLock({ className }: { className?: string }) {
  return (
    <motion.div 
      className={cn(
        "absolute inset-0 flex items-center justify-center z-20",
        className
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Backdrop blur */}
      <div className="absolute inset-0 backdrop-blur-[2px] bg-black/20 rounded-xl" />
      
      {/* Cristal lock */}
      <motion.div
        animate={{ 
          scale: [1, 1.05, 1],
          rotate: [0, 2, -2, 0]
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/50 via-pink-500/50 to-amber-500/50 blur-xl rounded-full scale-150" />
        
        {/* Crystal container */}
        <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-white/30 via-white/10 to-transparent backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl">
          {/* Inner glow */}
          <div className="absolute inset-1 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-xl" />
          
          {/* Lock icon */}
          <Lock className="w-6 h-6 text-white drop-shadow-lg relative z-10" />
          
          {/* Sparkle effects */}
          <motion.div
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0, ease: "easeInOut" }}
            className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full"
          />
          <motion.div
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
            className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-purple-300 rounded-full"
          />
          <motion.div
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1, ease: "easeInOut" }}
            className="absolute top-1/2 -right-2 w-1 h-1 bg-pink-300 rounded-full"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

// ============================================
// COMPONENTE CARD DO PRODUTO
// ============================================
function ProductCard({ 
  item, 
  onPurchase,
  isPurchased = false
}: { 
  item: MarketplaceItem
  onPurchase: (item: MarketplaceItem) => void
  isPurchased?: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)
  
  const getCategoryColor = () => {
    switch (item.category) {
      case "ebook": return "from-amber-500 to-orange-500"
      case "frequency": return "from-purple-500 to-indigo-500"
      case "wallpaper": return "from-pink-500 to-rose-500"
      case "theme": return "from-teal-500 to-emerald-500"
      case "exclusive": return "from-amber-400 to-yellow-500"
      case "bundle": return "from-violet-500 to-purple-600"
      default: return "from-slate-500 to-slate-600"
    }
  }

  const getCategoryLabel = () => {
    switch (item.category) {
      case "ebook": return "E-book"
      case "frequency": return "Frequência"
      case "wallpaper": return "Wallpaper"
      case "theme": return "Tema"
      case "exclusive": return "Exclusivo"
      case "bundle": return "Bundle"
      default: return item.category
    }
  }

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <div className={cn(
        "relative overflow-hidden rounded-2xl bg-slate-900/50 border transition-all duration-300",
        isHovered ? "border-purple-500/50 shadow-lg shadow-purple-500/10" : "border-white/10"
      )}>
        {/* Cover Image with blur effect for locked items */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={item.coverImage}
            alt={item.title}
            fill
            className={cn(
              "object-cover transition-all duration-500",
              !isPurchased && "group-hover:scale-105",
              !isPurchased && "filter" // Aplicar filtro se não comprado
            )}
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
          
          {/* Crystal Lock para itens não comprados */}
          {!isPurchased && <CrystalLock />}
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-30">
            {item.isNew && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="px-2 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold uppercase"
              >
                Novo
              </motion.span>
            )}
            {item.isFeatured && (
              <span className="px-2 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-bold uppercase flex items-center gap-1">
                <Star className="w-3 h-3 fill-white" /> Destaque
              </span>
            )}
          </div>
          
          {/* Category badge */}
          <div className="absolute top-3 right-3 z-30">
            <span className={cn(
              "px-2 py-1 rounded-full text-white text-[10px] font-medium bg-gradient-to-r",
              getCategoryColor()
            )}>
              {getCategoryLabel()}
            </span>
          </div>
          
          {/* Purchased badge */}
          {isPurchased && (
            <div className="absolute inset-0 flex items-center justify-center bg-emerald-500/20 backdrop-blur-sm z-30">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500 text-white font-semibold">
                <Check className="w-5 h-5" />
                Adquirido
              </div>
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="p-4">
          <h3 className="text-white font-semibold mb-1 line-clamp-1">
            {item.title}
          </h3>
          <p className="text-slate-400 text-sm line-clamp-2 mb-3">
            {item.description}
          </p>
          
          {/* Rating */}
          {item.rating && (
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-white text-sm font-medium">{item.rating}</span>
              </div>
              {item.reviews && (
                <span className="text-slate-500 text-xs">({item.reviews} avaliações)</span>
              )}
            </div>
          )}
          
          {/* Price & CTA */}
          <div className="flex items-center justify-between">
            <div>
              {item.originalPrice && (
                <span className="text-slate-500 line-through text-sm mr-2">
                  R${item.originalPrice}
                </span>
              )}
              <span className="text-2xl font-bold text-white">
                R${item.price.toFixed(2).replace('.', ',')}
              </span>
            </div>
            
            {!isPurchased ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onPurchase(item)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold flex items-center gap-1.5 shadow-lg shadow-purple-500/25"
              >
                <ShoppingBag className="w-4 h-4" />
                Comprar
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 text-sm font-semibold flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                Acessar
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ============================================
// COMPONENTE PRINCIPAL
// ============================================
export function MarketplaceStore({ onBack, onShowPaywall }: MarketplaceStoreProps) {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [purchasedItems, setPurchasedItems] = useState<string[]>([])
  const [showPurchaseModal, setShowPurchaseModal] = useState<MarketplaceItem | null>(null)
  const { user } = useUserStore()

  // Carregar itens comprados do localStorage
  useEffect(() => {
    const saved = localStorage.getItem("levia_purchased_items")
    if (saved) {
      setPurchasedItems(JSON.parse(saved))
    }
  }, [])

  const filteredItems = selectedCategory === "all" 
    ? MARKETPLACE_ITEMS 
    : MARKETPLACE_ITEMS.filter(item => item.category === selectedCategory)

  const featuredItems = MARKETPLACE_ITEMS.filter(item => item.isFeatured)

  const handlePurchase = (item: MarketplaceItem) => {
    setShowPurchaseModal(item)
  }

  const confirmPurchase = (item: MarketplaceItem) => {
    // Aqui você integraria com o checkout real
    // Por enquanto simula a compra
    const newPurchased = [...purchasedItems, item.id]
    setPurchasedItems(newPurchased)
    localStorage.setItem("levia_purchased_items", JSON.stringify(newPurchased))
    setShowPurchaseModal(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBack}
              className="p-2 hover:bg-white/5 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </motion.button>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-purple-400" />
                <h1 className="text-xl font-bold text-white">Marketplace</h1>
              </div>
              <p className="text-slate-400 text-xs">
                Conteúdos exclusivos para sua jornada
              </p>
            </div>
            
            {/* Pearls balance */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20">
              <Gem className="w-4 h-4 text-amber-400" />
              <span className="text-amber-400 font-semibold text-sm">
                {user?.pearls || 0}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Featured Section */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            <h2 className="text-white font-bold text-lg">Destaques</h2>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
            {featuredItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-shrink-0 w-72"
              >
                <ProductCard 
                  item={item} 
                  onPurchase={handlePurchase}
                  isPurchased={purchasedItems.includes(item.id)}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all",
                selectedCategory === cat.id
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  : "bg-white/5 text-slate-400 hover:bg-white/10"
              )}
            >
              {cat.icon}
              <span className="text-sm font-medium">{cat.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Products Grid */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold text-lg">
              {selectedCategory === "all" ? "Todos os Produtos" : CATEGORIES.find(c => c.id === selectedCategory)?.label}
            </h2>
            <span className="text-slate-500 text-sm">{filteredItems.length} itens</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard 
                  item={item} 
                  onPurchase={handlePurchase}
                  isPurchased={purchasedItems.includes(item.id)}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">Nenhum produto nesta categoria ainda.</p>
          </div>
        )}

        {/* Bottom spacing for navigation */}
        <div className="h-24" />
      </div>

      {/* Purchase Modal */}
      <AnimatePresence>
        {showPurchaseModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setShowPurchaseModal(null)}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm bg-gradient-to-b from-slate-900 to-slate-950 rounded-3xl p-6 border border-white/10"
            >
              <button
                onClick={() => setShowPurchaseModal(null)}
                aria-label="Fechar" className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>

              {/* Product Preview */}
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
                <Image
                  src={showPurchaseModal.coverImage}
                  alt={showPurchaseModal.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                {showPurchaseModal.title}
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                {showPurchaseModal.description}
              </p>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                {showPurchaseModal.originalPrice && (
                  <span className="text-slate-500 line-through text-lg">
                    R${showPurchaseModal.originalPrice}
                  </span>
                )}
                <span className="text-3xl font-bold text-white">
                  R${showPurchaseModal.price.toFixed(2).replace('.', ',')}
                </span>
                {showPurchaseModal.originalPrice && (
                  <span className="px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium">
                    -{Math.round((1 - showPurchaseModal.price / showPurchaseModal.originalPrice) * 100)}%
                  </span>
                )}
              </div>

              {/* Benefícios */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Acesso vitalício ao conteúdo</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Download para usar offline</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Atualizações gratuitas</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => confirmPurchase(showPurchaseModal)}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25"
                >
                  <Zap className="w-5 h-5" />
                  Comprar Agora
                </motion.button>
                
                <p className="text-center text-slate-500 text-xs">
                  Pagamento 100% seguro via Cakto Pay
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
