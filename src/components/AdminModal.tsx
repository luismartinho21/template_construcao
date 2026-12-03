import { useState } from 'react';
import {
  X,
  Lock,
  Save,
  RotateCcw,
  Download,
  Copy,
  Check,
  Plus,
  Trash2,
  Building2,
  Calculator,
  FolderKanban,
  FileCode2,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import type { ProjectItem, SiteData } from '../data/siteData';

const ADMIN_PIN = 'bma2026';

type AdminTab = 'company' | 'simulator' | 'projects' | 'export';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
}

export function AdminModal({ open, onClose }: AdminModalProps) {
  const { data, updateData, resetData } = useSiteData();
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [tab, setTab] = useState<AdminTab>('company');
  const [draft, setDraft] = useState<SiteData>(data);
  const [savedToast, setSavedToast] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      setDraft(data);
      setUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleSaveLive = () => {
    updateData(draft);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2200);
  };

  const handleReset = () => {
    resetData();
    onClose();
  };

  const handleAddProject = () => {
    const newProj: ProjectItem = {
      id: `obra-${Date.now()}`,
      title: 'Nova Obra Executada',
      category: 'Construção Civil',
      location: 'Pombal, Leiria',
      area: '200 m²',
      duration: '4 Semanas',
      summary: 'Descrição breve da obra executada e materiais aplicados.',
      specs: ['Chave-na-Mão', 'Garantia'],
      image: './images/hero-roof.jpg',
    };
    setDraft((prev) => ({ ...prev, projects: [newProj, ...prev.projects] }));
  };

  const handleRemoveProject = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const generateSiteDataCode = () => {
    return `// Ficheiro gerado pelo Painel Admin — substitua src/data/siteData.ts e execute "npm run build"
export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Construção Civil' | 'Remodelações' | 'Armazéns & Coberturas';
  location: string;
  area: string;
  duration: string;
  summary: string;
  specs: string[];
  image: string;
}

export interface SiteData {
  company: {
    name: string;
    shortName: string;
    heroBadge: string;
    tagline: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappBase: string;
    email: string;
    website: string;
    instagram: string;
    instagramHref: string;
    address: string;
    postalCode: string;
    region: string;
  };
  simulatorRates: {
    Residencial: { Remodelação: [number, number]; Construção: [number, number] };
    Comercial: { Remodelação: [number, number]; Construção: [number, number] };
    Armazém: { Remodelação: [number, number]; Construção: [number, number] };
  };
  services: ServiceItem[];
  projects: ProjectItem[];
}

export const METRICS = [
  { value: '+20', label: 'Anos de Experiência', key: 'experience' },
  { value: '+20', label: 'Profissionais', key: 'team' },
  { value: '1000+', label: 'Projetos Concluídos', key: 'projects' },
  { value: '1000+', label: 'Clientes Satisfeitos', key: 'clients' },
  { value: 'Norte a Sul', label: 'Atuação Nacional', key: 'coverage' },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Pré-Orçamento & Diagnóstico',
    description:
      'Simule o seu pré-orçamento online ou agende uma visita técnica para avaliarmos o imóvel e as suas necessidades.',
  },
  {
    step: '02',
    title: 'Proposta Detalhada',
    description:
      'Apresentamos um orçamento claro com especificações técnicas, materiais certificados e prazos definidos.',
  },
  {
    step: '03',
    title: 'Apoio de Obra & Execução',
    description:
      'Equipas próprias multidisciplinares no terreno, com fornecimento de materiais e rigor em cada fase.',
  },
  {
    step: '04',
    title: 'Entrega & Garantia',
    description:
      'Do início ao fim da obra, entregamos soluções práticas, seguras e bem executadas com garantia.',
  },
];

export const DEFAULT_SITE_DATA: SiteData = ${JSON.stringify(draft, null, 2)};

export const COMPANY_INFO = DEFAULT_SITE_DATA.company;
export const SERVICES = DEFAULT_SITE_DATA.services;
export const PROJECTS = DEFAULT_SITE_DATA.projects;
`;
  };

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(generateSiteDataCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCode = () => {
    const blob = new Blob([generateSiteDataCode()], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'siteData.ts';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#C88A4B]/40 bg-[#1E1510] text-[#FFFBF6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C88A4B]/20 text-[#E5B869]">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-base font-extrabold text-white">
                Painel de Controlo Admin
              </h3>
              <p className="text-[11px] text-[#DECBB4]/70">
                Gestão interna de conteúdos, simulador e portfólio
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
            aria-label="Fechar painel admin"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!unlocked ? (
          /* PIN Gate */
          <form onSubmit={handleUnlock} className="p-8 text-center max-w-sm mx-auto">
            <Lock className="mx-auto h-10 w-10 text-[#E5B869]" />
            <h4 className="mt-4 font-display text-lg font-bold text-white">
              Acesso Reservado à Equipa
            </h4>
            <p className="mt-1 text-xs text-[#DECBB4]/75">
              Introduza o código de acesso (PIN padrão: <code className="text-[#E5B869]">bma2026</code>)
            </p>
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Código PIN"
              autoFocus
              className="mt-5 w-full rounded-xl border border-white/15 bg-[#150F0B] px-4 py-3 text-center text-sm font-semibold text-white outline-none focus:border-[#E5B869]"
            />
            {pinError && (
              <p className="mt-2 text-xs font-semibold text-red-400">
                PIN incorreto. Tente novamente.
              </p>
            )}
            <button
              type="submit"
              className="mt-4 w-full rounded-xl bg-gradient-to-r from-[#D4A359] to-[#B57436] py-3 text-sm font-bold text-white hover:brightness-110"
            >
              Desbloquear Painel
            </button>
          </form>
        ) : (
          <>
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#150F0B]/60 px-6 py-3">
              {[
                { id: 'company', label: 'Empresa & Contactos', icon: Building2 },
                { id: 'simulator', label: 'Simulador (€/m²)', icon: Calculator },
                { id: 'projects', label: 'Obras / Portfólio', icon: FolderKanban },
                { id: 'export', label: 'Exportar & Publicar', icon: FileCode2 },
              ].map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id as AdminTab)}
                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#C88A4B] text-white'
                        : 'text-[#DECBB4]/80 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {tab === 'company' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {(
                    [
                      ['name', 'Nome Legal da Empresa'],
                      ['shortName', 'Nome Curto'],
                      ['heroBadge', 'Etiqueta Superior (Hero)'],
                      ['tagline', 'Frase Principal (Tagline)'],
                      ['phoneDisplay', 'Telefone Visível'],
                      ['email', 'E-mail de Orçamentos'],
                      ['website', 'Domínio / Website'],
                      ['instagram', 'Instagram (@...)'],
                      ['address', 'Morada da Sede'],
                      ['postalCode', 'Código Postal & Cidade'],
                    ] as const
                  ).map(([field, label]) => (
                    <div key={field} className={field === 'tagline' ? 'sm:col-span-2' : ''}>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#DECBB4]/70 mb-1">
                        {label}
                      </label>
                      <input
                        type="text"
                        value={draft.company[field]}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraft((prev) => {
                            const updatedCompany = { ...prev.company, [field]: val };
                            if (field === 'phoneDisplay') {
                              const digits = val.replace(/\D/g, '');
                              updatedCompany.phoneHref = `tel:+${digits}`;
                              updatedCompany.whatsappBase = `https://wa.me/${digits}`;
                            }
                            return { ...prev, company: updatedCompany };
                          });
                        }}
                        className="w-full rounded-xl border border-white/15 bg-[#150F0B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#E5B869]"
                      />
                    </div>
                  ))}
                </div>
              )}

              {tab === 'simulator' && (
                <div className="space-y-4">
                  <p className="text-xs text-[#DECBB4]/80">
                    Ajuste os intervalos de preço indicativo por m² (€/m²) usados no Simulador de
                    Pré-Orçamento:
                  </p>
                  {(['Residencial', 'Comercial', 'Armazém'] as const).map((cat) => (
                    <div
                      key={cat}
                      className="rounded-2xl border border-white/10 bg-[#150F0B]/70 p-4"
                    >
                      <h4 className="font-display text-sm font-bold text-[#E5B869] mb-3">{cat}</h4>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {(['Remodelação', 'Construção'] as const).map((nat) => (
                          <div key={nat} className="space-y-2">
                            <div className="text-xs font-semibold text-white">{nat} (€/m²)</div>
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                value={draft.simulatorRates[cat][nat][0]}
                                onChange={(e) => {
                                  const v = Number(e.target.value) || 0;
                                  setDraft((prev) => ({
                                    ...prev,
                                    simulatorRates: {
                                      ...prev.simulatorRates,
                                      [cat]: {
                                        ...prev.simulatorRates[cat],
                                        [nat]: [v, prev.simulatorRates[cat][nat][1]],
                                      },
                                    },
                                  }));
                                }}
                                className="w-full rounded-lg border border-white/15 bg-[#1E1510] px-3 py-2 text-xs text-white"
                                placeholder="Mín"
                              />
                              <span className="text-xs text-zinc-400">a</span>
                              <input
                                type="number"
                                value={draft.simulatorRates[cat][nat][1]}
                                onChange={(e) => {
                                  const v = Number(e.target.value) || 0;
                                  setDraft((prev) => ({
                                    ...prev,
                                    simulatorRates: {
                                      ...prev.simulatorRates,
                                      [cat]: {
                                        ...prev.simulatorRates[cat],
                                        [nat]: [prev.simulatorRates[cat][nat][0], v],
                                      },
                                    },
                                  }));
                                }}
                                className="w-full rounded-lg border border-white/15 bg-[#1E1510] px-3 py-2 text-xs text-white"
                                placeholder="Máx"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'projects' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#DECBB4]/80">
                      Edite, adicione ou remova obras do portfólio:
                    </p>
                    <button
                      type="button"
                      onClick={handleAddProject}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#C88A4B] px-3.5 py-2 text-xs font-bold text-white hover:brightness-110"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Adicionar Obra</span>
                    </button>
                  </div>

                  {draft.projects.map((proj, idx) => (
                    <div
                      key={proj.id}
                      className="rounded-2xl border border-white/10 bg-[#150F0B]/70 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#E5B869]">
                          Obra #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveProject(proj.id)}
                          className="inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remover
                        </button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraft((prev) => ({
                              ...prev,
                              projects: prev.projects.map((p) =>
                                p.id === proj.id ? { ...p, title: val } : p
                              ),
                            }));
                          }}
                          placeholder="Título da obra"
                          className="rounded-lg border border-white/15 bg-[#1E1510] px-3 py-2 text-xs text-white"
                        />
                        <select
                          value={proj.category}
                          onChange={(e) => {
                            const val = e.target.value as ProjectItem['category'];
                            setDraft((prev) => ({
                              ...prev,
                              projects: prev.projects.map((p) =>
                                p.id === proj.id ? { ...p, category: val } : p
                              ),
                            }));
                          }}
                          className="rounded-lg border border-white/15 bg-[#1E1510] px-3 py-2 text-xs text-white"
                        >
                          <option value="Construção Civil">Construção Civil</option>
                          <option value="Remodelações">Remodelações</option>
                          <option value="Armazéns & Coberturas">Armazéns &amp; Coberturas</option>
                        </select>
                        <input
                          type="text"
                          value={proj.location}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraft((prev) => ({
                              ...prev,
                              projects: prev.projects.map((p) =>
                                p.id === proj.id ? { ...p, location: val } : p
                              ),
                            }));
                          }}
                          placeholder="Localização"
                          className="rounded-lg border border-white/15 bg-[#1E1510] px-3 py-2 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={proj.image}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraft((prev) => ({
                              ...prev,
                              projects: prev.projects.map((p) =>
                                p.id === proj.id ? { ...p, image: val } : p
                              ),
                            }));
                          }}
                          placeholder="Caminho da imagem (ex: ./images/obra1.jpg)"
                          className="rounded-lg border border-white/15 bg-[#1E1510] px-3 py-2 text-xs text-white"
                        />
                      </div>

                      <textarea
                        rows={2}
                        value={proj.summary}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraft((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id ? { ...p, summary: val } : p
                            ),
                          }));
                        }}
                        placeholder="Resumo da obra"
                        className="w-full rounded-lg border border-white/15 bg-[#1E1510] px-3 py-2 text-xs text-white"
                      />
                    </div>
                  ))}
                </div>
              )}

              {tab === 'export' && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-[#C88A4B]/30 bg-[#150F0B] p-5">
                    <h4 className="font-display text-sm font-bold text-[#E5B869]">
                      Como publicar alterações permanentes no servidor
                    </h4>
                    <ol className="mt-2.5 list-decimal pl-5 space-y-1.5 text-xs text-[#DECBB4]/85 leading-relaxed">
                      <li>
                        Clique em <strong>Guardar Pré-Visualização</strong> abaixo para testar as
                        alterações neste browser.
                      </li>
                      <li>
                        Quando estiver satisfeito, clique em{' '}
                        <strong>Descarregar siteData.ts</strong> (ou <strong>Copiar Código</strong>).
                      </li>
                      <li>
                        Substitua o ficheiro <code className="text-white">src/data/siteData.ts</code>{' '}
                        no projeto e execute <code className="text-white">npm run build</code>.
                      </li>
                    </ol>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleDownloadCode}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4A359] to-[#B57436] px-4 py-2.5 text-xs font-bold text-white hover:brightness-110"
                      >
                        <Download className="h-4 w-4" />
                        <span>Descarregar siteData.ts</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#1E1510] px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                      >
                        {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                        <span>{copied ? 'Copiado!' : 'Copiar Código'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#150F0B] px-6 py-4">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Repor Originais</span>
              </button>

              <div className="flex items-center gap-3">
                {savedToast && (
                  <span className="text-xs font-semibold text-emerald-400">
                    Alterações aplicadas!
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleSaveLive}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4A359] to-[#B57436] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110"
                >
                  <Save className="h-4 w-4" />
                  <span>Guardar Pré-Visualização</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
