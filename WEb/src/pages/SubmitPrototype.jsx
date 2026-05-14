import { useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { GENRES, PLATFORMS, STAGES, initialPlatformMap } from '../constants/filters'
import './SubmitPrototype.css'

const initialPlatforms = initialPlatformMap

export default function SubmitPrototype() {
  const formId = useId()
  const topRef = useRef(null)
  const [formKey, setFormKey] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [platformError, setPlatformError] = useState(false)
  const [platforms, setPlatforms] = useState(initialPlatforms)

  function togglePlatform(id) {
    setPlatformError(false)
    setPlatforms((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!Object.values(platforms).some(Boolean)) {
      setPlatformError(true)
      return
    }
    setPlatformError(false)
    setSubmitted(true)
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  if (submitted) {
    return (
      <main className="submit-main" ref={topRef}>
        <div className="shell submit-shell">
          <div className="submit-success" role="status">
            <p className="eyebrow">Received</p>
            <h1 className="submit-title">Thank you—we have your submission.</h1>
            <p className="submit-lede">
              Thanks — your answers were not sent anywhere (static site for
              now). Later this would hit a real endpoint.
            </p>
            <div className="submit-success-actions">
              <Link className="btn btn-primary" to="/">
                Back to home
              </Link>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setSubmitted(false)
                  setPlatformError(false)
                  setPlatforms(initialPlatforms())
                  setFormKey((k) => k + 1)
                }}
              >
                Submit another
              </button>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="submit-main" ref={topRef}>
      <div className="shell submit-shell">
        <header className="submit-page-header">
          <p className="eyebrow">Developers</p>
          <h1 className="submit-title">Submit a prototype</h1>
          <p className="submit-lede">
            Tell players what you are building, where it runs, and what feedback
            would actually help. Keep it honest—rough builds welcome.
          </p>
        </header>

        <form
          key={formKey}
          className="submit-form"
          onSubmit={handleSubmit}
          aria-describedby={`${formId}-hint`}
        >
          <p id={`${formId}-hint`} className="form-hint">
            * = required. Files you pick are not uploaded anywhere yet.
          </p>

          <div className="form-section">
            <h2 className="form-section-title">Project</h2>
            <div className="field">
              <label htmlFor={`${formId}-title`}>
                Working title <span className="req">*</span>
              </label>
              <input
                id={`${formId}-title`}
                name="title"
                type="text"
                required
                autoComplete="off"
                placeholder="e.g. Lanternbound"
                className="input"
              />
            </div>
            <div className="field">
              <label htmlFor={`${formId}-pitch`}>
                Short description <span className="req">*</span>
              </label>
              <textarea
                id={`${formId}-pitch`}
                name="pitch"
                required
                rows={4}
                maxLength={600}
                placeholder="One or two paragraphs: genre hook, what the build contains, what is placeholder."
                className="input textarea"
              />
              <span className="field-foot">Max 600 characters</span>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor={`${formId}-genre`}>
                  Genre <span className="req">*</span>
                </label>
                <select
                  id={`${formId}-genre`}
                  name="genre"
                  required
                  className="input select"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select genre
                  </option>
                  {GENRES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor={`${formId}-stage`}>
                  Development stage <span className="req">*</span>
                </label>
                <select
                  id={`${formId}-stage`}
                  name="stage"
                  required
                  className="input select"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select stage
                  </option>
                  {STAGES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="form-section-title">Platforms</h2>
            <fieldset className="fieldset-plain">
              <legend className="legend">
                Where does this build run? <span className="req">*</span>
              </legend>
              <div className="checkbox-grid">
                {PLATFORMS.map((p) => (
                  <label key={p.id} className="check">
                    <input
                      type="checkbox"
                      name="platform"
                      value={p.id}
                      checked={platforms[p.id]}
                      onChange={() => togglePlatform(p.id)}
                    />
                    <span>{p.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {platformError ? (
              <p className="form-error" role="alert">
                Select at least one platform.
              </p>
            ) : (
              <p className="field-foot platform-hint">Pick at least one.</p>
            )}
          </div>

          <div className="form-section">
            <h2 className="form-section-title">Build &amp; media</h2>
            <div className="field">
              <label htmlFor={`${formId}-buildurl`}>Build URL (optional)</label>
              <input
                id={`${formId}-buildurl`}
                name="buildUrl"
                type="url"
                inputMode="url"
                placeholder="https://itch.io/… or your file host"
                className="input"
              />
              <span className="field-foot">
                Link to Itch, Dropbox, Google Drive, or a web player.
              </span>
            </div>
            <div className="field">
              <label htmlFor={`${formId}-buildfile`}>Upload build (optional)</label>
              <input
                id={`${formId}-buildfile`}
                name="buildFile"
                type="file"
                className="input-file"
              />
            </div>
            <div className="field">
              <label htmlFor={`${formId}-shots`}>Screenshots (optional)</label>
              <input
                id={`${formId}-shots`}
                name="screenshots"
                type="file"
                accept="image/*"
                multiple
                className="input-file"
              />
            </div>
          </div>

          <div className="form-section">
            <h2 className="form-section-title">Feedback</h2>
            <div className="field">
              <label htmlFor={`${formId}-focus`}>
                What should testers focus on? <span className="req">*</span>
              </label>
              <textarea
                id={`${formId}-focus`}
                name="focus"
                required
                rows={4}
                maxLength={1200}
                placeholder="e.g. Combat feel in the first dungeon, readability of the UI, whether the loop is clear in under 15 minutes."
                className="input textarea"
              />
            </div>
          </div>

          <div className="form-section">
            <h2 className="form-section-title">Contact</h2>
            <div className="field">
              <label htmlFor={`${formId}-email`}>
                Email <span className="req">*</span>
              </label>
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@studio.com"
                className="input"
              />
              <span className="field-foot">
                Would be used for confirmations if the form was wired up.
              </span>
            </div>
            <div className="field">
              <label className="check consent">
                <input name="rights" type="checkbox" required />
                <span>
                  I confirm I have the right to share this build and media for
                  playtesting. <span className="req">*</span>
                </span>
              </label>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Submit prototype
            </button>
            <Link className="btn btn-secondary" to="/">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  )
}
