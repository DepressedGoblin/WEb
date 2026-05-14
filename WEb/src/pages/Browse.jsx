import { useId, useMemo, useState } from 'react'
import {
  GENRES,
  PLATFORMS,
  STAGES,
  initialGenreMap,
  initialPlatformMap,
  initialStageMap,
} from '../constants/filters'
import './Browse.css'

const list = []

function selectedKeys(map) {
  return Object.entries(map)
    .filter(([, on]) => on)
    .map(([key]) => key)
}

function applyFilters(items, { search, genres, platforms, stages }) {
  const q = search.trim().toLowerCase()
  const genrePick = selectedKeys(genres)
  const platformPick = selectedKeys(platforms)
  const stagePick = selectedKeys(stages)

  return items.filter((item) => {
    if (q) {
      const blob = `${item.title ?? ''} ${item.description ?? ''}`.toLowerCase()
      if (!blob.includes(q)) return false
    }
    if (genrePick.length && !genrePick.includes(item.genre)) return false
    if (platformPick.length) {
      const ids = item.platformIds ?? []
      const ok = platformPick.some((id) => ids.includes(id))
      if (!ok) return false
    }
    if (stagePick.length && !stagePick.includes(item.stage)) return false
    return true
  })
}

function sortItems(items, sortBy) {
  const copy = [...items]
  if (sortBy === 'title') {
    copy.sort((a, b) => (a.title ?? '').localeCompare(b.title ?? ''))
  }
  if (sortBy === 'stage') {
    copy.sort((a, b) => (a.stage ?? '').localeCompare(b.stage ?? ''))
  }
  return copy
}

