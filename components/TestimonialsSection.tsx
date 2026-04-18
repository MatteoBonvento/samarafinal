import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Ana Paula Souza',
    role: 'Professora',
    initials: 'AP',
    condition: 'Pós-cirurgia de joelho',
    text: 'Após minha cirurgia de joelho, a Dra. Samara foi fundamental na minha recuperação. Em 3 meses voltei a correr normalmente. Profissional incrível, atenciosa e muito dedicada.',
    stars: 5,
  },
  {
    name: 'Roberto Menezes',
    role: 'Empresário',
    initials: 'RM',
    condition: 'Lombalgia crônica',
    text: 'Sofria de dores nas costas há 5 anos. Com o tratamento de RPG e pilates clínico, minha qualidade de vida melhorou imensamente. Recomendo sem hesitar!',
    stars: 5,
  },
  {
    name: 'Carla Figueiredo',
    role: 'Arquiteta',
    initials: 'CF',
    condition: 'Pilates Clínico',
    text: 'Faço pilates clínico há 1 ano com a Samara. Minha postura melhorou, as dores desapareceram e me sinto muito mais forte. É uma profissional que realmente se importa.',
    stars: 5,
  },
  {
    name: 'Juliana Ramos',
    role: 'Advogada',
    initials: 'JR',
    condition: 'Fisioterapia Pélvica',
    text: 'O tratamento pós-parto com a Dra. Samara foi transformador. Voltei a me sentir bem no meu corpo muito mais rápido do que esperava. Sensacional!',
    stars: 5,
  },
  {
    name: 'Marcos Teixeira',
    role: 'Atleta Amateur',
    initials: 'MT',
    condition: 'Reabilitação Esportiva',
    text: 'Tive uma lesão no ombro e precisei de reabilitação antes de voltar a treinar. A Dra. Samara elaborou um protocolo perfeito e eu voltei mais forte do que antes.',
    stars: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-28 bg-brand-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand-500 bg-white border border-brand-100 px-3 py-1 rounded-full mb-4">
              Depoimentos
            </span>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold text-brand-900 leading-tight">
              O que dizem meus{' '}
              <span className="italic text-brand-600">pacientes.</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="font-display text-4xl font-bold text-brand-600">4.9</p>
              <div className="flex gap-0.5 justify-center mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-brand-400 mt-1 font-medium">Média geral</p>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal scroll */}
      <div className="flex gap-5 px-6 lg:px-10 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none"
        style={{ scrollbarWidth: 'none' }}>
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="flex-shrink-0 w-80 lg:w-96 snap-start bg-white border border-brand-100 rounded-3xl p-8 hover:shadow-lg hover:shadow-brand-100 transition-shadow duration-300"
          >
            {/* Stars */}
            <div className="flex gap-1 mb-5">
              {[...Array(t.stars)].map((_, i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="text-brand-700 text-sm leading-relaxed font-light mb-8">
              "{t.text}"
            </p>

            <div className="flex items-center gap-3 pt-5 border-t border-brand-50">
              <div className="w-10 h-10 rounded-full bg-brand-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-xs">{t.initials}</span>
              </div>
              <div>
                <p className="font-semibold text-brand-900 text-sm">{t.name}</p>
                <p className="text-brand-400 text-xs">{t.role} · {t.condition}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
