import { CheckCircle2 } from 'lucide-react';
import { Container, Eyebrow } from '@/components/ui';
import { Reveal } from '@/components/reveal';

const steps = [
  {
    n: '01',
    title: 'Reúna tudo em um lugar',
    text: 'Cadastro de clientes e acompanhamento de todos os processos juntos, com a importação automática dos processos direto dos tribunais.',
  },
  {
    n: '02',
    title: 'Deixe a IA fazer o trabalho pesado',
    text: 'Quatro assistentes inteligentes cuidam de escrever peças, resumir decisões, acompanhar os tribunais e avisar os clientes.',
  },
  {
    n: '03',
    title: 'Aprove com um clique',
    text: 'Tudo o que a inteligência artificial produz fica esperando você. É só aprovar, editar ou descartar — nada acontece antes disso.',
  },
  {
    n: '04',
    title: 'Fica melhor a cada uso',
    text: 'Cada vez que você aprova ou corrige algo, o sistema aprende o jeito do seu escritório e fica mais útil. Esse aprendizado nunca sai da sua empresa.',
  },
];

export function Solution() {
  return (
    <section id="solucao" className="relative overflow-hidden bg-slate-50 py-24">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow>A solução</Eyebrow>
            </Reveal>
            <Reveal delay={80} as="h2" className="mt-5 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Uma plataforma só, com a inteligência artificial sempre sob o seu controle.
            </Reveal>
            <Reveal delay={140} as="p" className="mt-4 text-lg text-slate-600">
              A Jurisdição junta a organização do escritório a assistentes de inteligência artificial
              — mas nenhum deles age sozinho. Quem decide é você, e o sistema aprende com cada escolha.
            </Reveal>
            <Reveal delay={200} as="ul" className="mt-7 space-y-3">
              {[
                'Você aprova 100% das ações antes de qualquer envio',
                'Feito sob medida para o dia a dia da advocacia',
                'Proteção de dados e sigilo em primeiro lugar (LGPD)',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-navy-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" />
                  {item}
                </li>
              ))}
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ol className="relative space-y-4 border-l border-slate-200 pl-0">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 90} as="li">
                  <div className="group relative rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-200/70">
                    <div className="flex items-center gap-4">
                      <span className="tabular text-2xl font-semibold text-accent-600">{s.n}</span>
                      <h3 className="text-lg font-semibold text-navy-900">{s.title}</h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
