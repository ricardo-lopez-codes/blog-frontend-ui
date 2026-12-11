import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { useBlogData } from './hooks/useBlogData'
import { PostDetailPage } from './pages/PostDetailPage'
import { PostListPage } from './pages/PostListPage'

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const {
    users,
    posts,
    comments,
    loading,
    error,
    simulateError,
    retry,
    toggleSimulateError,
    addComment,
  } = useBlogData()

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#0B0D10] text-[#E6E8EC]">
        <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <PostListPage
                  posts={posts}
                  users={users}
                  loading={loading}
                  error={error}
                  onRetry={retry}
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                />
              }
            />
            <Route
              path="/post/:id"
              element={
                <PostDetailPage
                  posts={posts}
                  users={users}
                  comments={comments}
                  loading={loading}
                  error={error}
                  onRetry={retry}
                  onAddComment={addComment}
                />
              }
            />
          </Routes>
        </main>

        <Footer
          simulateError={simulateError}
          onToggleSimulateError={toggleSimulateError}
        />
      </div>
    </BrowserRouter>
  )
}
