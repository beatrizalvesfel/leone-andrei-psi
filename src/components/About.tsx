import { FadeIn } from './FadeIn'
import { Button } from './Button'
import { WHATSAPP_URL } from '../lib/constants'

export function About() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-cream py-20 md:py-28"
    >
      <img
        src="/assets/blob.svg"
        alt=""
        className="pointer-events-none absolute -left-[20%] top-0 hidden h-full w-auto max-w-none opacity-100 md:block"
        width={1331}
        height={1046}
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-[102px]">
        <FadeIn direction="left" className="flex flex-col gap-8">
          <h2 className="font-display text-[40px] leading-[0.96] md:text-[52px]">
            <span className="text-accent">Olá, eu sou o </span>
            Leone Andrei
          </h2>

          <div className="max-w-[613px] space-y-4 text-base font-light leading-[1.5] text-forest">
            <p>
              Sou psicólogo, graduado pela Universidade Veiga de Almeida (2025).
              Minha trajetória é marcada pelo interesse na Psicanálise, com
              experiência de estágio clínico-institucional no Serviço de
              Psicologia Aplicada da universidade, na equipe de Psicanálise,
              totalizando 560 horas de atividades supervisionadas.
            </p>
            <p>
              Atualmente, sou pós-graduando em Psicanálise, Filosofia e
              Sociedade e participo de projetos de pesquisa que investigam as
              relações entre subjetividade, sofrimento psíquico e questões
              contemporâneas.
            </p>
          </div>

          <Button href={WHATSAPP_URL} variant="dark" external className="w-fit">
            Agendar conversa
          </Button>
        </FadeIn>

        <FadeIn direction="right" delay={0.15} className="relative mx-auto w-full max-w-[500px]">
          <div className="portrait-frame absolute -inset-3 border border-accent" />
          <div className="portrait-frame relative overflow-hidden">
            <img
              src="/assets/portrait.webp"
              alt="Retrato de Leone Andrei"
              className="aspect-[499/582] w-full object-cover"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
