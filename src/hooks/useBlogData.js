import { useCallback, useEffect, useState } from 'react'

const SIMULATED_DELAY_MS = 400

function hasErrorQueryParam() {
  if (typeof window === 'undefined') return false
  return new URLSearchParams(window.location.search).get('error') === 'true'
}

export function useBlogData() {
  const [users, setUsers] = useState([])
  const [posts, setPosts] = useState([])
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [simulateError, setSimulateError] = useState(() => hasErrorQueryParam())
  const [fetchVersion, setFetchVersion] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function loadBlogData() {
      try {
        await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS))
        if (cancelled) return

        if (simulateError) {
          throw new Error(
            'Unable to reach the blog feed service. Simulated network failure is active.'
          )
        }

        const response = await fetch('/data/blogData.json')
        if (!response.ok) {
          throw new Error(`Failed to load blog data (HTTP ${response.status})`)
        }

        const data = await response.json()
        if (cancelled) return

        setUsers(Array.isArray(data.users) ? data.users : [])
        setPosts(Array.isArray(data.posts) ? data.posts : [])
        setComments(Array.isArray(data.comments) ? data.comments : [])
        setError(null)
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'An unexpected error occurred.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadBlogData()

    return () => {
      cancelled = true
    }
  }, [simulateError, fetchVersion])

  const retry = useCallback(() => {
    if (hasErrorQueryParam()) {
      const url = new URL(window.location.href)
      url.searchParams.delete('error')
      window.history.replaceState({}, '', url.toString())
    }
    setLoading(true)
    setError(null)
    setSimulateError(false)
    setFetchVersion((prev) => prev + 1)
  }, [])

  const toggleSimulateError = useCallback(() => {
    setLoading(true)
    setError(null)
    setSimulateError((prev) => !prev)
  }, [])

  const addComment = useCallback((postId, authorName, text) => {
    const newComment = {
      id: `c-${Date.now()}`,
      postId,
      authorName: authorName.trim(),
      text: text.trim(),
      createdAt: new Date().toISOString(),
    }
    setComments((prev) => [...prev, newComment])
  }, [])

  return {
    users,
    posts,
    comments,
    loading,
    error,
    simulateError,
    retry,
    toggleSimulateError,
    addComment,
  }
}
