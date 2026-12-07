import { useState } from 'react'
import { sampleNotes, sampleNotesPrograms } from '../data/notesSampleData.js'
import './NotesPage.css'

const initialFilters = {
  program: '',
  branch: '',
  semester: '',
  subject: '',
}

function NotesFilter({ id, label, value, options, placeholder, onChange, disabled = false }) {
  return (
    <div className="notes-field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  )
}

function matchesSearch(value, query) {
  return value.toLowerCase().includes(query)
}

function subjectMatchesSearch(subject, query) {
  if (!query) return true

  const subjectText = `${subject.code} ${subject.name}`.toLowerCase()
  return matchesSearch(subjectText, query) || subject.units.some((unit) => {
    const unitText = `${unit.title} ${unit.description} ${unit.topics.join(' ')}`.toLowerCase()
    return matchesSearch(unitText, query)
  })
}

function NoteSubjectCard({ subject, onOpen }) {
  return (
    <button
      className="notes-subject-card"
      type="button"
      onClick={onOpen}
      aria-label={`View notes for ${subject.name}`}
    >
      <span className="notes-subject-code">{subject.code}</span>
      <span className="notes-subject-name">{subject.name}</span>
      <span className="notes-subject-meta">
        {subject.units.length} sample {subject.units.length === 1 ? 'unit' : 'units'}
      </span>
      <span className="notes-card-action">View notes <span aria-hidden="true">→</span></span>
    </button>
  )
}

function NoteUnit({ unit }) {
  return (
    <article className="notes-unit-card">
      <p className="notes-unit-label">Unit {unit.unitNumber}</p>
      <h3>{unit.title}</h3>
      {unit.description && <p className="notes-unit-description">{unit.description}</p>}
      <p className="notes-placeholder-label">Sample placeholder notes</p>
      <ul>
        {unit.topics.map((topic) => <li key={topic}>{topic}</li>)}
      </ul>

      {unit.pdfUrl ? (
        <div className="notes-pdf-actions">
          <a href={unit.pdfUrl} target="_blank" rel="noreferrer">View PDF</a>
          <a href={unit.pdfUrl} download>Download PDF</a>
        </div>
      ) : (
        <>
          <p className="notes-coming-soon">Notes Coming Soon</p>
          <div className="notes-pdf-actions">
            <button type="button" disabled title="Notes Coming Soon">View PDF</button>
            <button type="button" disabled title="Notes Coming Soon">Download PDF</button>
          </div>
        </>
      )}
    </article>
  )
}

function NotesDetails({ subject, search, onBack }) {
  const query = search.trim().toLowerCase()
  const subjectText = `${subject.code} ${subject.name}`.toLowerCase()
  const subjectMatches = query && matchesSearch(subjectText, query)
  const visibleUnits = !query || subjectMatches
    ? subject.units
    : subject.units.filter((unit) => {
      const unitText = `${unit.title} ${unit.description} ${unit.topics.join(' ')}`.toLowerCase()
      return matchesSearch(unitText, query)
    })

  return (
    <section className="notes-details" aria-labelledby="notes-details-title">
      <button className="notes-back-button" type="button" onClick={onBack}>
        ← Back to subjects
      </button>
      <div className="notes-details-heading">
        <div>
          <p className="notes-eyebrow">Sample subject · {subject.code}</p>
          <h2 id="notes-details-title">{subject.name}</h2>
        </div>
        <span className="notes-sample-label">Placeholder content</span>
      </div>

      <div className="notes-section-heading">
        <h3>Unit-wise notes</h3>
        <p>Each unit below contains placeholder content only.</p>
      </div>

      {visibleUnits.length > 0 ? (
        <div className="notes-unit-grid">
          {visibleUnits.map((unit) => <NoteUnit key={unit.unitNumber} unit={unit} />)}
        </div>
      ) : (
        <p className="notes-empty-state">
          No unit notes match “{search}”. Try another search or clear it to see all units.
        </p>
      )}
    </section>
  )
}

function NotesPage() {
  const [filters, setFilters] = useState(initialFilters)
  const [selectedSubjectId, setSelectedSubjectId] = useState('')
  const [search, setSearch] = useState('')

  const selectedProgram = sampleNotesPrograms.find((program) => program.id === filters.program)
  const notesForBranch = sampleNotes.filter((subject) =>
    subject.programId === filters.program && subject.branchId === filters.branch,
  )
  const availableSemesters = [...new Set(notesForBranch.map((subject) => subject.semester))]
    .sort((first, second) => Number(first) - Number(second))
  const subjectsForSemester = notesForBranch.filter(
    (subject) => subject.semester === filters.semester,
  )
  const selectedSubjectFilter = subjectsForSemester.find(
    (subject) => subject.id === filters.subject,
  )
  const availableSubjects = filters.subject
    ? selectedSubjectFilter ? [selectedSubjectFilter] : []
    : subjectsForSemester
  const visibleSubjects = availableSubjects.filter((subject) =>
    subjectMatchesSearch(subject, search.trim().toLowerCase()),
  )
  const selectedSubject = subjectsForSemester.find(
    (subject) => subject.id === selectedSubjectId,
  )
  const allFiltersSelected = Boolean(
    filters.program && filters.branch && filters.semester,
  )

  function selectProgram(program) {
    setFilters({ ...initialFilters, program })
    setSelectedSubjectId('')
  }

  function selectBranch(branch) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      branch,
      semester: '',
      subject: '',
    }))
    setSelectedSubjectId('')
  }

  function selectSemester(semester) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      semester,
      subject: '',
    }))
    setSelectedSubjectId('')
  }

  function selectSubject(subject) {
    setFilters((currentFilters) => ({ ...currentFilters, subject }))
    setSelectedSubjectId('')
  }

  function resetFilters() {
    setFilters({ ...initialFilters })
    setSelectedSubjectId('')
    setSearch('')
  }

  return (
    <div className="notes-page">
      <div className="notes-intro">
        <p className="notes-eyebrow">GGSIPU study resources</p>
        <h1>Study Notes</h1>
        <p>Find subject-wise and unit-wise study notes for your course and semester.</p>
      </div>

      <div className="notes-sample-notice" role="note">
        <strong>Sample data only</strong>
        <span>
          Subjects and unit outlines are placeholders, not verified GGSIPU notes. No PDFs have been provided.
        </span>
      </div>

      <section className="notes-filter-panel" aria-label="Filter and search study notes">
        <div className="notes-filter-heading">
          <div>
            <h2>Find notes</h2>
            <p>Choose a course, branch and semester to explore subjects.</p>
          </div>
          <button className="notes-reset-button" type="button" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>

        <div className="notes-filter-grid">
          <NotesFilter
            id="notes-program"
            label="Course / Program"
            value={filters.program}
            placeholder="Select course"
            options={sampleNotesPrograms.map((program) => ({
              value: program.id,
              label: program.name,
            }))}
            onChange={selectProgram}
          />
          <NotesFilter
            id="notes-branch"
            label="Branch"
            value={filters.branch}
            placeholder={selectedProgram ? 'Select branch' : 'Choose a course first'}
            options={(selectedProgram?.branches ?? []).map((branch) => ({
              value: branch.id,
              label: branch.name,
            }))}
            onChange={selectBranch}
            disabled={!selectedProgram}
          />
          <NotesFilter
            id="notes-semester"
            label="Semester"
            value={filters.semester}
            placeholder={filters.branch ? 'Select semester' : 'Choose a branch first'}
            options={availableSemesters.map((semester) => ({
              value: semester,
              label: `Semester ${semester}`,
            }))}
            onChange={selectSemester}
            disabled={!filters.branch || availableSemesters.length === 0}
          />
          <NotesFilter
            id="notes-subject"
            label="Subject"
            value={filters.subject}
            placeholder={filters.semester ? 'All subjects' : 'Choose a semester first'}
            options={subjectsForSemester.map((subject) => ({
              value: subject.id,
              label: subject.name,
            }))}
            onChange={selectSubject}
            disabled={!filters.semester || subjectsForSemester.length === 0}
          />
        </div>

        <label className="notes-search">
          <span>Search subjects and notes</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by subject, unit or note..."
            aria-label="Search subjects and notes"
          />
        </label>
      </section>

      <section className="notes-results" aria-live="polite">
        {selectedSubject ? (
          <NotesDetails
            subject={selectedSubject}
            search={search}
            onBack={() => setSelectedSubjectId('')}
          />
        ) : !allFiltersSelected ? (
          <p className="notes-empty-state">
            Select a course, branch and semester to browse subjects and their notes.
          </p>
        ) : visibleSubjects.length > 0 ? (
          <section aria-labelledby="notes-subjects-title">
            <div className="notes-section-heading">
              <h2 id="notes-subjects-title">Subjects</h2>
              <p>{visibleSubjects.length} sample {visibleSubjects.length === 1 ? 'subject' : 'subjects'}</p>
            </div>
            <div className="notes-subject-grid">
              {visibleSubjects.map((subject) => (
                <NoteSubjectCard
                  key={subject.id}
                  subject={subject}
                  onOpen={() => setSelectedSubjectId(subject.id)}
                />
              ))}
            </div>
          </section>
        ) : (
          <p className="notes-empty-state">
            No subjects or unit notes match these selections. Try another search or reset the filters.
          </p>
        )}
      </section>
    </div>
  )
}

export default NotesPage
