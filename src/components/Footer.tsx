import { Lock } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useSiteData } from '../context/SiteDataContext';
import type { LegalDocType } from './LegalAndCookies';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
  onOpenCookies: () => void;
  onOpenAdmin: () => void;
}

export function Footer({ onOpenLegal, onOpenCookies, onOpenAdmin }: FooterProps) {
  const { data } = useSiteData();
  const COMPANY_INFO = data.company;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#C88A4B]/20 bg-[#150F0B] py-12 text-[#DECBB4]/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <BrandLogo compact />
            <p className="mt-3 text-xs text-[#DECBB4]/60">
              {COMPANY_INFO.address} • {COMPANY_INFO.postalCode}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#servicos" className="hover:text-[#E5B869] transition-colors">
              Serviços
            </a>
            <a href="#simulador" className="hover:text-[#E5B869] transition-colors">
              Pré-Orçamento
            </a>
            <a href="#obras" className="hover:text-[#E5B869] transition-colors">
              Projetos
            </a>
            <a href="#sobre" className="hover:text-[#E5B869] transition-colors">
              Sobre Nós
            </a>
            <a href="#contactos" className="hover:text-[#E5B869] transition-colors">
              Contactos
            </a>
          </div>
        </div>

        {/* Legal & Privacy + Admin */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#DECBB4]/75">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#E5B869] transition-colors"
            >
              Política de Privacidade
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-[#E5B869] transition-colors"
            >
              Política de Cookies
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#E5B869] transition-colors"
            >
              Termos e Direitos
            </button>
            <button
              type="button"
              onClick={onOpenCookies}
              className="hover:text-[#E5B869] transition-colors"
            >
              Gerir Cookies
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#DECBB4] transition-colors hover:border-[#E5B869]/50 hover:text-[#E5B869]"
          >
            <Lock className="h-3 w-3" />
            <span>Admin</span>
          </button>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-3 border-t border-white/5 pt-6 text-xs text-[#DECBB4]/60 sm:flex-row sm:items-center">
          <p>
            © {year} {COMPANY_INFO.name} Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href="https://lumar.email"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E5B869] underline decoration-[#E5B869]/40 underline-offset-4 transition-colors hover:text-white"
            >
              lumar.email
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
