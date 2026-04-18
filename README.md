# Samara Bonvento — Site Fisioterapia v2 (estilo ServiceX)

Site institucional moderno em Next.js 15 + Tailwind CSS + TypeScript.
Design inspirado no template ServiceX (Framer): fundo claro, navbar horizontal sticky,
cards com hover, depoimentos em scroll horizontal, FAQ accordion e footer completo.

## Stack
- **Next.js 15** (App Router)
- **Tailwind CSS 3**
- **TypeScript**
- **Lucide React** (ícones)
- **Plus Jakarta Sans** + **Playfair Display** (Google Fonts)

## Paleta de cores (CSS: `brand-*`)
| Token        | Hex       | Uso                        |
|--------------|-----------|----------------------------|
| brand-50     | `#F5F0FF` | Fundos suaves              |
| brand-100    | `#EDE5FF` | Cards, bordas              |
| brand-300    | `#BC99F5` | Destaques médios           |
| brand-600    | `#5E2FB8` | CTA principal, botões      |
| brand-900    | `#1A0849` | Footer, texto escuro       |

## Como rodar

```bash
# Instalar dependências
npm install

# Desenvolvimento
npm run dev
# → http://localhost:3000

# Build produção
npm run build && npm start
```

## Seções do site
| Seção              | Ancora       | Componente                  |
|--------------------|-------------- |-----------------------------|
| Barra anúncio      | —             | `Navbar.tsx` (interno)      |
| Hero               | `#inicio`     | `HeroSection.tsx`           |
| Convênios          | —             | `TrustBar.tsx`              |
| Serviços           | `#servicos`   | `ServicesSection.tsx`       |
| Sobre              | `#sobre`      | `AboutSection.tsx`          |
| Benefícios         | `#beneficios` | `BenefitsSection.tsx`       |
| Como Funciona      | —             | `ProcessSection.tsx`        |
| Depoimentos        | `#depoimentos`| `TestimonialsSection.tsx`   |
| FAQ                | `#faq`        | `FAQSection.tsx`            |
| Contato            | `#contato`    | `ContactSection.tsx`        |
| Footer             | —             | `Footer.tsx`                |

## Personalização rápida

### Dados de contato
Edite `components/ContactSection.tsx` e `components/Footer.tsx`:
- Número de WhatsApp (substituir `5519999999999`)
- E-mail
- Endereço
- Horários

### Foto da fisioterapeuta
Em `components/AboutSection.tsx`, substitua o placeholder:
```tsx
import Image from 'next/image'

// Dentro do div .aspect-[4/5]:
<Image
  src="/foto-samara.jpg"
  alt="Dra. Samara Bonvento"
  fill
  className="object-cover object-top"
  priority
/>
```
Coloque `foto-samara.jpg` em `/public/`.

### Redes sociais
Atualize os `href` dos links Instagram/WhatsApp nos componentes:
- `Navbar.tsx`
- `ContactSection.tsx`
- `Footer.tsx`

### CREFITO e credenciais
Busque `12345-F` em todos os arquivos e substitua pelo número real.

## Deploy (Vercel)
1. `git init && git add . && git commit -m "init"`
2. Push para GitHub
3. Conecte na [vercel.com](https://vercel.com) → Import Project
4. Deploy automático a cada push
