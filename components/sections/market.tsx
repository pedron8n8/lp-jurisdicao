import { Container, Eyebrow } from '@/components/ui';
import { Reveal } from '@/components/reveal';

/** Tamanho de mercado em linguagem simples — números como placeholders. */
const market = [
  {
    step: '1',
    value: '[INSERIR VALOR]',
    label: 'Todo o mercado',
    text: 'O tamanho de todo o mercado jurídico que pode adotar tecnologia no Brasil.',
  },
  {
    step: '2',
    value: '[INSERIR VALOR]',
    label: 'O que podemos atender hoje',
    text: 'Os escritórios que já conseguimos atender com o produto atual.',
  },
  {
    step: '3',
    value: '[INSERIR VALOR]',
    label: 'O que vamos conquistar',
    text: 'A fatia que pretendemos alcançar nos próximos anos.',
  },
];

export function Market() {
  return (
    <section id="mercado" className="relative bg-white py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <Eyebrow>Oportunidade</Eyebrow>
            </Reveal>
            <Reveal delay={80} as="h2" className="mt-5 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Um mercado enorme e pronto para se modernizar.
            </Reveal>
            <Reveal delay={140} as="p" className="mt-4 text-lg text-slate-600">
              O Brasil tem uma das maiores quantidades de advogados do mundo e um volume de processos
              que poucos países alcançam. O uso de inteligência artificial no setor está só começando.
            </Reveal>
            <Reveal delay={200} as="p" className="mt-4 text-sm text-slate-500">
              Preencha os valores ao lado com fontes confiáveis (OAB, CNJ, pesquisas de mercado).
            </Reveal>
          </div>

          <div className="space-y-4">
            {market.map((m, i) => (
              <Reveal key={m.step} delay={i * 90}>
                <div className="flex items-center gap-5 rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 to-white p-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-lg font-semibold text-accent-400">
                    {m.step}
                  </div>
                  <div>
                    <p className="tabular text-xl font-semibold text-accent-700">{m.value}</p>
                    <p className="text-sm font-medium text-navy-900">{m.label}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{m.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
