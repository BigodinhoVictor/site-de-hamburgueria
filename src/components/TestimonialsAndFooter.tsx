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
  { days: 'Terça a Quinta', hours: '18h00 — 23h30' },
  { days: 'Sexta e Sábado', hours: '12h00 — 01h00' },
  { days: 'Domingo', hours: '12h00 — 22h30' },
  { days: 'Segunda-feira', hours: 'Fechado para maturação e descanso' },
];

export function TestimonialsAndFooter({
  onOpenReservation,
}: TestimonialsAndFooterProps) {
  return (
    <>
      <section
        id="avaliacoes"
        className="relative z-20 py-24 md:py-36 bg-[#09090B] border-b border-white/[0.07]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <RevealOnScroll>
              <SectionIndex label="05 — DEPOIMENTOS" />
            </RevealOnScroll>
            <TextMaskReveal
              as="h2"
              lines={[
                <span key="t1">O que dizem sobre a</span>,
                <span key="t2">
                  <em className="italic font-normal text-[#E2C285]">
                    nossa mesa
                  </em>
                  .
                </span>,
              ]}
              className="font-serif font-medium text-3xl sm:text-4xl lg:text-[3.2rem] text-[#F5F5F5] leading-[1.05] tracking-[-0.02em]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((item, idx) => (
              <RevealOnScroll key={item.author} delay={idx * 90}>
                <RimGlowCard className="h-full rounded-sm bg-[#0F0F12] border border-white/10 p-8 sm:p-9 flex flex-col justify-between transition-colors duration-300 hover:border-[#C5A059]/45">
                  <blockquote className="h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <span
                          aria-hidden="true"
                          className="font-serif text-4xl leading-none text-[#C5A059]"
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
                              className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-[#F5F5F5]/90 leading-relaxed mb-8">
                        {item.quote}
                      </p>
                    </div>

                    <footer className="pt-5 border-t border-white/[0.07]">
                      <div className="font-serif text-xl font-medium text-[#E2C285]">
                        {item.author}
                      </div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[#666666] mt-1">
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
        className="relative z-20 py-24 md:py-36 bg-[#0F0F12] border-b border-white/[0.07]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <RevealOnScroll>
                <SectionIndex label="06 — UNIDADES & RESERVAS" />
              </RevealOnScroll>
              <TextMaskReveal
                as="h2"
                lines={[
                  <span key="u1">
                    Casa Matriz{' '}
                    <em className="italic font-normal text-[#E2C285]">
                      Jardins
                    </em>
                  </span>,
                  <span key="u2">&amp; Balcão Aberto.</span>,
                ]}
                className="font-serif font-medium text-3xl sm:text-4xl lg:text-[3.2rem] text-[#F5F5F5] leading-[1.05] tracking-[-0.02em] mb-6"
              />
              <RevealOnScroll delay={100}>
                <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed max-w-lg mb-9">
                  Salão com 48 lugares, balcão de frente para a parrilla e área
                  de retirada dedicada para pedidos agendados.
                </p>

                <div className="space-y-5 text-sm mb-9">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#F5F5F5]">
                        Alameda Lorena, 1420 — Jardins
                      </p>
                      <p className="text-[#A3A3A3]">
                        São Paulo, SP · CEP 01424-001 (Valet no local)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <a
                        href="tel:+5511998421420"
                        className="font-medium text-[#F5F5F5] hover:text-[#E2C285] transition-colors"
                      >
                        (11) 99842-1420
                      </a>
                      <p className="text-[#A3A3A3]">
                        Reservas, eventos fechados e atendimento direto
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
                    Fazer Reserva de Mesa
                  </LuxuryButton>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Alameda+Lorena+1420+Jardins+Sao+Paulo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-[11px] uppercase tracking-[0.2em] font-medium rounded-sm bg-white/[0.03] text-[#F5F5F5] border border-white/15 hover:border-[#C5A059]/60 hover:text-[#E2C285] transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0"
                  >
                    <MapPin
                      className="w-3.5 h-3.5 text-[#C5A059]"
                      aria-hidden="true"
                    />
                    <span>Abrir no Google Maps</span>
                  </a>
                </div>
              </RevealOnScroll>
            </div>

            <RevealOnScroll
              delay={120}
              className="lg:col-span-6 rounded-sm bg-[#09090B] border border-white/10 p-7 sm:p-10"
            >
              <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-white/[0.07]">
                <Clock className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E2C285]">
                  Horários de Funcionamento
                </h3>
              </div>

              <dl className="divide-y divide-white/[0.07]">
                {OPENING_HOURS.map((row) => (
                  <div
                    key={row.days}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                  >
                    <dt className="font-medium text-[#F5F5F5]">{row.days}</dt>
                    <dd className="text-[#A3A3A3] tabular-nums">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <footer className="relative z-20 bg-[#09090B] py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-[11px] uppercase tracking-[0.2em] text-[#666666]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-serif text-base font-medium tracking-[0.04em] text-[#F5F5F5]">
              BRASA &amp; GRÃO
            </span>
            <span aria-hidden="true">·</span>
            <span>Alta Gastronomia · Jardins, São Paulo</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[#A3A3A3]">
            <a
              href="#experiencia"
              className="hover:text-[#E2C285] transition-colors"
            >
              A Casa
            </a>
            <a
              href="#detalhes"
              className="hover:text-[#E2C285] transition-colors"
            >
              Detalhes
            </a>
            <a
              href="#cardapio"
              className="hover:text-[#E2C285] transition-colors"
            >
              Cardápio
            </a>
            <a
              href="#artesanal"
              className="hover:text-[#E2C285] transition-colors"
            >
              Artesanal
            </a>
            <a
              href="#avaliacoes"
              className="hover:text-[#E2C285] transition-colors"
            >
              Avaliações
            </a>
          </div>

          <span>
            © {new Date().getFullYear()} Brasa &amp; Grão Gastronomia Ltda.
          </span>
        </div>
      </footer>
    </>
  );
}
