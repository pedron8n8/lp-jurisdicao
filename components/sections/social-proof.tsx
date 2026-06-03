import { Quote } from 'lucide-react';
import { Container, Eyebrow } from '@/components/ui';
import { Reveal } from '@/components/reveal';

/** Depoimentos e logos como placeholders editáveis. */
const testimonials = [
  {
    quote:
      '[INSERIR DEPOIMENTO: frase de um sócio/advogado sobre tempo economizado ou confiança no fluxo de aprovação.]',
    name: '[INSERIR NOME]',
    role: '[INSERIR CARGO E ESCRITÓRIO]',
  },
  {
    quote:
      '[INSERIR DEPOIMENTO: frase sobre redução de prazos perdidos ou adoção pela equipe.]',
    name: '[INSERIR NOME]',
    role: '[INSERIR CARGO E ESCRITÓRIO]',
  },
];

export function SocialProof() {
  return (
    <section id="prova-social" className="relative bg-slate-50 py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="flex justify-center">
            <Eyebrow>Prova social</Eyebrow>
          </Reveal>
          <Reveal delay={80} as="h2" className="mt-5 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            Quem usa, confia.
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 90}>
              <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <Quote className="h-7 w-7 text-accent-500/40" />
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-navy-800">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-500">
                    [foto]
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Logos de clientes/parceiros — placeholders */}
        <Reveal delay={120}>
          <p className="mt-14 text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
            Escritórios e parceiros
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex h-16 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white text-xs text-slate-400"
              >
                [LOGO {i + 1}]
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
