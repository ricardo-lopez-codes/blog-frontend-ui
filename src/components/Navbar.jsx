import { Search, Terminal, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export function Navbar({ searchQuery, onSearchChange }) {
  const navigate = useNavigate()
  const location = useLocation()

  const handleInputChange = (event) => {
    const value = event.target.value
    onSearchChange(value)
    if (location.pathname !== '/') {
      navigate('/')
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[#232833] bg-[#0B0D10]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link
          to="/"
          className="group inline-flex items-center gap-2.5 self-start focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444] transition-colors group-hover:bg-[#EF4444] group-hover:text-white">
            <Terminal className="h-4 w-4" />
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold tracking-tight text-[#E6E8EC]">
              Obsidian<span className="text-[#EF4444]">.</span>
            </span>
            <span className="hidden font-mono text-xs text-[#949BA8] sm:inline">
              // engineering dispatch
            </span>
          </div>
        </Link>

        <div className="relative w-full sm:w-72 md:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#949BA8]" />
          <input
            type="search"
            value={searchQuery}
            onChange={handleInputChange}
            placeholder="Search articles..."
            aria-label="Search articles by title or excerpt"
            className="w-full rounded-lg border border-[#232833] bg-[#14171D] py-2 pl-9 pr-8 text-sm text-[#E6E8EC] placeholder-[#949BA8] transition-colors focus:border-[#EF4444] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#949BA8] hover:text-[#E6E8EC] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
