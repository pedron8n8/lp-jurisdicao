import { Container, Eyebrow } from '@/components/ui';
import { Reveal } from '@/components/reveal';

/** Time como placeholders (fotos, nomes, cargos). */
const members = Array.from({ length: 3 }).map((_, i) => ({
  name: `[INSERIR NOME ${i + 1}]`,
  role: '[INSERIR CARGO]',
  bio: '[INSERIR BIO CURTA: experiência relevante, ex-empresa, formação.]',
}));

export function Team() {
  return (
    <section id="time" className="relative bg-white py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="flex justify-center">
            <Eyebrow>Time</Eyebrow>
          </Reveal>
          <Reveal delay={80} as="h2" className="mt-5 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            Quem está construindo.
          </Reveal>
          <Reveal delay={140} as="p" className="mt-4 text-lg text-slate-600">
            Investidores investem em pessoas. Apresente o time fundador e os principais conselheiros.
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m, i) => (
            <Reveal key={i} delay={i * 90}>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-400 ring-1 ring-slate-200">
                  [foto]
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy-900">{m.name}</h3>
                <p className="text-sm font-medium text-accent-600">{m.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{m.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
