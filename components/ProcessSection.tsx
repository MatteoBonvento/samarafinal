const steps = [
  {
    n: '01',
    title: 'Avaliação Inicial',
    desc: 'Anamnese completa, avaliação postural, testes funcionais e diagnóstico fisioterapêutico personalizado.',
    time: '60 min',
  },
  {
    n: '02',
    title: 'Plano Terapêutico',
    desc: 'Definição dos objetivos, frequência de sessões e técnicas mais adequadas para o seu caso.',
    time: '1–2 dias',
  },
  {
    n: '03',
    title: 'Tratamento Ativo',
    desc: 'Sessões com técnicas manu ais, eletroterapia, exercícios e pilates clínico conforme o protocolo.',
    time: '50 min',
  },
  {
    n: '04',
    title: 'Alta & Manutenção',
    desc: 'Reavaliação, orientações para casa e acompanhamento preventivo para manter os resultados.',
    time: 'Contínuo',
  },
]

export default function ProcessSection() {
  return (
    <section className="py-28 px-6 lg:px-10 bg-brand-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand-300 bg-brand-800 border border-brand-700 px-3 py-1 rounded-full mb-4">
              Como funciona
            </span>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold text-white leading-tight">
              Seu caminho para<br />
              <span className="italic text-brand-300">a recuperação.</span>
            </h2>
          </div>
          <p className="max-w-sm text-brand-400 font-light leading-relaxed lg:text-right text-sm">
            Um processo claro e estruturado para que você saiba exatamente o que esperar em cada etapa do tratamento.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="relative bg-brand-800/50 border border-brand-700/50 rounded-3xl p-8 hover:bg-brand-800 hover:border-brand-600 transition-all duration-300"
            >
              {/* connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-2.5 w-5 h-px bg-brand-700" />
              )}
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-5xl font-bold text-brand-700">{s.n}</span>
                <span className="text-[10px] font-semibold tracking-widest uppercase text-brand-500 bg-brand-900 border border-brand-700 px-2.5 py-1 rounded-full">
                  {s.time}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-3">{s.title}</h3>
              <p className="text-brand-400 text-sm font-light leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 bg-brand-800/50 border border-brand-700/50 rounded-3xl p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-white mb-1">
              Pronto para começar?
            </h3>
            <p className="text-brand-400 text-sm font-light">
              Agende sua avaliação e dê o primeiro passo para uma vida sem dor.
            </p>
          </div>
          <a
            href="#contato"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-white hover:bg-brand-50 text-brand-900 px-8 py-4 rounded-full font-bold text-sm transition-all duration-200 hover:shadow-xl"
          >
            Agendar avaliação 
          </a>
        </div>
      </div>
    </section>
  )
}
