import { FadeIn } from './FadeIn'
import { Button } from './Button'
import { WHATSAPP_URL } from '../lib/constants'

export function About() {
  return (
    <section id="sobre" className="section-pad relative overflow-hidden bg-cream">
      <img
        src="/assets/blob.svg"
        alt=""
        className="pointer-events-none absolute -left-[20%] top-0 hidden h-full w-auto max-w-none opacity-90 md:block"
        width={1331}
        height={1046}
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-14 px-6 md:grid-cols-2 md:gap-20 md:px-[102px]">
        <FadeIn direction="left" className="flex flex-col items-center gap-7 text-center md:items-start md:text-left">
          <h2 className="font-display text-[40px] leading-[0.95] tracking-[-0.01em] md:text-[54px]">
            <span className="text-accent">Olá, eu sou o </span>
            Leone Andrei
          </h2>

          <div className="max-w-[613px] space-y-5 text-[15px] font-light leading-[1.7] text-forest/90 md:text-base">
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

        <FadeIn
          direction="right"
          delay={0.15}
          className="group relative mx-auto w-full max-w-[500px]"
        >
          <div className="portrait-frame absolute -inset-3 border border-accent/70 transition-colors duration-500 group-hover:border-accent" />
          <div className="portrait-frame relative overflow-hidden soft-shadow-lg">
            <img
              src="/assets/portrait.webp"
              alt="Retrato de Leone Andrei"
              className="img-zoom aspect-[499/582] w-full object-cover"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
