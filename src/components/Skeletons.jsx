export function PostListSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      aria-label="Loading posts"
      role="status"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-xl border border-[#232833] bg-[#14171D] animate-pulse"
        >
          <div className="h-48 w-full bg-[#1C2029]" />
          <div className="p-5 space-y-4">
            <div className="flex gap-2">
              <div className="h-5 w-16 rounded-md bg-[#1C2029]" />
              <div className="h-5 w-20 rounded-md bg-[#1C2029]" />
            </div>
            <div className="space-y-2">
              <div className="h-5 w-5/6 rounded bg-[#1C2029]" />
              <div className="h-5 w-2/3 rounded bg-[#1C2029]" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-full rounded bg-[#1C2029]" />
              <div className="h-4 w-4/5 rounded bg-[#1C2029]" />
            </div>
            <div className="flex items-center justify-between border-t border-[#232833] pt-4">
              <div className="flex items-center gap-2.5">
                <div className="h-7 w-7 rounded-full bg-[#1C2029]" />
                <div className="h-4 w-24 rounded bg-[#1C2029]" />
              </div>
              <div className="h-4 w-20 rounded bg-[#1C2029]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function PostDetailSkeleton() {
  return (
    <div
      className="mx-auto max-w-3xl space-y-8 animate-pulse"
      aria-label="Loading article"
      role="status"
    >
      <div className="h-4 w-32 rounded bg-[#1C2029]" />
      <div className="space-y-4">
        <div className="flex gap-2">
          <div className="h-6 w-20 rounded-md bg-[#1C2029]" />
          <div className="h-6 w-24 rounded-md bg-[#1C2029]" />
        </div>
        <div className="h-9 w-full rounded bg-[#1C2029]" />
        <div className="h-9 w-3/4 rounded bg-[#1C2029]" />
        <div className="flex items-center gap-3 pt-2">
          <div className="h-10 w-10 rounded-full bg-[#1C2029]" />
          <div className="space-y-2">
            <div className="h-4 w-32 rounded bg-[#1C2029]" />
            <div className="h-3 w-44 rounded bg-[#1C2029]" />
          </div>
        </div>
      </div>
      <div className="h-72 w-full rounded-xl bg-[#1C2029]" />
      <div className="space-y-3">
        <div className="h-4 w-full rounded bg-[#1C2029]" />
        <div className="h-4 w-full rounded bg-[#1C2029]" />
        <div className="h-4 w-5/6 rounded bg-[#1C2029]" />
        <div className="h-4 w-full rounded bg-[#1C2029]" />
        <div className="h-4 w-4/5 rounded bg-[#1C2029]" />
      </div>
    </div>
  )
}
