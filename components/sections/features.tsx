import { PenLine, FileText, Radar, Send, Database, ShieldCheck } from 'lucide-react';
import { Container, Eyebrow } from '@/components/ui';
import { Reveal } from '@/components/reveal';

const agents = [
  {
    Icon: PenLine,
    name: 'Redação de peças',
    role: 'Escreve por você',
    text: 'Cria o rascunho da peça com base nas informações do processo. Você revisa, ajusta e aprova antes de enviar ao tribunal.',
  },
  {
    Icon: FileText,
    name: 'Resumo de decisões',
    role: 'Lê por você',
    text: 'Resume decisões e documentos longos, destacando prazos e pontos importantes — até documentos escaneados.',
  },
  {
    Icon: Radar,
    name: 'Acompanhamento dos tribunais',
    role: 'Fica de olho',
    text: 'Verifica os tribunais várias vezes ao dia. Quando surge uma novidade urgente, você é avisado na hora.',
  },
  {
    Icon: Send,
    name: 'Avisos aos clientes',
    role: 'Comunica por você',
    text: 'Manda avisos por e-mail e WhatsApp para o advogado e para o cliente, respeitando horários e preferências.',
  },
];

const platform = [
  {
    Icon: Database,
    title: 'Aprende com o seu escritório',
    text: 'Cada aprovação ou correção ensina o sistema a trabalhar do jeito do seu escritório. A qualidade melhora com o uso — e o conhecimento nunca sai da sua empresa.',
  },
  {
    Icon: ShieldCheck,
    title: 'Segurança e sigilo de verdade',
    text: 'Os dados de cada escritório ficam totalmente separados, as informações pessoais são protegidas e os documentos sigilosos nunca saem do ambiente seguro.',
  },
];

export function Features() {
  return (
    <section id="produto" className="relative bg-white py-24">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>Como funciona</Eyebrow>
          </Reveal>
          <Reveal delay={80} as="h2" className="mt-5 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            Quatro assistentes inteligentes, quatro formas de ganhar tempo.
          </Reveal>
          <Reveal delay={140} as="p" className="mt-4 text-lg text-slate-600">
            Eles trabalham juntos no dia a dia do escritório — e nada é enviado sem a sua aprovação.
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((a, i) => (
            <Reveal key={a.name} delay={i * 80}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-600/30 hover:shadow-xl hover:shadow-accent-500/10">
                <div
                  aria-hidden
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent-500/0 transition-colors duration-300 group-hover:bg-accent-500/5"
                />
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-accent-400 shadow-sm">
                  <a.Icon className="h-6 w-6" />
                </span>
                <div className="mt-5">
                  <span className="text-xs font-medium text-accent-600">{a.role}</span>
                  <h3 className="mt-0.5 text-lg font-semibold leading-tight text-navy-900">{a.name}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {platform.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <div className="flex h-full gap-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700 ring-1 ring-accent-100">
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
