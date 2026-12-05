import { FadeIn } from './FadeIn'
import { HOW_IT_WORKS } from '../lib/constants'

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-cream py-20 md:py-24">
      <div className="mx-auto flex max-w-[579px] flex-col items-center gap-10 px-6">
        <FadeIn>
          <h2 className="text-center font-display text-[36px] leading-normal md:text-[46px]">
            <span className="text-accent">Como é fazer terapia</span> comigo?
          </h2>
        </FadeIn>

        <div className="relative w-full">
          <div className="absolute bottom-8 left-[26px] top-14 hidden w-px bg-forest/25 sm:block" />

          <div className="flex flex-col gap-10">
            {HOW_IT_WORKS.map((item, index) => (
              <FadeIn key={item.step} delay={index * 0.1} className="relative flex gap-5">
                <div className="relative z-10 flex size-[52px] shrink-0 items-center justify-center rounded-full border border-forest bg-cream">
                  <span className="font-display text-[22px] text-forest">
                    {item.step}
                  </span>
                </div>
                <div className="pt-2">
                  <h3 className="font-display text-[22px] text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-normal text-forest">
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
