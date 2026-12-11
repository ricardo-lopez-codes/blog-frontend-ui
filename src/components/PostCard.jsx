import { Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../utils/formatDate'
import { ImageWithFallback } from './ImageWithFallback'

export function PostCard({ post, author }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#232833] bg-[#14171D] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EF4444]/50 hover:shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
      <Link
        to={`/post/${post.slug}`}
        className="relative block h-48 overflow-hidden bg-[#1C2029]"
      >
        <ImageWithFallback
          src={post.coverImage}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14171D]/80 via-transparent to-transparent" />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#232833] bg-[#0B0D10] px-2 py-0.5 font-mono text-[11px] font-medium text-[#949BA8]"
            >
              #{tag}
            </span>
          ))}
        </div>

        <Link to={`/post/${post.slug}`} className="group/title block">
          <h2 className="text-lg font-semibold leading-snug text-[#E6E8EC] transition-colors group-hover/title:text-[#EF4444]">
            {post.title}
          </h2>
        </Link>

        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#949BA8]">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#232833] pt-4 text-xs text-[#949BA8]">
          <div className="flex items-center gap-2.5 min-w-0">
            <ImageWithFallback
              src={author?.avatar}
              alt={author?.name || 'Author'}
              className="h-7 w-7 shrink-0 rounded-full border border-[#232833] object-cover"
            />
            <span className="truncate font-medium text-[#E6E8EC]">
              {author?.name || 'Unknown Author'}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-3 font-mono text-[11px]">
            <span>{formatDate(post.publishedAt)}</span>
            <span className="inline-flex items-center gap-1 text-[#EF4444]">
              <Clock className="h-3 w-3" />
              {post.readTime}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
