"use client";

import { useState } from "react";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  MessageCircle,
} from "lucide-react";

const info = [
  {
    icon: Phone,
    label: "WhatsApp",
    value: "(19) 99949-6085",
    href: "https://wa.me/5519999496085",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "samarabonventofisio@gmail.com",
    href: "mailto:samarabonventofisio@gmail.com",
  },
  // { icon: MapPin,  label: 'Endereço',  value: 'Rua Example, 123 — Centro, Vargem Grande do Sul · SP', href: '#' },
  {
    icon: Clock,
    label: "Horários",
    value: "Seg–Sex 8h–18h · Sáb 8h–12h",
    href: "#",
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    nome: "",
    sobrenome: "",
    telefone: "",
    especialidade: "",
    mensagem: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.nome || !form.telefone) {
      alert("Preencha nome e telefone.");
      return;
    }

    const texto = [
      `👋 *Olá, Dra. Samara!*`,
      ``,
      `*Nome:* ${form.nome}${form.sobrenome ? " " + form.sobrenome : ""}`,
      `*Telefone:* ${form.telefone}`,
      form.especialidade
        ? `*Especialidade de interesse:* ${form.especialidade}`
        : "",
      form.mensagem ? `*Mensagem:* ${form.mensagem}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${19999496085}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");
  };
  return (
    <section id="contato" className="py-28 px-6 lg:px-10 bg-brand-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand-500 bg-white border border-brand-100 px-3 py-1 rounded-full mb-6">
              Contato
            </span>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold text-brand-900 leading-tight mb-6">
              Vamos conversar
              <br />
              <span className="italic text-brand-600">sobre sua saúde.</span>
            </h2>
            <p className="text-brand-500 font-light leading-relaxed mb-10 max-w-sm">
              Tire dúvidas, agende sua avaliação ou saiba mais sobre os
              tratamentos.
            </p>

            <div className="space-y-5 mb-10">
              {info.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 p-4 bg-white border border-brand-100 rounded-2xl hover:border-brand-300 hover:shadow-md hover:shadow-brand-100 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-600 transition-colors duration-300">
                    <item.icon
                      size={17}
                      className="text-brand-600 group-hover:text-white transition-colors"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-widest uppercase text-brand-400 mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-brand-800">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social buttons */}
            <div className="flex gap-3">
              <a
                href="https://instagram.com/samarabonvento.fisio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-brand-200 hover:border-brand-400 text-brand-600 hover:text-brand-800 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:bg-white"
              >
                <Instagram size={15} />
                Instagram
              </a>
              <a
                href="https://wa.me/5519999496085"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-white border border-brand-100 rounded-4xl p-8 lg:p-10 shadow-sm">
            <h3 className="font-display text-2xl font-bold text-brand-900 mb-2">
              Envie uma mensagem
            </h3>
            <p className="text-brand-400 text-sm font-light mb-8">
              Você será redirecionada para o WhatsApp.
            </p>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brand-700 mb-1.5 tracking-wide">
                    Nome *
                  </label>
                  <input
                    name="nome"
                    value={form.nome}
                    onChange={handleChange}
                    type="text"
                    placeholder="Seu nome"
                    className="w-full border border-brand-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 rounded-xl px-4 py-3 text-sm text-brand-800 placeholder-brand-300 outline-none transition-all bg-brand-50/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brand-700 mb-1.5 tracking-wide">
                    Sobrenome
                  </label>
                  <input
                    name="sobrenome"
                    value={form.sobrenome}
                    onChange={handleChange}
                    type="text"
                    placeholder="Sobrenome"
                    className="w-full border border-brand-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 rounded-xl px-4 py-3 text-sm text-brand-800 placeholder-brand-300 outline-none transition-all bg-brand-50/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-700 mb-1.5 tracking-wide">
                  Telefone / WhatsApp *
                </label>
                <input
                  name="telefone"
                  value={form.telefone}
                  onChange={handleChange}
                  type="tel"
                  placeholder="(19) 99999-9999"
                  className="w-full border border-brand-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 rounded-xl px-4 py-3 text-sm text-brand-800 placeholder-brand-300 outline-none transition-all bg-brand-50/30"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-700 mb-1.5 tracking-wide">
                  Especialidade de interesse
                </label>
                <select
                  name="especialidade"
                  value={form.especialidade}
                  onChange={handleChange}
                  className="w-full border border-brand-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 rounded-xl px-4 py-3 text-sm text-brand-600 outline-none transition-all bg-brand-50/30 appearance-none"
                >
                  <option value="">Selecione um tratamento...</option>
                  <option>Fisioterapia Desportiva</option>
                  <option>Traumato-Ortopedia</option>
                  <option>Prevenção de Lesões</option>
                  <option>Terapia Manual</option>
                  <option>Dry Needling</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-700 mb-1.5 tracking-wide">
                  Mensagem
                </label>
                <textarea
                  name="mensagem"
                  value={form.mensagem}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Descreva sua queixa principal ou dúvida..."
                  className="w-full border border-brand-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 rounded-xl px-4 py-3 text-sm text-brand-800 placeholder-brand-300 outline-none transition-all resize-none bg-brand-50/30"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-brand-600 hover:bg-brand-700 text-white py-4 rounded-xl font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-brand-300/40 mt-2"
              >
                Enviar pelo WhatsApp →
              </button>

              <p className="text-center text-xs text-brand-300 font-light">
                Seus dados são protegidos e nunca serão compartilhados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
