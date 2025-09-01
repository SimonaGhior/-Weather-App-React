import { useState } from "react"
import "./SearchBar.css"

export default function SearchBar({
  onSearch = (location) => console.log(location),
  loading = false,
}) {
  const [location, setLocation] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!location.trim() || loading) return
    onSearch(location)
    setLocation("")
  }

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-wrapper">
          <div className="search-glow"></div>
          <div className="search-input-container">
            <div className="input-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Search for any city or location..."
                className="search-input"
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              disabled={loading || !location.trim()}
              className="search-button"
            >
              {loading ? (
                <>
                  <span className="loading-icon">⏳</span>
                  Searching...
                </>
              ) : (
                <>
                  <span className="button-icon">🚀</span>
                  Search
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
