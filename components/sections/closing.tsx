import { Container } from '@/components/ui';
import { Reveal } from '@/components/reveal';

export function Closing() {
  return (
    <section id="visao" className="relative overflow-hidden bg-ink py-28 text-white">
      <div aria-hidden className="absolute inset-0 bg-grid-faint bg-[size:48px_48px] opacity-30" />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-72 w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-500/15 blur-[120px] animate-pulse-glow"
      />
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-400">A visão</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tightest sm:text-5xl">
            Virar a referência de inteligência artificial na{' '}
            <span className="text-gradient-accent">advocacia brasileira</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Um mercado enorme, uma tecnologia que respeita o sigilo e mantém você no comando, e um
            produto que fica melhor a cada uso. A oportunidade de definir esse padrão está aberta —
            e estamos construindo agora.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
