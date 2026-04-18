'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'

const links = [
  { href: '#servicos',      label: 'Serviços' },
  { href: '#sobre',         label: 'Sobre' },
  { href: '#beneficios',    label: 'Benefícios' },
  { href: '#faq',           label: 'FAQ' },
  { href: '#contato',       label: 'Contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-brand-600 text-white text-center py-2 px-4 text-xs font-sans font-medium tracking-wide">
        ✨ Agende sua consulta domiciliar ou online —{' '}
        <a href="#contato" className="underline underline-offset-2 font-semibold hover:text-brand-200 transition-colors">
          Agendar agora
        </a>
      </div>

      {/* Main navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-sm shadow-brand-100'
            : 'bg-white'
        } border-b border-brand-100`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Logo */}
          <Image src={"/logo.png"} alt='LogotipoSamaraBonvento' width={100} height={50} />

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm font-medium text-brand-600 hover:text-brand-800 hover:bg-brand-50 rounded-lg transition-all duration-200"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="#contato"
            className="hidden lg:inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-brand-200 flex-shrink-0"
          >
            Agendar consulta
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-brand-700 hover:bg-brand-50 rounded-lg transition-colors"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden bg-white border-t border-brand-100 px-6 py-4 space-y-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-brand-700 hover:bg-brand-50 rounded-lg transition-colors"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href="#contato"
                onClick={() => setOpen(false)}
                className="block w-full text-center bg-brand-600 text-white px-5 py-3 rounded-full text-sm font-semibold"
              >
                Agendar consulta
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
