import { Container, Eyebrow } from '@/components/ui';
import { Reveal } from '@/components/reveal';

/**
 * IMPORTANTE: nenhum número é inventado. Os valores abaixo são PLACEHOLDERS
 * marcados com [INSERIR ...] para o time preencher com dados reais antes do pitch.
 */
const metrics = [
  { value: '[INSERIR NÚMERO]', label: 'ex.: escritórios usando hoje' },
  { value: '[INSERIR NÚMERO]', label: 'ex.: processos acompanhados' },
  { value: '[INSERIR NÚMERO]', label: 'ex.: crescimento de receita por mês' },
  { value: '[INSERIR NÚMERO]', label: 'ex.: horas economizadas por mês' },
];

export function Traction() {
  return (
    <section id="tracao" className="relative bg-slate-50 py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="flex justify-center">
            <Eyebrow>Resultados</Eyebrow>
          </Reveal>
          <Reveal delay={80} as="h2" className="mt-5 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            Números que mostram o momento.
          </Reveal>
          <Reveal delay={140} as="p" className="mt-4 text-lg text-slate-600">
            Investidores conferem os dados. Preencha os números reais abaixo — os campos já estão prontos.
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 80}>
              <div className="rounded-2xl border border-dashed border-accent-600/40 bg-white p-7 text-center shadow-sm">
                <p className="tabular text-2xl font-semibold text-accent-700 sm:text-3xl">{m.value}</p>
                <p className="mt-2 text-sm text-slate-600">{m.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mx-auto mt-8 max-w-xl text-center text-xs text-slate-500">
            Campos editáveis. Troque pelos seus números reais (receita por mês, quantos clientes
            continuam usando, satisfação dos usuários) em{' '}
            <code className="rounded bg-slate-200 px-1 py-0.5">components/sections/traction.tsx</code>.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
