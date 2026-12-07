import { useEffect, useRef, useState } from 'react'
import './App.css'
import AboutPage from './pages/AboutPage.jsx'
import NotesPage from './pages/NotesPage.jsx'
import PracticalsPage from './pages/PracticalsPage.jsx'
import PyqsPage from './pages/PyqsPage.jsx'
import ResultsPage from './pages/ResultsPage.jsx'
import SyllabusPage from './pages/SyllabusPage.jsx'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Syllabus', href: '/syllabus' },
  { label: 'PYQs', href: '/pyqs' },
  { label: 'Notes', href: '/notes' },
  { label: 'Practicals', href: '/practicals' },
  { label: 'Results', href: '/results' },
  { label: 'About', href: '/about' },
]

const resources = [
  {
    id: 'syllabus',
    title: 'Syllabus',
    description: 'Find course outlines and semester-wise subject details.',
    icon: (
      <>
        <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" />
        <path d="M14 3.75v4h4M9 12h6M9 15.5h6" />
      </>
    ),
  },
  {
    id: 'pyqs',
    title: 'Previous Year Questions',
    description: 'Prepare with question papers from previous years.',
    icon: (
      <>
        <path d="M5 5.5h14M5 10h14M5 14.5h8" />
        <path d="M17 14v6m-3-3h6" />
      </>
    ),
  },
  {
    id: 'notes',
    title: 'Notes',
    description: 'Browse study notes to support your coursework.',
    icon: (
      <>
        <path d="M6 4.5h12a1 1 0 0 1 1 1v13H7a2 2 0 0 1-2-2v-11a1 1 0 0 1 1-1Z" />
        <path d="M8 8h7M8 11.5h7M8 15h4" />
      </>
    ),
  },
  {
    id: 'practicals',
    title: 'Practicals',
    description: 'Keep practical files and lab resources close at hand.',
    icon: (
      <>
        <path d="M9 4.5h6M10 4.5v5l-4.5 7.7A1.5 1.5 0 0 0 6.8 19.5h10.4a1.5 1.5 0 0 0 1.3-2.3L14 9.5v-5" />
        <path d="M8.2 15h7.6" />
      </>
    ),
  },
  {
    id: 'results',
    title: 'Results',
    description: 'Get to your semester results and academic updates.',
    icon: (
      <>
        <path d="M5 19.5V11h4v8.5M10 19.5V5h4v14.5M15 19.5v-7h4v7" />
      </>
    ),
  },
]

function Header({ isDarkMode, onToggleTheme, currentPage }) {
  return (
    <header className="site-header" id={currentPage === 'home' ? 'home' : undefined}>
      <a
        className="brand"
        href={currentPage === 'home' ? '#home' : '/'}
        aria-label="IPU Resources home"
      >
        <span className="brand-mark" aria-hidden="true">IP</span>
        <span>IPU <span className="brand-light">Resources</span></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map((item) => {
          const route = item.label === 'Home' ? 'home' : item.label.toLowerCase()
          const isActive = currentPage === route
          const href = item.label === 'Home'
            ? currentPage === 'home' ? '#home' : '/#home'
            : item.href

          return (
            <a
              key={item.label}
              className={isActive ? 'active' : undefined}
              href={href}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.label}
            </a>
          )
        })}
      </nav>
      <div className="header-controls">
        <a className="pyqs-cta" href="/pyqs">
          Browse PYQs
        </a>
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={isDarkMode}
          title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {isDarkMode ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6m12 12 1.4 1.4M2.5 12h2m15 0h2M4.6 19.4 6 18m12-12 1.4-1.4" />
              </>
            ) : (
              <path d="M20.2 15.3A8.3 8.3 0 0 1 8.7 3.8 8.4 8.4 0 1 0 20.2 15.3Z" />
            )}
          </svg>
        </button>
      </div>
    </header>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.4 15.4 4.1 4.1" />
    </svg>
  )
}

function ResourceCard({ resource }) {
  return (
    <a className="resource-card" href={`/${resource.id}`}>
      <div className={`resource-icon resource-icon-${resource.id}`} aria-hidden="true">
        <svg viewBox="0 0 24 24">{resource.icon}</svg>
      </div>
      <h3>{resource.title}</h3>
      <p>{resource.description}</p>
      <span className="card-arrow" aria-hidden="true">↗</span>
    </a>
  )
}

function App() {
  const routePath = window.location.pathname.replace(/\/+$/, '')
  const routeName = routePath.slice(1)
  const currentPage = routeName === 'syllabus' || routeName === 'pyqs'
    || routeName === 'notes' || routeName === 'practicals' || routeName === 'results'
    || routeName === 'about'
    ? routeName
    : 'home'
  const [search, setSearch] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem('ipu-theme') === 'dark',
  )
  const searchInputRef = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light'
    localStorage.setItem('ipu-theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  useEffect(() => {
    if (window.location.pathname.replace(/\/+$/, '') !== '') {
      return undefined
    }

    function handleSearchShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleSearchShortcut)
    return () => window.removeEventListener('keydown', handleSearchShortcut)
  }, [])

  const visibleResources = resources.filter((resource) =>
    `${resource.id} ${resource.title} ${resource.description}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  )

  return (
    <div className="page-shell">
      <Header
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode((currentMode) => !currentMode)}
        currentPage={currentPage}
      />

      <main>
        {currentPage === 'syllabus' ? (
          <SyllabusPage />
        ) : currentPage === 'pyqs' ? (
          <PyqsPage />
        ) : currentPage === 'notes' ? (
          <NotesPage />
        ) : currentPage === 'practicals' ? (
          <PracticalsPage />
        ) : currentPage === 'results' ? (
          <ResultsPage />
        ) : currentPage === 'about' ? (
          <AboutPage />
        ) : (
          <>
            <section className="hero" aria-labelledby="hero-title">
              <div className="hero-orb hero-orb-one" aria-hidden="true" />
              <div className="hero-orb hero-orb-two" aria-hidden="true" />
              <div className="hero-content">
                <p className="eyebrow"><span /> Your student resource hub</p>
                <h1 id="hero-title">Make your next semester <span>a little simpler.</span></h1>
                <p className="hero-description">
                  The study resources you need at IPU, all together in one place.
                </p>
                <label className="search-box">
                  <SearchIcon />
                  <input
                    ref={searchInputRef}
                    type="search"
                    placeholder="Search resources..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    aria-label="Search resources"
                  />
                  <kbd className="search-shortcut" aria-hidden="true">⌘ K</kbd>
                </label>
              </div>
            </section>

            <section className="resources-section" aria-labelledby="resources-title">
              <div className="section-heading">
                <div>
                  <p className="section-kicker">Explore</p>
                  <h2 id="resources-title">Quick access</h2>
                </div>
                <p className="section-caption">
                  A good place to start, whatever you&apos;re looking for.
                </p>
              </div>
              {visibleResources.length > 0 ? (
                <div className="resource-grid">
                  {visibleResources.map((resource) => (
                    <ResourceCard key={resource.id} resource={resource} />
                  ))}
                </div>
              ) : (
                <p className="empty-search">No resources found. Try a different search.</p>
              )}
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href={currentPage === 'home' ? '#home' : '/'}>
          IPU Resources
        </a>
        <p>Made for the GGSIPU student community.</p>
        <a
          className="back-to-top"
          href={currentPage === 'home' ? '#home' : '/#home'}
        >
          Back to top ↑
        </a>
      </footer>
    </div>
  )
}

export default App
