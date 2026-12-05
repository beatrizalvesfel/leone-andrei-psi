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
      className="block overflow-hidden rounded-[53px] bg-white shadow-[0px_3px_36px_3px_rgba(99,99,99,0.12)]"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
    >
      <div className="flex items-center justify-between px-6 pb-4 pt-10">
        <div className="flex items-center gap-3">
          <img
            src="/assets/portrait.webp"
            alt=""
            className="size-[37px] rounded-full object-cover"
          />
          <span className="text-[13px] font-semibold text-black">
            {post.username || INSTAGRAM_HANDLE}
          </span>
        </div>
        <MoreHorizontal className="size-5 text-black/70" />
      </div>

      <div className="relative aspect-square overflow-hidden border-y border-[#dcdcdc] bg-cream-light">
        <img
          src={post.mediaUrl}
          alt={captionPreview || `Publicação de @${INSTAGRAM_HANDLE}`}
          className="size-full object-cover transition-transform duration-700 hover:scale-105"
          loading="lazy"
        />
        {post.mediaType === 'VIDEO' && (
          <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white">
            Vídeo
          </span>
        )}
        {post.mediaType === 'CAROUSEL_ALBUM' && (
          <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white">
            Carrossel
          </span>
        )}
      </div>

      <div className="flex items-center justify-between px-7 py-5 text-black">
        <div className="flex items-center gap-5">
          <Heart className="size-6" strokeWidth={1.6} />
          <MessageCircle className="size-6" strokeWidth={1.6} />
          <Send className="size-6" strokeWidth={1.6} />
        </div>
        <Bookmark className="size-6" strokeWidth={1.6} />
      </div>

      <div className="px-7 pb-10">
        {captionPreview ? (
          <p className="line-clamp-2 text-[13px] leading-snug text-black">
            <span className="font-semibold">
              {post.username || INSTAGRAM_HANDLE}
            </span>{' '}
            <span className="font-normal text-black/80">{captionPreview}</span>
            {post.caption.length > 90 ? '…' : ''}
          </p>
        ) : (
          <p className="text-[13px] font-semibold text-black">
            {post.username || INSTAGRAM_HANDLE}
          </p>
        )}
        {typeof post.commentsCount === 'number' && (
          <p className="mt-2 text-[13px] font-semibold text-[#808080]">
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
    <section id="instagram" className="bg-cream-light py-20 md:py-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[102px]">
        <FadeIn className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-center md:justify-between">
          <h2 className="font-display text-[36px] leading-normal md:text-[46px]">
            <span className="text-accent">Me acompanhe</span> também no Instagram
          </h2>
          <Button href={INSTAGRAM_URL} variant="link" external>
            @{INSTAGRAM_HANDLE}
            <span aria-hidden>→</span>
          </Button>
        </FadeIn>

        <div
          className={`grid gap-8 md:grid-cols-2 lg:grid-cols-3 ${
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
