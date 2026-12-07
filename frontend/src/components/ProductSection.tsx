import { ArrowRight, Star } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'MacBook Pro 14"',
    category: 'Notebooks',
    price: 8999.90,
    oldPrice: 9999.90,
    rating: 4.9,
    reviews: 128,
    badge: 'Mais vendido',
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=85',
  },
  {
    id: 2,
    name: 'iPhone 15 Pro',
    category: 'Smartphones',
    price: 5299.90,
    oldPrice: 5999.90,
    rating: 4.8,
    reviews: 96,
    badge: 'Oferta',
    image:
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&q=85',
  },
  {
    id: 3,
    name: 'Headphone Premium',
    category: 'Acessórios',
    price: 799.90,
    oldPrice: 999.90,
    rating: 4.7,
    reviews: 74,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85',
  },
  {
    id: 4,
    name: 'Monitor UltraWide',
    category: 'Monitores',
    price: 1899.90,
    oldPrice: null,
    rating: 4.9,
    reviews: 52,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=85',
  },
]

function formatPrice(price: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price)
}

export function ProductSection() {
  return (
    <section id="produtos" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Cabeçalho da seção */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Seleção especial
            </span>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Produtos em destaque
            </h2>

            <p className="mt-3 text-slate-500">
              Tecnologia selecionada para elevar sua experiência.
            </p>
          </div>

          <a
            href="#catalogo"
            className="inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-700"
          >
            Ver todos
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Grade de produtos */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Imagem */}
              <div className="relative h-64 overflow-hidden bg-white">
                {product.badge && (
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                    {product.badge}
                  </span>
                )}

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Informações */}
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  {product.category}
                </span>

                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {product.name}
                </h3>

                {/* Avaliação */}
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star size={15} fill="currentColor" />
                    <span className="text-sm font-semibold text-slate-700">
                      {product.rating}
                    </span>
                  </div>

                  <span className="text-xs text-slate-400">
                    ({product.reviews} avaliações)
                  </span>
                </div>

                {/* Preços */}
                <div className="mt-5 min-h-[76px]">
                  {product.oldPrice && (
                    <p className="text-sm text-slate-400 line-through">
                      {formatPrice(product.oldPrice)}
                    </p>
                  )}

                  <p className="text-2xl font-bold text-slate-900">
                    {formatPrice(product.price)}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    ou em até 10x no cartão
                  </p>
                </div>

                <a
                  href="#produto"
                  className="mt-auto flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
                >
                  Ver produto
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
