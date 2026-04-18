import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

const credentials = [
  "Graduada em Fisioterapia — UNIFEOB",
  "Pós-graduanda em traumato ortopedia e esportiva",
  "CREFITO-3/447708-F ",
];

export default function AboutSection() {
  return (
    <section id="sobre" className="py-28 px-6 lg:px-10 bg-brand-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — photo */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-4xl overflow-hidden bg-brand-200">
              {/* Photo placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-brand-300/50 to-brand-500/50">
                <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center border-2 border-white/50">
                  <span className="font-display text-3xl font-bold text-white"></span>
                </div>
                <Image
                  src={"/samara.jpg"}
                  alt="samara"
                  width={1000}
                  height={100}
                />
              </div>

              {/* Floating credential card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md rounded-2xl px-5 py-4 shadow-lg">
                <div className="flex items-center gap-3">
                  {/* <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center flex-shrink-0">
                    <Image 
                      src={"/samara.jpg"}
                      alt="samara"
                      width={0}
                      height={0}
                    />
                  </div> */}
                  <div>
                    <p className="font-semibold text-brand-900 text-sm">
                      Dra. Samara Bonvento
                    </p>
                    <p className="text-brand-500 text-xs">
                      Fisioterapeuta · Crefito-3/447708-F
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat bubble */}
            {/* <div className="absolute -top-5 -right-5 bg-brand-600 text-white rounded-2xl px-5 py-4 shadow-xl shadow-brand-300/40">
              <span className="font-display text-3xl font-bold block">6+</span>
              <span className="text-brand-200 text-xs font-medium">
                anos de
                <br />
                experiência
              </span>
            </div> */}
          </div>

          {/* Right — text */}
          <div className="order-1 lg:order-2">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand-500 bg-white border border-brand-100 px-3 py-1 rounded-full mb-6">
              Sobre mim
            </span>

            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-bold text-brand-900 leading-tight mb-6">
              Cuidando do seu
              <br />
              <span className="italic text-brand-600">
                bem-estar com dedicação.
              </span>
            </h2>

            <div className="space-y-4 text-brand-600 font-light leading-relaxed mb-8">
              Sou fisioterapeuta formada pelo Centro Universitário Fundação de Ensino Octávio Bastos - UNIFEOB, pós-graduanda em Fisioterapia Traumato-Ortopédica e Desportiva. 
              
              <br /><br />Atuo com atendimento fisioterapêutico domiciliar, oferecendo cuidado individualizado, humanizado e baseado em evidências, no conforto do lar.
              <br /><br />
              Possuo experiência prática adquirida em estágios curriculares e extracurriculares, cursos, participação em produção científica, monitorias em áreas como Cardiorrespiratória e Neurofuncional e envolvimento em eventos presenciais e online da área da saúde.
              <br /><br />
              Meu objetivo é proporcionar um tratamento eficaz, seguro e personalizado, promovendo melhora da funcionalidade, independência e bem-estar no dia a dia.
            </div>

            {/* Credentials list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {credentials.map((c) => (
                <div key={c} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="text-brand-500 mt-0.5 flex-shrink-0"
                  />
                  <span className="text-sm text-brand-700 font-medium">
                    {c}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contato"
              className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-brand-300/40"
            >
              Conversar com a Dra. Samara
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
