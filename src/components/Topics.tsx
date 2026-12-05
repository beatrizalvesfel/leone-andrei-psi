import { motion } from 'framer-motion'
import { FadeIn } from './FadeIn'
import { TOPICS } from '../lib/constants'

export function Topics() {
  return (
    <section id="atuacao" className="bg-cream-light py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[102px]">
        <FadeIn>
          <h2 className="font-display text-[36px] leading-[0.96] md:text-[46px]">
            <span className="text-accent">Temas que podemos</span> olhar juntos
          </h2>
        </FadeIn>

        <div className="mt-12 md:mt-16">
          {TOPICS.map((topic, index) => (
            <motion.div
              key={topic.number}
              className="group border-t border-forest/20 py-7 last:border-b md:py-9"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="grid items-center gap-4 transition-transform duration-500 group-hover:translate-x-1 md:grid-cols-[minmax(0,430px)_1fr] md:gap-16 lg:gap-[202px]">
                <div className="flex items-center gap-10 md:gap-[140px]">
                  <span className="font-display text-xl text-accent">
                    {topic.number}
                  </span>
                  <h3 className="font-display text-[26px] leading-[0.96] text-forest md:w-[270px] md:text-[32px]">
                    {topic.title}
                  </h3>
                </div>
                <p className="text-[15px] font-light leading-[0.96] text-forest md:max-w-[493px]">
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
