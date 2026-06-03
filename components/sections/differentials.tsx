import { Gavel, ShieldCheck, TrendingUp, Sparkles } from 'lucide-react';
import { Container, Eyebrow } from '@/components/ui';
import { Reveal } from '@/components/reveal';

const items = [
  {
    Icon: Gavel,
    title: 'Você sempre no comando',
    text: 'Não é só uma promessa: nada vai para o tribunal e nenhuma mensagem é enviada sem a sua aprovação. É isso que faz um setor que não pode errar confiar e adotar.',
  },
  {
    Icon: ShieldCheck,
    title: 'Conformidade que abre portas',
    text: 'Respeitar a LGPD e o sigilo profissional é condição para vender ao mundo jurídico. Já está pronto — e vira uma barreira difícil de copiar.',
  },
  {
    Icon: Sparkles,
    title: 'Fica melhor a cada uso',
    text: 'Cada correção ensina o sistema a trabalhar como o escritório. Quanto mais se usa, mais difícil fica trocar de ferramenta — uma vantagem que cresce sozinha.',
  },
  {
    Icon: TrendingUp,
    title: 'Pronto para crescer',
    text: 'Preparado desde o início para atender de um a milhares de escritórios ao mesmo tempo, sem precisar refazer tudo.',
  },
];

export function Differentials() {
  return (
    <section id="diferenciais" className="relative overflow-hidden bg-ink py-24 text-white">
      <div aria-hidden className="absolute inset-0 bg-grid-faint bg-[size:48px_48px] opacity-30" />
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 h-72 w-[700px] -translate-x-1/2 rounded-full bg-accent-500/10 blur-[120px]"
      />
      <Container className="relative">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow tone="dark">Diferenciais · Por que agora</Eyebrow>
          </Reveal>
          <Reveal delay={80} as="h2" className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Por que a Jurisdição se destaca — e por que este é o momento.
          </Reveal>
          <Reveal delay={140} as="p" className="mt-4 text-lg text-slate-300">
            A inteligência artificial amadureceu e encontrou um setor enorme, exigente e ainda pouco
            digitalizado. A chance de virar referência é agora.
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 80}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-accent-500/30 hover:bg-white/[0.05]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/15 text-accent-400 ring-1 ring-accent-500/20">
                  <it.Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
