import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CommentSection } from '../components/CommentSection'
import { ErrorBanner } from '../components/ErrorBanner'
import { ImageWithFallback } from '../components/ImageWithFallback'
import { PostDetailSkeleton } from '../components/Skeletons'
import { formatDate } from '../utils/formatDate'

export function PostDetailPage({
  posts,
  users,
  comments,
  loading,
  error,
  onRetry,
  onAddComment,
}) {
  const { id } = useParams()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [id])

  const post = useMemo(
    () => posts.find((item) => item.slug === id || item.id === id),
    [posts, id]
  )

  const author = useMemo(() => {
    if (!post) return null
    return users.find((user) => user.id === post.authorId) || null
  }, [users, post])

  const postComments = useMemo(() => {
    if (!post) return []
    return comments.filter((comment) => comment.postId === post.id)
  }, [comments, post])

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {loading && <PostDetailSkeleton />}

      {!loading && error && <ErrorBanner message={error} onRetry={onRetry} />}

      {!loading && !error && !post && (
        <div className="my-12 rounded-xl border border-[#232833] bg-[#14171D] p-10 text-center">
          <h1 className="text-2xl font-bold text-[#E6E8EC]">
            Article not found
          </h1>
          <p className="mt-2 text-sm text-[#949BA8]">
            The article you are looking for does not exist or may have moved.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#EF4444] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#DC2626]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all posts
          </Link>
        </div>
      )}

      {!loading && !error && post && (
        <article className="mx-auto max-w-3xl">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 font-mono text-xs font-medium text-[#949BA8] transition-colors hover:text-[#EF4444]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to all posts
          </Link>

          <header className="mt-6 space-y-5">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#232833] bg-[#14171D] px-2.5 py-1 font-mono text-xs font-medium text-[#EF4444]"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#E6E8EC] sm:text-4xl">
              {post.title}
            </h1>

            <p className="text-lg leading-relaxed text-[#949BA8]">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#232833] py-4">
              <div className="flex items-center gap-3">
                <ImageWithFallback
                  src={author?.avatar}
                  alt={author?.name || 'Author'}
                  className="h-10 w-10 rounded-full border border-[#232833] object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-[#E6E8EC]">
                    {author?.name || 'Unknown Author'}
                  </p>
                  {author?.role && (
                    <p className="text-xs text-[#949BA8]">{author.role}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 font-mono text-xs text-[#949BA8]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#EF4444]" />
                  {formatDate(post.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#EF4444]" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </header>

          <div className="my-8 overflow-hidden rounded-xl border border-[#232833] bg-[#14171D]">
            <ImageWithFallback
              src={post.coverImage}
              alt={post.title}
              className="max-h-[420px] w-full object-cover"
            />
          </div>

          <div className="space-y-6 text-base leading-8 text-[#E6E8EC]/90">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <CommentSection
            postId={post.id}
            comments={postComments}
            onAddComment={onAddComment}
          />
        </article>
      )}
    </div>
  )
}
