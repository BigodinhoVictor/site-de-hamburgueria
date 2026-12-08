import { Clock, MapPin, Phone, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/menuData';
import {
  LuxuryButton,
  RevealOnScroll,
  RimGlowCard,
  SectionIndex,
  TextMaskReveal,
} from './RevealOnScroll';

interface TestimonialsAndFooterProps {
  onOpenReservation: () => void;
}

const OPENING_HOURS = [
  { days: 'Terça a Quinta', hours: '09h00 — 20h00' },
  { days: 'Sexta e Sábado', hours: '08h30 — 20h30' },
  { days: 'Domingo', hours: '10h00 — 17h00' },
  { days: 'Segunda-feira', hours: 'Higienização completa e descanso do ateliê' },
];

export function TestimonialsAndFooter({
  onOpenReservation,
}: TestimonialsAndFooterProps) {
  return (
    <>
      <section
        id="avaliacoes"
        className="relative z-20 py-24 md:py-36 bg-white border-b border-slate-900/[0.08]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <RevealOnScroll>
              <SectionIndex label="05 — DEPOIMENTOS" />
            </RevealOnScroll>
            <TextMaskReveal
              as="h2"
              lines={[
                <span key="t1">O que dizem os</span>,
                <span key="t2">
                  <em className="italic font-normal text-[#0284C7]">
                    tutores da casa
                  </em>
                  .
                </span>,
              ]}
              className="font-serif font-medium text-3xl sm:text-4xl lg:text-[3.2rem] text-[#0F172A] leading-[1.05] tracking-[-0.02em]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((item, idx) => (
              <RevealOnScroll key={item.author} delay={idx * 90}>
                <RimGlowCard className="h-full rounded-sm bg-[#F6F8FC] border border-slate-900/10 p-8 sm:p-9 flex flex-col justify-between transition-colors duration-300 hover:border-[#0284C7]/45">
                  <blockquote className="h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <span
                          aria-hidden="true"
                          className="font-serif text-4xl leading-none text-[#0284C7]"
                        >
                          “
                        </span>
                        <div
                          className="flex items-center gap-1"
                          aria-label="Avaliação 5 de 5 estrelas"
                        >
                          {[0, 1, 2, 3, 4].map((starIdx) => (
                            <Star
                              key={starIdx}
                              className="w-3.5 h-3.5 fill-[#0284C7] text-[#0284C7]"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-[#334155] leading-relaxed mb-8">
                        {item.quote}
                      </p>
                    </div>

                    <footer className="pt-5 border-t border-slate-900/[0.08]">
                      <div className="font-serif text-xl font-medium text-[#0284C7]">
                        {item.author}
                      </div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[#64748B] mt-1">
                        {item.source}
                      </div>
                    </footer>
                  </blockquote>
                </RimGlowCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section
        id="unidades"
        className="relative z-20 py-24 md:py-36 bg-[#F6F8FC] border-b border-slate-900/[0.08]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <RevealOnScroll>
                <SectionIndex label="06 — UNIDADE & AGENDAMENTOS" />
              </RevealOnScroll>
              <TextMaskReveal
                as="h2"
                lines={[
                  <span key="u1">
                    Ateliê Matriz{' '}
                    <em className="italic font-normal text-[#0284C7]">
                      Jardins
                    </em>
                  </span>,
                  <span key="u2">&amp; Boutique Pet.</span>,
                ]}
                className="font-serif font-medium text-3xl sm:text-4xl lg:text-[3.2rem] text-[#0F172A] leading-[1.05] tracking-[-0.02em] mb-6"
              />
              <RevealOnScroll delay={100}>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-lg mb-9">
                  Cabines acústicas livres de gaiolas, consultório silencioso,
                  boutique em couro e área exclusiva de retirada rápida para
                  enxoval e dietas naturais.
                </p>

                <div className="space-y-5 text-sm mb-9">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="w-4 h-4 text-[#0284C7] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#0F172A]">
                        Alameda Lorena, 1420 — Jardins
                      </p>
                      <p className="text-[#475569]">
                        São Paulo, SP · CEP 01424-001 (Estacionamento coberto)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="w-4 h-4 text-[#0284C7] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <a
                        href="tel:+5511998421420"
                        className="font-medium text-[#0F172A] hover:text-[#0284C7] transition-colors"
                      >
                        (11) 99842-1420
                      </a>
                      <p className="text-[#475569]">
                        Agendamentos de spa, consultas vet e leva &amp; traz
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <LuxuryButton
                    variant="primary"
                    size="md"
                    onClick={onOpenReservation}
                  >
                    Agendar Banho ou Consulta
                  </LuxuryButton>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Alameda+Lorena+1420+Jardins+Sao+Paulo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-[11px] uppercase tracking-[0.2em] font-medium rounded-sm bg-white text-[#0F172A] border border-slate-900/15 hover:border-[#0284C7]/60 hover:text-[#0284C7] transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0"
                  >
                    <MapPin
                      className="w-3.5 h-3.5 text-[#0284C7]"
                      aria-hidden="true"
                    />
                    <span>Abrir no Google Maps</span>
                  </a>
                </div>
              </RevealOnScroll>
            </div>

            <RevealOnScroll
              delay={120}
              className="lg:col-span-6 rounded-sm bg-white border border-slate-900/10 p-7 sm:p-10 shadow-[0_14px_40px_rgba(15,23,42,0.04)]"
            >
              <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-slate-900/[0.08]">
                <Clock className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#0284C7]">
                  Horários de Funcionamento
                </h3>
              </div>

              <dl className="divide-y divide-slate-900/[0.08]">
                {OPENING_HOURS.map((row) => (
                  <div
                    key={row.days}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                  >
                    <dt className="font-medium text-[#0F172A]">{row.days}</dt>
                    <dd className="text-[#475569] tabular-nums">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <footer className="relative z-20 bg-white py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-[11px] uppercase tracking-[0.2em] text-[#64748B]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-serif text-base font-semibold tracking-[0.04em] text-[#0F172A]">
              ATELIER PAW
            </span>
            <span aria-hidden="true">·</span>
            <span>Pet Boutique &amp; Spa · Jardins, São Paulo</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[#475569]">
            <a
              href="#experiencia"
              className="hover:text-[#0284C7] transition-colors"
            >
              O Ateliê
            </a>
            <a
              href="#detalhes"
              className="hover:text-[#0284C7] transition-colors"
            >
              Essenciais
            </a>
            <a
              href="#cardapio"
              className="hover:text-[#0284C7] transition-colors"
            >
              Serviços
            </a>
            <a
              href="#artesanal"
              className="hover:text-[#0284C7] transition-colors"
            >
              Método
            </a>
            <a
              href="#avaliacoes"
              className="hover:text-[#0284C7] transition-colors"
            >
              Avaliações
            </a>
          </div>

          <span>
            © {new Date().getFullYear()} Atelier Paw Cuidados Pet Ltda.
          </span>
        </div>
      </footer>
    </>
  );
}
