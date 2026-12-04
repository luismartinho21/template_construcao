import { useState, type FormEvent } from 'react';
import {
  Building2,
  Home,
  Warehouse,
  Sparkles,
  CheckCircle2,
  Send,
  MessageCircle,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

type WorkCategory = 'Residencial' | 'Comercial' | 'Armazém';
type WorkNature = 'Remodelação' | 'Construção';
type FinishTier = 'Standard' | 'Superior' | 'Premium';
type Urgency = 'Flexível' | 'Próximos 3 meses' | 'Urgente';

const FINISH_MULTIPLIER: Record<FinishTier, number> = {
  Standard: 1,
  Superior: 1.15,
  Premium: 1.32,
};

const QUICK_AREAS = [80, 150, 300, 800];

export function QuoteSimulator() {
  const { data } = useSiteData();
  const COMPANY_INFO = data.company;
  const BASE_RATE_PER_M2 = data.simulatorRates;

  const [workCategory, setWorkCategory] = useState<WorkCategory>('Residencial');
  const [workNature, setWorkNature] = useState<WorkNature>('Remodelação');
  const [areaM2, setAreaM2] = useState<number>(150);
  const [finishTier, setFinishTier] = useState<FinishTier>('Superior');
  const [urgency, setUrgency] = useState<Urgency>('Próximos 3 meses');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const safeArea = Math.max(20, Math.min(5000, areaM2 || 20));
  const [minRate, maxRate] = BASE_RATE_PER_M2[workCategory][workNature];
  const mult = FINISH_MULTIPLIER[finishTier];
  const minEstimate = Math.round(safeArea * minRate * mult);
  const maxEstimate = Math.round(safeArea * maxRate * mult);

  const formatEUR = (val: number) =>
    new Intl.NumberFormat('pt-PT', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(val);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
  };

  const summaryText = `Olá ${COMPANY_INFO.shortName}! Calculei uma estimativa no simulador online:\n- Tipo de espaço: ${workCategory}\n- Intervenção: ${workNature}\n- Área aproximada: ${safeArea} m²\n- Nível de acabamento: ${finishTier}\n- Prazo pretendido: ${urgency}\n- Estimativa indicativa: ${formatEUR(minEstimate)} – ${formatEUR(maxEstimate)}\n\nDados de contacto:\n- Nome: ${name}\n- Telefone: ${phone}\n- Email: ${email}`;

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Estimativa Online (${workCategory} • ${workNature} • ${safeArea}m²) - ${name}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const whatsappHref = `${COMPANY_INFO.whatsappBase}?text=${encodeURIComponent(summaryText)}`;

  return (
    <section id="simulador" className="bg-[#FFFAF7] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F5D5C6] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC4899]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#F97316]" />
            <span>Calculadora Instantânea de Obra</span>
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-[#18181B] sm:text-4xl">
            Estime o investimento do seu projeto em tempo real
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#52525B]">
            Ajuste a tipologia, a área e o nível de acabamento para ver imediatamente o intervalo de
            investimento indicativo.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Coluna Esquerda: Controlos Interativos */}
          <div className="lg:col-span-7 space-y-6 rounded-3xl border border-[#F5D5C6] bg-white p-6 sm:p-8 shadow-xl shadow-[#9A3412]/5">
            {/* 1. Tipo de Espaço */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#71717A] mb-3">
                1. Tipo de Espaço
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(
                  [
                    { id: 'Residencial', label: 'Residencial', icon: Home },
                    { id: 'Comercial', label: 'Comercial', icon: Building2 },
                    { id: 'Armazém', label: 'Armazém', icon: Warehouse },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const active = workCategory === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setWorkCategory(id)}
                      className={`flex flex-col items-center justify-center gap-2 rounded-2xl border p-4 text-xs sm:text-sm font-bold transition-all ${
                        active
                          ? 'border-[#F97316] bg-gradient-to-br from-[#FFF1E8] to-white text-[#18181B] shadow-md shadow-[#F97316]/10'
                          : 'border-[#F5DDD2] bg-[#FFFAF7] text-[#52525B] hover:border-[#F472B6]'
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${active ? 'text-[#F97316]' : 'text-[#A1A1AA]'}`} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Intervenção & Acabamento */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#71717A] mb-2.5">
                  2. Tipo de Intervenção
                </label>
                <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#FFFAF7] p-1.5 border border-[#F5DDD2]">
                  {(['Remodelação', 'Construção'] as const).map((nat) => {
                    const active = workNature === nat;
                    return (
                      <button
                        key={nat}
                        type="button"
                        onClick={() => setWorkNature(nat)}
                        className={`rounded-xl py-2.5 text-xs font-bold transition-all ${
                          active
                            ? 'bg-gradient-to-r from-[#F97316] to-[#EC4899] text-white shadow-sm'
                            : 'text-[#52525B] hover:text-[#18181B]'
                        }`}
                      >
                        {nat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#71717A] mb-2.5">
                  3. Nível de Acabamento
                </label>
                <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-[#FFFAF7] p-1.5 border border-[#F5DDD2]">
                  {(['Standard', 'Superior', 'Premium'] as const).map((tier) => {
                    const active = finishTier === tier;
                    return (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setFinishTier(tier)}
                        className={`rounded-xl py-2.5 text-xs font-bold transition-all ${
                          active
                            ? 'bg-[#18181B] text-white shadow-sm'
                            : 'text-[#52525B] hover:text-[#18181B]'
                        }`}
                      >
                        {tier}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3. Área com Slider */}
            <div className="rounded-2xl border border-[#F5DDD2] bg-[#FFFAF7] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                  4. Área Aproximada
                </label>
                <div className="flex items-center gap-1.5 rounded-xl border border-[#F5D5C6] bg-white px-3 py-1.5">
                  <input
                    type="number"
                    min={20}
                    max={5000}
                    value={areaM2}
                    onChange={(e) => setAreaM2(Number(e.target.value))}
                    className="w-20 text-right font-display text-base font-extrabold text-[#18181B] outline-none"
                  />
                  <span className="text-xs font-bold text-[#EC4899]">m²</span>
                </div>
              </div>

              <input
                type="range"
                min={20}
                max={1500}
                step={10}
                value={Math.min(1500, safeArea)}
                onChange={(e) => setAreaM2(Number(e.target.value))}
                className="w-full accent-[#F97316] cursor-pointer"
              />

              <div className="mt-3 flex flex-wrap gap-2">
                {QUICK_AREAS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAreaM2(val)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                      safeArea === val
                        ? 'bg-[#F97316] text-white'
                        : 'bg-white border border-[#F5DDD2] text-[#52525B] hover:border-[#EC4899]'
                    }`}
                  >
                    {val} m²
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Prazo */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#71717A] mb-2.5">
                5. Prazo Pretendido
              </label>
              <div className="grid gap-2 sm:grid-cols-3">
                {(['Flexível', 'Próximos 3 meses', 'Urgente'] as const).map((u) => {
                  const active = urgency === u;
                  return (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUrgency(u)}
                      className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all ${
                        active
                          ? 'border-[#EC4899] bg-[#FFF1E8] text-[#18181B]'
                          : 'border-[#F5DDD2] bg-white text-[#52525B] hover:border-[#F97316]'
                      }`}
                    >
                      {u}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Coluna Direita: Resultado em Tempo Real & Envio */}
          <div className="lg:col-span-5 rounded-3xl bg-[#18181B] p-6 sm:p-8 text-white shadow-2xl border border-[#F97316]/30">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F472B6]">
                <Sparkles className="h-3.5 w-3.5 text-[#F97316]" />
                <span>Estimativa em Tempo Real</span>
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/80">
                {safeArea} m²
              </span>
            </div>

            <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#F97316]/20 via-[#EC4899]/15 to-transparent border border-white/10 p-5">
              <div className="text-xs text-white/70">
                {workCategory} • {workNature} • Acabamento {finishTier}
              </div>
              <div className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {formatEUR(minEstimate)} – {formatEUR(maxEstimate)}
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-white/60">
                *Valor indicativo sujeito a confirmação após visita técnica e definição de materiais.
              </p>
            </div>

            {submitted ? (
              <div className="mt-6 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F97316]/20 text-[#F97316]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Simulação pronta, {name || 'Cliente'}!
                  </h3>
                  <p className="mt-1 text-xs text-white/70">
                    Envie agora o resumo diretamente para a nossa equipa técnica:
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={mailtoHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F97316] to-[#EC4899] px-5 py-3 text-sm font-bold text-white transition-all hover:brightness-110"
                  >
                    <Send className="h-4 w-4" />
                    <span>Enviar por Email</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-[#0B0C0E] transition-all hover:brightness-105"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enviar por WhatsApp</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/60 hover:text-[#F472B6] transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Alterar dados</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-white/75">
                  Receber Proposta Detalhada
                </div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="O seu nome"
                  className="w-full rounded-xl border border-white/15 bg-[#111113] px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#F97316]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Telefone / WhatsApp"
                  className="w-full rounded-xl border border-white/15 bg-[#111113] px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#F97316]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="E-mail"
                  className="w-full rounded-xl border border-white/15 bg-[#111113] px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#F97316]"
                />
                <button
                  type="submit"
                  className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#F97316] to-[#EC4899] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#F97316]/20 transition-all hover:brightness-110"
                >
                  Gerar Resumo &amp; Pedir Orçamento
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
