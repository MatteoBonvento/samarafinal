import { Zap, Shield, Heart, Clock, Users, Award } from 'lucide-react'

const benefits = [
  {
    icon: Heart,
    title: 'Tratamento Humanizado',
    desc: 'Cada paciente é único. Criamos protocolos completamente personalizados baseados na sua história clínica.',
  },
  {
    icon: Zap,
    title: 'Resultados Rápidos',
    desc: 'Técnicas modernas e eficazes que aceleram sua recuperação sem comprometer a segurança.',
  },
  {
    icon: Shield,
    title: 'Baseado em Evidências',
    desc: 'Todos os tratamentos seguem diretrizes científicas atualizadas para máxima eficácia.',
  },
  {
    icon: Clock,
    title: 'Flexibilidade de Horário',
    desc: 'Atendimento de segunda a sábado com horários flexíveis para se adaptar à sua rotina.',
  },
  {
    icon: Users,
    title: 'Acompanhamento Contínuo',
    desc: 'Reavaliações periódicas e orientações domiciliares para garantir progresso constante.',
  },

]

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="py-28 px-6 lg:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Top */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand-500 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full mb-5">
            Por que me escolher
          </span>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold text-brand-900 leading-tight">
            Por que escolher{' '}
            <span className="italic text-brand-600">a Dra. Samara?</span>
          </h2>
          <p className="mt-4 text-brand-500 font-light leading-relaxed">
            Meu compromisso é com a sua saúde e qualidade de vida. Cada detalhe do
            atendimento é pensado para que você se sinta seguro, acolhido e evolua com confiança.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Left benefits 1–3 */}
          <div className="space-y-5">
            {benefits.slice(0, 3).map((b) => (
              <BenefitCard key={b.title} {...b} />
            ))}
          </div>

          {/* Center: big stat card */}
          <div className="flex flex-col gap-5">
            <div className="bg-gradient-to-br from-brand-600 to-brand-900 rounded-4xl p-10 text-center text-white shadow-2xl shadow-brand-300/30">
              <span className="font-display text-7xl font-bold block mb-2">98%</span>
              <span className="text-brand-200 font-medium text-sm tracking-wide uppercase">
                Taxa de satisfação
              </span>
              <p className="mt-4 text-brand-300 text-sm leading-relaxed font-light">
                Dos meus pacientes relatam melhora significativa após o tratamento
                completo recomendado.
              </p>
            </div>
            {/* <div className="bg-brand-50 border border-brand-100 rounded-3xl p-8 text-center">
              <span className="font-display text-5xl font-bold text-brand-700 block mb-1">800+</span>
              <span className="text-brand-500 text-xs font-semibold tracking-widest uppercase">
                Pacientes Atendidos
              </span>
            </div> */}
          </div>

          {/* Right benefits 4–6 */}
          <div className="space-y-5">
            {benefits.slice(3).map((b) => (
              <BenefitCard key={b.title} {...b} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function BenefitCard({ icon: Icon, title, desc }: { icon: React.ComponentType<{size:number,className?:string}>, title: string, desc: string }) {
  return (
    <div className="group bg-white border border-brand-100 rounded-2xl p-6 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-100/50 transition-all duration-300">
      <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center mb-4 group-hover:bg-brand-600 transition-colors duration-300">
        <Icon size={18} className="text-brand-600 group-hover:text-white transition-colors" />
      </div>
      <h3 className="font-semibold text-brand-900 text-sm mb-2">{title}</h3>
      <p className="text-brand-500 text-xs leading-relaxed font-light">{desc}</p>
    </div>
  )
}
