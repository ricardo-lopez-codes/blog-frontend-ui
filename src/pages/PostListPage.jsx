import { FileSearch } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ErrorBanner } from '../components/ErrorBanner'
import { PostCard } from '../components/PostCard'
import { PostListSkeleton } from '../components/Skeletons'

export function PostListPage({
  posts,
  users,
  loading,
  error,
  onRetry,
  searchQuery,
  onClearSearch,
}) {
  const [selectedTag, setSelectedTag] = useState('All')

  const usersById = useMemo(() => {
    const map = new Map()
    users.forEach((user) => map.set(user.id, user))
    return map
  }, [users])

  const allTags = useMemo(() => {
    const tagSet = new Set()
    posts.forEach((post) => {
      post.tags.forEach((tag) => tagSet.add(tag))
    })
    return ['All', ...Array.from(tagSet).sort()]
  }, [posts])

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return posts.filter((post) => {
      const matchesTag =
        selectedTag === 'All' || post.tags.includes(selectedTag)
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query)
      return matchesTag && matchesQuery
    })
  }, [posts, selectedTag, searchQuery])

  const handleClearFilters = () => {
    setSelectedTag('All')
    onClearSearch()
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <section className="mb-10 space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-[#EF4444]">
          Latest Articles
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#E6E8EC] sm:text-4xl">
          Systems, Frontend &amp; Architecture
        </h1>
        <p className="max-w-2xl text-base text-[#949BA8]">
          Deep dives into distributed systems, rendering performance, edge
          security, and resilient software design.
        </p>
      </section>

      {loading && <PostListSkeleton />}

      {!loading && error && <ErrorBanner message={error} onRetry={onRetry} />}

      {!loading && !error && (
        <>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter posts by tag"
            >
              {allTags.map((tag) => {
                const isActive = selectedTag === tag
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag(tag)}
                    aria-pressed={isActive}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#EF4444] bg-[#EF4444] text-white'
                        : 'border-[#232833] bg-[#14171D] text-[#949BA8] hover:border-[#363D4D] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {tag === 'All' ? 'All' : `#${tag}`}
                  </button>
                )
              })}
            </div>

            <span className="font-mono text-xs text-[#949BA8]">
              {filteredPosts.length}{' '}
              {filteredPosts.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="my-12 rounded-xl border border-dashed border-[#232833] bg-[#14171D]/60 px-6 py-16 text-center">
              <FileSearch className="mx-auto h-10 w-10 text-[#949BA8]" />
              <h2 className="mt-4 text-lg font-semibold text-[#E6E8EC]">
                No matching articles found
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#949BA8]">
                No posts matched your current search or tag filter. Try
                broadening your query or resetting filters.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-6 rounded-lg border border-[#232833] bg-[#0B0D10] px-4 py-2 text-sm font-medium text-[#E6E8EC] transition-colors hover:border-[#EF4444] hover:text-[#EF4444] cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  author={usersById.get(post.authorId)}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
