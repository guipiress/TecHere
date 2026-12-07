import { ArrowRight, ShieldCheck, Truck, Headphones } from 'lucide-react'

export function Hero() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

        {/* Conteúdo */}
        <div>
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Tecnologia ao seu alcance
          </span>

          <h1 className="mt-6 max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl">
            O futuro da tecnologia começa
            <span className="text-blue-600"> aqui.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-500">
            Descubra produtos, inovação e tecnologia para transformar
            sua experiência no dia a dia.
          </p>

          <a
            href="#produtos"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
          >
            Explorar produtos
            <ArrowRight size={19} />
          </a>

          {/* Benefícios */}
          <div className="mt-12 flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Truck size={19} className="text-blue-600" />
              Entrega rápida
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <ShieldCheck size={19} className="text-blue-600" />
              Compra segura
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Headphones size={19} className="text-blue-600" />
              Suporte especializado
            </div>
          </div>
        </div>

        {/* Destaque visual */}
        <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-800 p-10">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-white/10" />

          <div className="relative text-center text-white">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">
              TecHere
            </span>

            <p className="mt-5 text-4xl font-bold md:text-5xl">
              Tech
              <br />
              Innovation.
            </p>

            <p className="mt-4 text-blue-100">
              Tecnologia que conecta você ao futuro.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
