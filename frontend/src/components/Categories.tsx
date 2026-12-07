import {
  Laptop,
  Smartphone,
  Headphones,
  Gamepad2,
  Monitor,
} from 'lucide-react'

const categories = [
  {
    name: 'Notebooks',
    description: 'Desempenho para suas tarefas',
    icon: Laptop,
  },
  {
    name: 'Smartphones',
    description: 'Conectividade e inovação',
    icon: Smartphone,
  },
  {
    name: 'Acessórios',
    description: 'Tudo para complementar',
    icon: Headphones,
  },
  {
    name: 'Games',
    description: 'Entretenimento e performance',
    icon: Gamepad2,
  },
  {
    name: 'Monitores',
    description: 'Mais espaço para criar',
    icon: Monitor,
  },
]

export function Categories() {
  return (
    <section id="categorias" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Explore nossa loja
          </span>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Navegue por categorias
          </h2>

          <p className="mt-3 text-slate-500">
            Encontre a tecnologia ideal para você.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <a
                key={category.name}
                href="#produtos"
                className="group rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="font-semibold text-slate-900">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {category.description}
                </p>
              </a>
            )
          })}
        </div>

      </div>
    </section>
  )
}
