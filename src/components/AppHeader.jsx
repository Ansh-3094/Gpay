import { Moon, Search, Sun } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../hooks/useApp'

export default function AppHeader() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { theme, toggleTheme } = useApp()

  function submitSearch(event) {
    event.preventDefault()
    navigate(`/pay?query=${encodeURIComponent(query)}`)
  }

  return (
    <header className="app-header">
      <form className="search-field" onSubmit={submitSearch}>
        <Search size={19} aria-hidden="true" />
        <input
          aria-label="Search people and merchants"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Pay friends and merchants"
          value={query}
        />
      </form>
      <button
        aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
        className="icon-button theme-toggle"
        onClick={toggleTheme}
        type="button"
      >
        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
      </button>
      <button
        aria-label="Open profile"
        className="avatar-button"
        onClick={() => navigate('/profile')}
        type="button"
      >
        <span className="header-profile-initial">A</span>
      </button>
    </header>
  )
}
