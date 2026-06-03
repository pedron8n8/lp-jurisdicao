import { site } from '@/lib/site';
import { Container } from '@/components/ui';

const year = 2026; // Atualize conforme necessário.

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink text-slate-400">
      <Container className="py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <span className="text-base font-semibold tracking-tight text-white">{site.brand}</span>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href="#problema" className="hover:text-white">O problema</a>
            <a href="#solucao" className="hover:text-white">A solução</a>
            <a href="#produto" className="hover:text-white">Produto</a>
            <a href="#diferenciais" className="hover:text-white">Diferenciais</a>
            <a href="#visao" className="hover:text-white">A visão</a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.brand}. Todos os direitos reservados.</p>
          <p className="text-slate-500">
            Em conformidade com a Lei Geral de Proteção de Dados (LGPD).
          </p>
        </div>
      </Container>
    </footer>
  );
}
