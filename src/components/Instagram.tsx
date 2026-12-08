import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { FadeIn } from './FadeIn'
import { Button } from './Button'
import { useInstagramPosts } from '../hooks/useInstagramPosts'
import { FAKE_INSTAGRAM_POSTS } from '../lib/instagram-fakes'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../lib/constants'
import type { InstagramPost } from '../types/instagram'

function InstagramPostCard({
  post,
  index,
}: {
  post: InstagramPost
  index: number
}) {
  const captionPreview = post.caption
    ? post.caption.replace(/\s+/g, ' ').trim().slice(0, 90)
    : null

  return (
    <motion.a
      href={post.permalink}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-[36px] bg-white soft-shadow transition-shadow duration-500 hover:shadow-[0_28px_70px_rgba(46,63,49,0.12)] md:rounded-[44px]"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.75,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
    >
      <div className="flex items-center justify-between px-6 pb-4 pt-8">
        <div className="flex items-center gap-3">
          <img
            src="/assets/portrait.webp"
            alt=""
            className="size-[37px] rounded-full object-cover ring-1 ring-forest/10"
          />
          <span className="text-[13px] font-semibold tracking-[0.01em] text-forest">
            {post.username || INSTAGRAM_HANDLE}
          </span>
        </div>
        <MoreHorizontal className="size-5 text-forest/40" />
      </div>

      <div className="relative aspect-square overflow-hidden border-y border-cream bg-cream-light">
        <img
          src={post.mediaUrl}
          alt={captionPreview || `Publicação de @${INSTAGRAM_HANDLE}`}
          className="img-zoom size-full object-cover"
          loading="lazy"
        />
        {post.mediaType === 'VIDEO' && (
          <span className="absolute right-4 top-4 rounded-full bg-forest/70 px-3 py-1 text-[11px] font-medium text-cream-soft backdrop-blur-sm">
            Vídeo
          </span>
        )}
        {post.mediaType === 'CAROUSEL_ALBUM' && (
          <span className="absolute right-4 top-4 rounded-full bg-forest/70 px-3 py-1 text-[11px] font-medium text-cream-soft backdrop-blur-sm">
            Carrossel
          </span>
        )}
      </div>

      <div className="flex items-center justify-between px-7 py-5 text-forest">
        <div className="flex items-center gap-5">
          <Heart className="size-5 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
          <MessageCircle className="size-5" strokeWidth={1.5} />
          <Send className="size-5" strokeWidth={1.5} />
        </div>
        <Bookmark className="size-5" strokeWidth={1.5} />
      </div>

      <div className="px-7 pb-9">
        {captionPreview ? (
          <p className="line-clamp-2 text-[13px] leading-snug text-forest">
            <span className="font-semibold">
              {post.username || INSTAGRAM_HANDLE}
            </span>{' '}
            <span className="font-normal text-forest/70">{captionPreview}</span>
            {post.caption.length > 90 ? '…' : ''}
          </p>
        ) : (
          <p className="text-[13px] font-semibold text-forest">
            {post.username || INSTAGRAM_HANDLE}
          </p>
        )}
        {typeof post.commentsCount === 'number' && (
          <p className="mt-2 text-[12px] font-medium tracking-[0.01em] text-forest/45">
            Ver todos os {post.commentsCount} comentários
          </p>
        )}
      </div>
    </motion.a>
  )
}

export function Instagram() {
  const { posts, loading } = useInstagramPosts(3)
  const displayPosts = posts.length > 0 ? posts : FAKE_INSTAGRAM_POSTS

  return (
    <section id="instagram" className="section-pad bg-cream-light">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[102px]">
        <FadeIn className="mb-12 flex flex-col items-center gap-5 text-center md:mb-16 md:flex-row md:items-end md:justify-between md:text-left">
          <div>
            <h2 className="font-display text-[36px] leading-[1.05] tracking-[-0.01em] md:text-[50px]">
              <span className="text-accent">Me acompanhe</span> também no Instagram
            </h2>
          </div>
          <Button href={INSTAGRAM_URL} variant="link" external>
            @{INSTAGRAM_HANDLE}
            <span aria-hidden>→</span>
          </Button>
        </FadeIn>

        <div
          className={`grid gap-7 md:grid-cols-2 lg:grid-cols-3 ${
            loading && posts.length === 0 ? 'opacity-90' : ''
          }`}
        >
          {displayPosts.map((post, index) => (
            <InstagramPostCard key={post.id} post={post} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
