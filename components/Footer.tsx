import { Instagram, MessageCircle, ArrowUpRight } from "lucide-react";



export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-300">
      {/* CTA band */}
      <div className="border-b border-brand-800 px-6 lg:px-10 py-14">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h3 className="font-display text-3xl lg:text-4xl font-bold text-white mb-2">
              Pronta para cuidar de você.
            </h3>
            <p className="text-brand-400 font-light text-sm">
              Agende agora mesmo sua avaliação.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a
              href="https://wa.me/5519999496085"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all"
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
            <a
              href="#contato"
              className="inline-flex items-center gap-2 bg-white hover:bg-brand-50 text-brand-900 px-6 py-3 rounded-full font-semibold text-sm transition-all"
            >
              Agendar <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="px-6 lg:px-10 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand col */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm font-display">
                  SB
                </span>
              </div>
              <span className="text-white font-semibold text-sm">
                Samara Bonvento
              </span>
            </div>
            <p className="text-brand-500 text-xs leading-relaxed font-light mb-6">
              Sou fisioterapeuta com foco em ortopedia e área esportiva,
              apaixonada por movimento e prevenção de lesões. <br />
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/samarabonvento.fisio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-brand-700 hover:border-brand-500 flex items-center justify-center text-brand-500 hover:text-brand-300 transition-all"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://wa.me/5519999496085"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-brand-700 hover:border-brand-500 flex items-center justify-center text-brand-500 hover:text-brand-300 transition-all"
              >
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

          {/* Nav cols */}
         
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-800 px-6 lg:px-10 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-600 font-light">
          <p>
            © {new Date().getFullYear()} Dra. Samara Bonvento Fisioterapia.
            Todos os direitos reservados.
          </p>
          <p>CREFITO-3/447708-F · Vargem Grande do Sul, SP</p>
        </div>
      </div>
    </footer>
  );
}
