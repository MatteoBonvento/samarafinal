'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'Qual é o número de sessões necessárias para tratamento?',
    a: 'O número de sessões varia de acordo com a condição clínica de cada paciente. Após a avaliação inicial, elaboramos um plano terapêutico com uma estimativa de sessões. Em geral, condições agudas podem resolver-se em 6 a 12 sessões, enquanto condições crônicas podem requerer acompanhamento mais prolongado.',
  },
  {
    q: 'Como funciona a primeira consulta de avaliação?',
    a: 'A avaliação inicial tem duração de 60 minutos e inclui anamnese detalhada, avaliação postural, testes de mobilidade e força, e avaliação funcional. Com base nisso, elaboramos um diagnóstico fisioterapêutico e um plano de tratamento individualizado.',
  },
  {
    q: 'Preciso de encaminhamento médico para fazer fisioterapia?',
    a: 'Não é obrigatório para consulta particular. O fisioterapeuta é habilitado para avaliar, diagnosticar e tratar condições do sistema musculoesquelético de forma independente.',
  },
  {
    q: 'Quais são os horários de atendimento?',
    a: 'Atendemos de segunda a sexta das 8h às 18h e sábados das 8h às 12h. Temos horários flexíveis para acomodar diferentes rotinas. Entre em contato para verificar a disponibilidade de horário ideal para você.',
  },
]

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-28 px-6 lg:px-10 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand-500 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full mb-4">
            Dúvidas frequentes
          </span>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-brand-900 leading-tight">
            Perguntas{' '}
            <span className="italic text-brand-600">frequentes.</span>
          </h2>
          <p className="mt-4 text-brand-500 font-light max-w-lg mx-auto">
            Não encontrou o que procura? Entre em contato pelo WhatsApp.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                open === i
                  ? 'border-brand-300 shadow-md shadow-brand-100'
                  : 'border-brand-100 hover:border-brand-200'
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left bg-white hover:bg-brand-50 transition-colors"
              >
                <span className="font-semibold text-brand-900 text-sm leading-snug pr-4">
                  {faq.q}
                </span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  open === i
                    ? 'bg-brand-600 border-brand-600 text-white'
                    : 'border-brand-200 text-brand-400'
                }`}>
                  {open === i ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </button>
              {open === i && (
                <div className="px-7 pb-6 bg-white">
                  <p className="text-brand-600 text-sm font-light leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
