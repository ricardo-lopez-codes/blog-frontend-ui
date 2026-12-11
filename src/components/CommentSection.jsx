import { MessageSquare, Send } from 'lucide-react'
import { useState } from 'react'
import { formatDateTime } from '../utils/formatDate'

export function CommentSection({ postId, comments, onAddComment }) {
  const [authorName, setAuthorName] = useState('')
  const [text, setText] = useState('')
  const [formError, setFormError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!authorName.trim() || !text.trim()) {
      setFormError('Please enter both your name and a comment.')
      return
    }
    onAddComment(postId, authorName, text)
    setAuthorName('')
    setText('')
    setFormError('')
  }

  return (
    <section
      aria-labelledby="comments-heading"
      className="mt-14 border-t border-[#232833] pt-10"
    >
      <div className="mb-6 flex items-center gap-2.5">
        <MessageSquare className="h-5 w-5 text-[#EF4444]" />
        <h2
          id="comments-heading"
          className="text-xl font-semibold text-[#E6E8EC]"
        >
          Discussion
        </h2>
        <span className="rounded-full border border-[#232833] bg-[#14171D] px-2.5 py-0.5 font-mono text-xs text-[#949BA8]">
          {comments.length}
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mb-8 rounded-xl border border-[#232833] bg-[#14171D] p-5 space-y-4"
      >
        <div>
          <label
            htmlFor="comment-author"
            className="mb-1.5 block font-mono text-xs font-medium text-[#949BA8]"
          >
            Your Name
          </label>
          <input
            id="comment-author"
            type="text"
            value={authorName}
            onChange={(e) => {
              setAuthorName(e.target.value)
              if (formError) setFormError('')
            }}
            placeholder="e.g. Alex Rivera"
            className="w-full rounded-lg border border-[#232833] bg-[#0B0D10] px-3.5 py-2 text-sm text-[#E6E8EC] placeholder-[#949BA8]/60 focus:border-[#EF4444] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="comment-text"
            className="mb-1.5 block font-mono text-xs font-medium text-[#949BA8]"
          >
            Comment
          </label>
          <textarea
            id="comment-text"
            rows={3}
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              if (formError) setFormError('')
            }}
            placeholder="Share your thoughts or engineering notes..."
            className="w-full resize-y rounded-lg border border-[#232833] bg-[#0B0D10] px-3.5 py-2.5 text-sm text-[#E6E8EC] placeholder-[#949BA8]/60 focus:border-[#EF4444] focus:outline-none"
          />
        </div>

        {formError && (
          <p className="text-xs font-medium text-[#EF4444]" role="alert">
            {formError}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-[#EF4444] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#EF4444]/50 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            Post Comment
          </button>
        </div>
      </form>

      {comments.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#232833] bg-[#14171D]/50 p-8 text-center">
          <p className="text-sm text-[#949BA8]">
            No comments yet. Start the discussion above.
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {comments.map((comment) => (
            <li
              key={comment.id}
              className="rounded-xl border border-[#232833] bg-[#14171D] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EF4444]/15 font-mono text-xs font-semibold text-[#EF4444]">
                    {comment.authorName.charAt(0).toUpperCase()}
                  </span>
                  <span className="text-sm font-semibold text-[#E6E8EC]">
                    {comment.authorName}
                  </span>
                </div>
                <time
                  dateTime={comment.createdAt}
                  className="font-mono text-xs text-[#949BA8]"
                >
                  {formatDateTime(comment.createdAt)}
                </time>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#E6E8EC]/90">
                {comment.text}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
