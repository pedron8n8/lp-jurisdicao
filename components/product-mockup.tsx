import { Check, Clock, FileText, Sparkles, ShieldCheck } from 'lucide-react';

/**
 * Mockup do produto construído em CSS/HTML (sem imagem pesada).
 * Representa o quadro de processos + um cartão de aprovação de uma peça
 * escrita pela IA — o coração do produto.
 */
export function ProductMockup() {
  const columns = [
    { title: 'Novos', count: 8, tone: 'bg-slate-400' },
    { title: 'Em andamento', count: 23, tone: 'bg-accent-500' },
    { title: 'Aguardando você', count: 5, tone: 'bg-amber-400' },
  ];

  return (
    <div className="relative">
      {/* Brilho de fundo */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-accent-500/20 via-accent-400/5 to-transparent blur-2xl"
      />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-900/80 shadow-2xl shadow-black/40 ring-1 ring-white/5 backdrop-blur">
        {/* Barra de janela */}
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent-400/70" />
          <div className="ml-3 flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-1 text-[11px] text-slate-400">
            <ShieldCheck className="h-3 w-3 text-accent-400" />
            app.jurisdicao.com.br
          </div>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-5">
          {/* Quadro de processos */}
          <div className="sm:col-span-3">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-300">Meus processos</p>
              <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-slate-400">36 ativos</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {columns.map((col) => (
                <div key={col.title} className="rounded-lg bg-white/[0.03] p-2">
                  <div className="mb-2 flex items-center gap-1.5">
                    <span className={`h-1.5 w-1.5 rounded-full ${col.tone}`} />
                    <span className="text-[10px] font-medium text-slate-300">{col.title}</span>
                    <span className="ml-auto text-[10px] text-slate-500">{col.count}</span>
                  </div>
                  <div className="space-y-1.5">
                    {Array.from({ length: col.title === 'Aguardando você' ? 2 : 3 }).map((_, i) => (
                      <div key={i} className="rounded-md bg-white/[0.04] p-1.5">
                        <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
                        <div className="mt-1 h-1.5 w-1/2 rounded-full bg-white/10" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card de revisão humana */}
          <div className="sm:col-span-2">
            <div className="rounded-xl border border-accent-500/20 bg-gradient-to-b from-accent-500/10 to-transparent p-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-500/20">
                  <Sparkles className="h-3.5 w-3.5 text-accent-400" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-white">Contestação · rascunho</p>
                  <p className="text-[10px] text-slate-400">Escrito pela inteligência artificial</p>
                </div>
              </div>

              <div className="mt-3 space-y-1.5 rounded-lg bg-black/20 p-2.5">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-300">
                  <FileText className="h-3 w-3 text-slate-400" />
                  Processo nº 1023456-78.2025
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10" />
                <div className="h-1.5 w-5/6 rounded-full bg-white/10" />
                <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
              </div>

              <div className="mt-3 flex items-center gap-2">
                <button className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent-500 py-1.5 text-[11px] font-semibold text-ink">
                  <Check className="h-3 w-3" /> Aprovar
                </button>
                <button className="flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-1.5 text-[11px] font-medium text-slate-200">
                  Editar
                </button>
              </div>

              <p className="mt-2.5 flex items-center gap-1 text-[10px] text-slate-400">
                <Clock className="h-3 w-3" />
                Nada é enviado sem a sua aprovação
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
