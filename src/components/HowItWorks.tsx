import { FadeIn } from './FadeIn'
import { HOW_IT_WORKS } from '../lib/constants'

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section-pad bg-cream">
      <div className="mx-auto flex max-w-[640px] flex-col items-center gap-12 px-6">
        <FadeIn className="text-center">
          <h2 className="font-display text-[36px] leading-[1.05] tracking-[-0.01em] md:text-[50px]">
            <span className="text-accent">Como é fazer terapia</span> comigo?
          </h2>
        </FadeIn>

        <div className="relative w-full">
          <div className="absolute bottom-10 left-[26px] top-12 hidden w-px bg-gradient-to-b from-forest/30 via-accent/50 to-forest/10 sm:block" />

          <div className="flex flex-col gap-12">
            {HOW_IT_WORKS.map((item, index) => (
              <FadeIn
                key={item.step}
                delay={index * 0.12}
                className="relative flex gap-6"
              >
                <div className="relative z-10 flex size-[52px] shrink-0 items-center justify-center rounded-full border border-forest/25 bg-cream-soft/80 shadow-[0_8px_24px_rgba(46,63,49,0.06)] backdrop-blur-sm">
                  <span className="font-display text-[22px] text-forest">
                    {item.step}
                  </span>
                </div>
                <div className="pt-2">
                  <h3 className="font-display text-[22px] tracking-[-0.01em] text-forest md:text-[24px]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-[1.65] text-forest/75 md:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
