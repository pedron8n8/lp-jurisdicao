import { ShieldCheck } from 'lucide-react';
import { Container, Eyebrow } from '@/components/ui';
import { Reveal } from '@/components/reveal';
import { ProductMockup } from '@/components/product-mockup';

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-ink text-white">
      {/* Camadas de profundidade: grade sutil + brilhos suaves */}
      <div aria-hidden className="absolute inset-0 bg-grid-faint bg-[size:48px_48px] opacity-[0.4]" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-accent-500/15 blur-[120px] animate-pulse-glow"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink"
      />

      <Container className="relative pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Coluna de texto */}
          <div>
            <Reveal>
              <Eyebrow tone="dark">
                <ShieldCheck className="h-3.5 w-3.5" />
                A inteligência artificial sugere, você aprova
              </Eyebrow>
            </Reveal>

            <Reveal delay={80} as="h1" className="mt-6 text-4xl font-semibold tracking-tightest sm:text-5xl xl:text-6xl">
              O seu escritório de advocacia mais ágil, com{' '}
              <span className="text-gradient-accent">inteligência artificial</span>.
            </Reveal>

            <Reveal
              delay={160}
              as="p"
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
            >
              Organize clientes e processos em um só lugar e deixe a inteligência artificial cuidar do
              trabalho repetitivo: redigir peças, resumir decisões, acompanhar os tribunais e avisar
              os clientes. Você revisa e aprova cada passo.
            </Reveal>

            <Reveal delay={260} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                Os dados de cada escritório ficam separados e seguros
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                Em conformidade com a LGPD
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                Acompanha os tribunais automaticamente
              </span>
            </Reveal>
          </div>

          {/* Coluna do mockup */}
          <Reveal delay={200} className="lg:pl-4">
            <ProductMockup />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
