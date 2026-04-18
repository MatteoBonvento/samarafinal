import { ArrowUpRight } from 'lucide-react'

const services = [
  {
    number: '01',
    title: 'Fisioterapia Desportiva',
    description:
      'Recuperação acelerada para atletas de elite e entusiastas. Foco em retorno seguro e otimização de performance.',
    tags: ['Performance'],
    color: 'from-brand-600 to-brand-800',
    accent: 'bg-brand-100 text-brand-700',
  },
  {
    number: '02',
    title: 'Traumato-Ortopedia',
    description:
      'Tratamento especializado em lesões musculares, articulares e reabilitação pós-operatória complexa.',
    tags: ['Clínico'],
    color: 'from-violet-600 to-purple-800',
    accent: 'bg-violet-100 text-violet-700',
  },
  {
    number: '03',
    title: 'Prevenção de Lesões',
    description:
      'Análise fisioterapêutica detalhada para identificar e corrigir padrões de movimento antes que se tornem dor.',
    tags: ['Longevidade'],
    color: 'from-indigo-600 to-brand-900',
    accent: 'bg-indigo-100 text-indigo-700',
  },
  {
    number: '04',
    title: 'Terapia Manual',
    description:
      'Técnicas manuais de precisão para liberação miofascial e restauração da mobilidade articular.',
    tags: ['Estratégico'],
    color: 'from-purple-600 to-brand-800',
    accent: 'bg-purple-100 text-purple-700',
  },
  {
    number: '05',
    title: 'Dry Needling',
    description:
      'Dry Needeling envolve a inserção de agulhas finas em pontos específicos, conhecidos como pontos-gatilho ou pontos de tensão muscular. É uma técnica utilizada por fisioterapeutas para tratar dores musculares e pontos-gatilho. Com objetivo de alívio de dor e melhora da função muscular.',
    tags: ['Escoliose', 'Cifose', 'Postura Global'],
    color: 'from-brand-700 to-violet-900',
    accent: 'bg-brand-100 text-brand-700',
  },
]

export default function ServicesSection() {
  return (
    <section id="servicos" className="py-28 px-6 lg:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand-500 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full mb-4">
              Serviços
            </span>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold text-brand-900 leading-tight">
              Conheça os{' '}
              <span className="italic text-brand-600">tratamentos</span>
            </h2>
          </div>
          <p className="max-w-md text-brand-500 font-light leading-relaxed lg:text-right">
            Cada tratamento é desenvolvido de forma individualizada, com avaliação
            clínica criteriosa e protocolos baseados em evidências científicas.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.number}
              className="group relative bg-white border border-brand-100 rounded-3xl p-8 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-100/60 transition-all duration-300 overflow-hidden cursor-default"
            >
              {/* Hover bg gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500 rounded-3xl`} />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <span className="font-display text-4xl font-bold text-brand-100 group-hover:text-brand-200 transition-colors">
                    {s.number}
                  </span>
                  <div className="w-9 h-9 rounded-full border border-brand-200 flex items-center justify-center group-hover:bg-brand-600 group-hover:border-brand-600 transition-all duration-300">
                    <ArrowUpRight
                      size={16}
                      className="text-brand-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold text-brand-900 mb-3 group-hover:text-brand-800 transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-brand-500 leading-relaxed mb-6 font-light">
                  {s.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[11px] font-semibold tracking-wide px-3 py-1 rounded-full ${s.accent}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <a
            href="#contato"
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-full font-semibold text-sm transition-all duration-200 hover:shadow-xl hover:shadow-brand-300/40"
          >
            Agendar avaliação 
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