export default function Browse() {
  const id = useId()
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('recent')
  const [genres, setGenres] = useState(initialGenreMap)
  const [platforms, setPlatforms] = useState(initialPlatformMap)
  const [stages, setStages] = useState(initialStageMap)

  const filtered = useMemo(
    () => applyFilters(list, { search, genres, platforms, stages }),
    [search, genres, platforms, stages],
  )

  const visible = useMemo(() => sortItems(filtered, sortBy), [filtered, sortBy])

  const activeFilterCount = useMemo(() => {
    let n = 0
    if (search.trim()) n += 1
    n += selectedKeys(genres).length
    n += selectedKeys(platforms).length
    n += selectedKeys(stages).length
    return n
  }, [search, genres, platforms, stages])

  function clearFilters() {
    setSearch('')
    setGenres(initialGenreMap())
    setPlatforms(initialPlatformMap())
    setStages(initialStageMap())
  }

  function removeSearch() {
    setSearch('')
  }

  function removeGenre(g) {
    setGenres((prev) => ({ ...prev, [g]: false }))
  }

  function removePlatform(pid) {
    setPlatforms((prev) => ({ ...prev, [pid]: false }))
  }

  function removeStage(s) {
    setStages((prev) => ({ ...prev, [s]: false }))
  }

  const platformLabel = (pid) =>
    PLATFORMS.find((p) => p.id === pid)?.label ?? pid

  return (
    <main className="browse-main">
      <div className="shell browse-shell">
        <header className="browse-header">
          <p className="eyebrow">Players</p>
          <h1 className="browse-title">Browse builds</h1>
          <p className="browse-lede">
            Filter by genre, platform, and stage. The grid is empty because I
            have not hooked this page up to any data yet—the filters still work
            on the UI side.
          </p>
        </header>

        <div className="browse-layout">
          <aside className="browse-filters" aria-labelledby={`${id}-filters-heading`}>
            <div className="browse-filters-head">
              <h2 id={`${id}-filters-heading`} className="filters-heading">
                Filters
              </h2>
              {activeFilterCount > 0 ? (
                <button type="button" className="link-button" onClick={clearFilters}>
                  Clear all ({activeFilterCount})
                </button>
              ) : null}
            </div>

            <div className="filter-block">
              <span className="filter-block-label" id={`${id}-genre-legend`}>
                Genre
              </span>
              <div
                className="checkbox-grid browse-checkbox-grid"
                role="group"
                aria-labelledby={`${id}-genre-legend`}
              >
                {GENRES.map((g) => (
                  <label key={g} className="check">
                    <input
                      type="checkbox"
                      checked={genres[g]}
                      onChange={() =>
                        setGenres((prev) => ({ ...prev, [g]: !prev[g] }))
                      }
                    />
                    <span>{g}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-block">
              <span className="filter-block-label" id={`${id}-plat-legend`}>
                Platform
              </span>
              <div
                className="checkbox-grid browse-checkbox-grid"
                role="group"
                aria-labelledby={`${id}-plat-legend`}
              >
                {PLATFORMS.map((p) => (
                  <label key={p.id} className="check">
                    <input
                      type="checkbox"
                      checked={platforms[p.id]}
                      onChange={() =>
                        setPlatforms((prev) => ({
                          ...prev,
                          [p.id]: !prev[p.id],
                        }))
                      }
                    />
                    <span>{p.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-block">
              <span className="filter-block-label" id={`${id}-stage-legend`}>
                Development stage
              </span>
              <div
                className="checkbox-grid browse-checkbox-grid browse-stage-grid"
                role="group"
                aria-labelledby={`${id}-stage-legend`}
              >
                {STAGES.map((s) => (
                  <label key={s} className="check">
                    <input
                      type="checkbox"
                      checked={stages[s]}
                      onChange={() =>
                        setStages((prev) => ({ ...prev, [s]: !prev[s] }))
                      }
                    />
                    <span>{s}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          <section className="browse-results" aria-label="Prototype list">
            <div className="browse-toolbar">
              <div className="browse-search-wrap">
                <label htmlFor={`${id}-search`} className="visually-hidden">
                  Search prototypes
                </label>
                <input
                  id={`${id}-search`}
                  type="search"
                  className="input browse-search"
                  placeholder="Search by title or description…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  autoComplete="off"
                />
              </div>
              <div className="browse-sort">
                <label htmlFor={`${id}-sort`} className="sort-label">
                  Sort
                </label>
                <select
                  id={`${id}-sort`}
                  className="input select browse-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recent">Newest first</option>
                  <option value="title">Title (A–Z)</option>
                  <option value="stage">Stage</option>
                </select>
              </div>
            </div>

            {activeFilterCount > 0 ? (
              <ul className="filter-chips" aria-label="Active filters">
                {search.trim() ? (
                  <li>
                    <button
                      type="button"
                      className="chip"
                      onClick={removeSearch}
                    >
                      Search: “{search.trim()}”
                      <span className="chip-x" aria-hidden="true">
                        ×
                      </span>
                    </button>
                  </li>
                ) : null}
                {selectedKeys(genres).map((g) => (
                  <li key={g}>
                    <button
                      type="button"
                      className="chip"
                      onClick={() => removeGenre(g)}
                    >
                      Genre: {g}
                      <span className="chip-x" aria-hidden="true">
                        ×
                      </span>
                    </button>
                  </li>
                ))}
                {selectedKeys(platforms).map((pid) => (
                  <li key={pid}>
                    <button
                      type="button"
                      className="chip"
                      onClick={() => removePlatform(pid)}
                    >
                      Platform: {platformLabel(pid)}
                      <span className="chip-x" aria-hidden="true">
                        ×
                      </span>
                    </button>
                  </li>
                ))}
                {selectedKeys(stages).map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      className="chip"
                      onClick={() => removeStage(s)}
                    >
                      Stage: {s}
                      <span className="chip-x" aria-hidden="true">
                        ×
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}

            <p className="browse-count" aria-live="polite">
              <strong>{visible.length}</strong>{' '}
              {visible.length === 1 ? 'prototype' : 'prototypes'}{' '}
              {activeFilterCount > 0
                ? visible.length === 1
                  ? 'matches your filters (list is still empty).'
                  : 'match your filters (list is still empty).'
                : 'shown (no data loaded yet).'}
            </p>

            <div className="browse-empty" role="status">
              <p className="browse-empty-title">Nothing here yet</p>
              <p className="browse-empty-copy">
                Once there is a real list of games, they would show in this area
                and the filters would narrow them down.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
