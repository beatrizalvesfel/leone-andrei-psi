import { motion } from 'framer-motion'
import { FadeIn } from './FadeIn'
import { TOPICS } from '../lib/constants'

export function Topics() {
  return (
    <section id="atuacao" className="section-pad bg-cream-light">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[102px]">
        <FadeIn>
          <h2 className="mx-auto max-w-[720px] text-center font-display text-[36px] leading-[0.95] tracking-[-0.01em] md:mx-0 md:text-left md:text-[50px]">
            <span className="text-accent">Temas que podemos</span> olhar juntos
          </h2>
        </FadeIn>

        <div className="mt-14 md:mt-20">
          {TOPICS.map((topic, index) => (
            <motion.div
              key={topic.number}
              className="topic-row group border-t border-forest/15 px-2 last:border-b md:px-4"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.65,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="grid items-center gap-4 py-8 transition-transform duration-500 group-hover:translate-x-1 md:grid-cols-[minmax(0,430px)_1fr] md:gap-16 md:py-10 lg:gap-[160px]">
                <div className="flex items-center gap-8 md:gap-16">
                  <span className="font-display text-lg text-accent/80 transition-colors duration-500 group-hover:text-accent md:text-xl">
                    {topic.number}
                  </span>
                  <h3 className="font-display text-[26px] leading-[0.96] text-forest md:w-[270px] md:text-[34px]">
                    {topic.title}
                  </h3>
                </div>
                <p className="max-w-[520px] text-[15px] font-light leading-[1.55] text-forest/75">
                  {topic.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
