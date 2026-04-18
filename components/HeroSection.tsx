"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Star } from "lucide-react";

const stats = [
  { value: "800+", label: "Pacientes atendidos" },
  { value: "6+", label: "Anos de experiência" },
  { value: "98%", label: "Satisfação" },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.querySelectorAll<HTMLElement>("[data-anim]").forEach((node, i) => {
      node.style.opacity = "0";
      node.style.transform = "translateY(24px)";
      setTimeout(
        () => {
          node.style.transition = "opacity 0.7s ease, transform 0.7s ease";
          node.style.opacity = "1";
          node.style.transform = "translateY(0)";
        },
        120 * i + 100,
      );
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative bg-gradient-to-b from-brand-50 via-white to-white overflow-hidden pt-20 pb-28 px-6 lg:px-10"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-brand-200/30 blur-[100px]" />
        <div className="absolute top-1/2 -left-40 w-[400px] h-[400px] rounded-full bg-brand-300/20 blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          {/* <div data-anim className="inline-flex items-center gap-2 bg-brand-100 border border-brand-200 text-brand-700 text-xs font-semibold px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            Fisioterapia baseada em evidências
          </div> */}

          {/* Headline */}
          <h1
            data-anim
            className="font-display text-[clamp(2.8rem,7vw,6.5rem)] font-bold leading-[1.05] text-brand-900 mb-6"
          >
            Recupere sua
            <br />
            <span className="italic text-brand-600">qualidade de vida.</span>
          </h1>

          {/* Subheading */}
          <p
            data-anim
            className="text-brand-600 text-lg leading-relaxed max-w-2xl mx-auto mb-10 font-light"
          >
            Tratamentos personalizados em fisioterapia clínica e reabilitação.
            Cuide do seu corpo agora mesmo!
          </p>

          {/* CTAs */}
          <div
            data-anim
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a
              href="#contato"
              className="group inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-full font-semibold text-sm transition-all duration-200 hover:shadow-xl hover:shadow-brand-300/40"
            >
              Agendar avaliação 
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 text-brand-700 hover:text-brand-900 font-medium text-sm border border-brand-200 hover:border-brand-400 px-8 py-4 rounded-full transition-all duration-200 hover:bg-brand-50"
            >
              Ver tratamentos
            </a>
          </div>

          {/* <div data-anim className="flex items-center justify-center gap-3 text-sm text-brand-500 mb-16">
            <div className="flex -space-x-2">
              {['A','B','C','D'].map((l) => (
                <div key={l} className="w-8 h-8 rounded-full bg-brand-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-brand-700">
                  {l}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_,i) => (
                <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-medium text-brand-700">800+ pacientes satisfeitos</span>
          </div> */}
        </div>

        {/* Stats row */}
        {/* <div
          data-anim
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white border border-brand-100 rounded-2xl px-8 py-6 text-center shadow-sm shadow-brand-100 hover:shadow-md hover:shadow-brand-200 transition-shadow duration-300"
            >
              <span className="font-display text-4xl font-bold text-brand-600">
                {s.value}
              </span>
              <span className="block text-xs font-medium text-brand-400 mt-1 tracking-wide uppercase">
                {s.label}
              </span>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
}
