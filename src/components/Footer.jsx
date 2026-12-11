import { Bug } from 'lucide-react'

export function Footer({ simulateError, onToggleSimulateError }) {
  return (
    <footer className="mt-auto border-t border-[#232833] bg-[#0B0D10]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-[#949BA8] sm:flex-row sm:px-6">
        <p className="font-mono">
          Obsidian Dispatch &middot; React + Vite + Tailwind CSS
        </p>

        <button
          type="button"
          onClick={onToggleSimulateError}
          className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
            simulateError
              ? 'border-[#EF4444]/60 bg-[#EF4444]/15 text-[#EF4444]'
              : 'border-[#232833] bg-[#14171D] text-[#949BA8] hover:border-[#363D4D] hover:text-[#E6E8EC]'
          }`}
          title="Toggle simulated fetch error to preview the Error UI state"
        >
          <Bug className="h-3.5 w-3.5" />
          <span>Dev: Simulate Error {simulateError ? 'ON' : 'OFF'}</span>
        </button>
      </div>
    </footer>
  )
}
