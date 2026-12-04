import { Building2, Compass, HardHat, Award } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';

export function ProcessAndAbout() {
  const { data } = useSiteData();
  const COMPANY_INFO = data.company;
  return (
    <>
      {/* Process */}
      <section id="processo" className="bg-[#FFFAF7] py-20 sm:py-28 border-t border-[#F5D5C6]/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#F97316]">
              Como Trabalhamos
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
              Do projeto à entrega, sem surpresas
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-[#F5D5C6] bg-[#FFFFFF] p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-[#F97316]"
              >
                <span className="font-display text-4xl font-extrabold text-[#FB923C]/45">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#18181B]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="sobre" className="bg-[#FFF1E8] py-20 sm:py-28 border-t border-[#F5D5C6]/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="./images/service-renovation.jpg"
                  alt="Remodelação interior Grupo B.M.A & Filhos"
                  className="h-64 w-full rounded-3xl border border-[#F5D5C6] object-cover shadow-md sm:h-80"
                />
                <img
                  src="./images/project-pavilion.jpg"
                  alt="Armazém construído pelo Grupo B.M.A & Filhos"
                  className="mt-8 h-64 w-full rounded-3xl border border-[#F5D5C6] object-cover shadow-md sm:h-80"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EA580C]">
                Sobre {COMPANY_INFO.shortName}
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
                Mais de duas décadas a construir confiança de Norte a Sul.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#3F3F46] sm:text-lg">
                Com sede em Lisboa e atuação em todo o território nacional, a{' '}
                <strong className="text-[#18181B]">{COMPANY_INFO.name}</strong> soma mais de 20
                anos de experiência, mais de 1000 projetos concluídos e uma equipa com mais de 20
                profissionais dedicados.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#52525B]">
                Da construção civil e remodelações interiores e exteriores à reabilitação de
                imóveis, armazéns e apoio de obra com materiais e execução, garantimos rigor
                técnico em cada detalhe.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-5">
                <div className="flex items-start gap-3">
                  <Compass className="h-5 w-5 shrink-0 text-[#F97316] mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#18181B]">
                      Projeto &amp; Execução
                    </h4>
                    <p className="mt-0.5 text-xs text-[#71717A]">Acompanhamento completo</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <HardHat className="h-5 w-5 shrink-0 text-[#F97316] mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#18181B]">
                      Apoio de Obra &amp; Materiais
                    </h4>
                    <p className="mt-0.5 text-xs text-[#71717A]">Equipa própria qualificada</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 shrink-0 text-[#F97316] mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#18181B]">
                      Norte a Sul do País
                    </h4>
                    <p className="mt-0.5 text-xs text-[#71717A]">Sede em Lisboa</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="h-5 w-5 shrink-0 text-[#F97316] mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#18181B]">
                      1000+ Obras Entregues
                    </h4>
                    <p className="mt-0.5 text-xs text-[#71717A]">Qualidade comprovada</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
