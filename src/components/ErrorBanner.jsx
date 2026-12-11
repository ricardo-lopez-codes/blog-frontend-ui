import { AlertTriangle, RotateCcw } from 'lucide-react'

export function ErrorBanner({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="mx-auto my-12 max-w-xl rounded-xl border border-[#EF4444]/40 bg-[#14171D] p-6 shadow-lg"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EF4444]/15 text-[#EF4444]">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div className="flex-1 space-y-3">
          <div>
            <h2 className="text-base font-semibold text-[#E6E8EC]">
              Failed to load articles
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#949BA8]">
              {message || 'Something went wrong while fetching the blog data.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-lg bg-[#EF4444] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#EF4444]/50 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Retry
          </button>
        </div>
      </div>
    </div>
  )
}
