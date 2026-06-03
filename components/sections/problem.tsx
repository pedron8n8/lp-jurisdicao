import { Clock, AlertTriangle, FileWarning, Layers } from 'lucide-react';
import { Container, Eyebrow } from '@/components/ui';
import { Reveal } from '@/components/reveal';

const pains = [
  {
    Icon: Clock,
    title: 'Muito tempo em tarefas repetitivas',
    text: 'Advogados gastam horas escrevendo peças parecidas e lendo decisões longas — tempo que poderia ir para os casos mais importantes.',
  },
  {
    Icon: AlertTriangle,
    title: 'Perder um prazo custa caro',
    text: 'Acompanhar à mão as novidades em dezenas de tribunais é arriscado. Um prazo perdido vira multa, dano ao cliente e até perda do cliente.',
  },
  {
    Icon: FileWarning,
    title: 'Inteligência artificial comum não serve',
    text: 'As ferramentas genéricas inventam informações, não protegem o sigilo dos casos e não se encaixam na forma como um escritório trabalha.',
  },
  {
    Icon: Layers,
    title: 'Tudo espalhado em vários programas',
    text: 'O cadastro de clientes, os processos, a conversa com o cliente e a consulta aos tribunais ficam em sistemas diferentes, que não conversam entre si.',
  },
];

export function Problem() {
  return (
    <section id="problema" className="relative bg-white py-24">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>O problema</Eyebrow>
          </Reveal>
          <Reveal delay={80} as="h2" className="mt-5 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            A advocacia perde tempo e dinheiro com trabalho repetitivo e arriscado.
          </Reveal>
          <Reveal delay={140} as="p" className="mt-4 text-lg text-slate-600">
            O mercado jurídico brasileiro é gigante e ainda muito manual. A cobrança por
            produtividade só cresce, mas as ferramentas de hoje não falam a língua do Direito nem
            cuidam do sigilo como deveriam.
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {pains.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="group flex h-full gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500 ring-1 ring-red-100">
                  <p.Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-navy-900">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
