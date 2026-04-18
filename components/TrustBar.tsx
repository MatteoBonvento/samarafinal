const partners = [
  'Reabilitação Esportiva', 'Reabilitação Ortopédica', 'Prevenção de Lesões', 'Terapia manual', 'Dry Needling'
]

export default function TrustBar() {
  const doubled = [...partners, ...partners]
  return (
    <section className="py-12 bg-brand-50 border-y border-brand-100 overflow-hidden">
      <p className="text-center text-xs font-semibold text-brand-400 tracking-widest uppercase mb-6">
        Serviços &amp; Oferecidos
      </p>
      <div className="relative flex">
        {/* fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-brand-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-brand-50 to-transparent z-10 pointer-events-none" />
        <div className="flex animate-marquee whitespace-nowrap">
          {doubled.map((name, i) => (
            <div
              key={i}
              className="mx-6 flex-shrink-0 bg-white border border-brand-100 rounded-xl px-6 py-3 shadow-sm"
            >
              <span className="text-sm font-semibold text-brand-500">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
