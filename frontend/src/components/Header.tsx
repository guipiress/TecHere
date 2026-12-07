import { useState } from 'react'
import {
  Menu,
  Search,
  ShoppingCart,
  UserRound,
  X,
} from 'lucide-react'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <a href="/" className="text-2xl font-bold tracking-tight text-slate-900">
          Tec<span className="text-blue-600">Here</span>.
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#" className="hover:text-blue-600">Início</a>
          <a href="#produtos" className="hover:text-blue-600">Produtos</a>
          <a href="#categorias" className="hover:text-blue-600">Categorias</a>
          <a href="#ofertas" className="hover:text-blue-600">Ofertas</a>
        </nav>

        <div className="hidden max-w-sm flex-1 items-center rounded-lg bg-slate-100 px-4 py-2.5 lg:flex">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Buscar produtos..."
            aria-label="Buscar produtos"
            className="ml-3 w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="flex items-center gap-4">
          <a href="#conta" aria-label="Minha conta">
            <UserRound size={21} />
          </a>

          <a href="#carrinho" aria-label="Carrinho" className="relative">
            <ShoppingCart size={21} />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">
              0
            </span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t border-slate-200 px-6 py-5 text-sm md:hidden">
          <a href="#" onClick={() => setMenuOpen(false)}>Início</a>
          <a href="#produtos" onClick={() => setMenuOpen(false)}>Produtos</a>
          <a href="#categorias" onClick={() => setMenuOpen(false)}>Categorias</a>
          <a href="#ofertas" onClick={() => setMenuOpen(false)}>Ofertas</a>
        </nav>
      )}
    </header>
  )
}
