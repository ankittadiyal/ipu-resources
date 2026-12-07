import { useState } from 'react'
import { samplePrograms, sampleSyllabi } from '../data/syllabusSampleData.js'
import './SyllabusPage.css'

const resourceSections = [
  { key: 'notes', title: 'Notes' },
  { key: 'pyqs', title: 'PYQs' },
  { key: 'books', title: 'Books' },
  { key: 'practicals', title: 'Practicals' },
]

function SelectField({ id, label, value, options, placeholder, onChange, disabled = false }) {
  return (
    <div className="syllabus-field">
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

function SubjectRow({ subject, onViewDetails }) {
  return (
    <button
      className="subject-row"
      type="button"
      onClick={() => onViewDetails(subject.code)}
      aria-label={`View details for ${subject.name}`}
    >
      <span className="subject-code">{subject.code}</span>
      <span className="subject-name">{subject.name}</span>
      <span className="view-details-label">View Details <span aria-hidden="true">→</span></span>
    </button>
  )
}

function SubjectDetails({ subject, onBack }) {
  const [activeResource, setActiveResource] = useState('notes')
  const selectedResource = resourceSections.find((resource) => resource.key === activeResource)
  const resourceContent = subject.resources[activeResource]

  function handleTabKeyDown(event, activeIndex) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const nextIndex = (activeIndex + direction + resourceSections.length) % resourceSections.length
    const nextResource = resourceSections[nextIndex]

    setActiveResource(nextResource.key)
    document.getElementById(`resource-tab-${nextResource.key}`)?.focus()
  }

  return (
    <section className="subject-details" aria-labelledby="subject-details-title">
      <button className="back-to-subjects" type="button" onClick={onBack}>
        ← Back to subjects
      </button>

      <div className="subject-details-heading">
        <div>
          <p className="syllabus-eyebrow">Sample subject · {subject.code}</p>
          <h2 id="subject-details-title">{subject.name}</h2>
        </div>
        <span className="sample-label">Placeholder content</span>
      </div>

      <section className="syllabus-detail-section" aria-labelledby="units-title">
        <div className="syllabus-section-heading">
          <h3 id="units-title">Unit-wise topics</h3>
          <p>Explore the topics listed for each unit.</p>
        </div>
        <div className="unit-grid">
          {subject.units.map((unit, index) => (
            <article className="unit-card" key={unit.title}>
              <p className="unit-label">Unit {index + 1}</p>
              <h4>{unit.title}</h4>
              <ul>
                {unit.topics.map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="syllabus-detail-section" aria-labelledby="resources-title">
        <div className="syllabus-section-heading">
          <h3 id="resources-title">Study resources</h3>
          <p>Choose a resource section to view its sample content.</p>
        </div>
        <div className="resource-tabs" role="tablist" aria-label="Study resources">
          {resourceSections.map((resource, index) => (
            <button
              className="resource-tab"
              id={`resource-tab-${resource.key}`}
              key={resource.key}
              type="button"
              role="tab"
              aria-selected={activeResource === resource.key}
              aria-controls="resource-tab-panel"
              tabIndex={activeResource === resource.key ? 0 : -1}
              onClick={() => setActiveResource(resource.key)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {resource.title}
            </button>
          ))}
        </div>
        <div
          className="resource-tab-panel"
          id="resource-tab-panel"
          role="tabpanel"
          aria-labelledby={`resource-tab-${activeResource}`}
          tabIndex="0"
        >
          <p className="resource-sample-label">Sample placeholder · {selectedResource.title}</p>
          <ul>
            {resourceContent.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>
    </section>
  )
}

function SyllabusPage() {
  const [filters, setFilters] = useState({
    program: '',
    branch: '',
    semester: '',
  })
  const [selectedSubjectCode, setSelectedSubjectCode] = useState('')

  const selectedProgram = samplePrograms.find((program) => program.id === filters.program)
  const availableSemesters = filters.branch
    ? [...new Set(
      sampleSyllabi
        .filter((syllabus) =>
          syllabus.programId === filters.program && syllabus.branchId === filters.branch,
        )
        .map((syllabus) => syllabus.semester),
    )].sort((first, second) => Number(first) - Number(second))
    : []
  const allFiltersSelected = Boolean(filters.program && filters.branch && filters.semester)
  const matchingSyllabus = sampleSyllabi.find((syllabus) =>
    syllabus.programId === filters.program
      && syllabus.branchId === filters.branch
      && syllabus.semester === filters.semester,
  )
  const subjects = allFiltersSelected ? matchingSyllabus?.subjects ?? [] : []
  const selectedSubject = subjects.find((subject) => subject.code === selectedSubjectCode)

  function updateFilter(key, value) {
    setFilters((currentFilters) => ({ ...currentFilters, [key]: value }))
    setSelectedSubjectCode('')
  }

  function selectProgram(programId) {
    setFilters({
      program: programId,
      branch: '',
      semester: '',
    })
    setSelectedSubjectCode('')
  }

  function selectBranch(branchId) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      branch: branchId,
      semester: '',
    }))
    setSelectedSubjectCode('')
  }

  return (
    <div className="syllabus-page">
      <div className="syllabus-intro">
        <p className="syllabus-eyebrow">GGSIPU study resources</p>
        <h1>Explore Syllabus</h1>
        <p>
          Choose a course, branch and semester to explore the latest available syllabus.
        </p>
      </div>

      <div className="sample-data-notice" role="note">
        <strong>Sample data only</strong>
        <span>
          Placeholders are not verified. Replace them with the latest official GGSIPU syllabus.
        </span>
      </div>

      <section className="syllabus-filters" aria-label="Choose syllabus">
        <SelectField
          id="program"
          label="Course / Program"
          value={filters.program}
          placeholder="Select course"
          options={samplePrograms.map((program) => ({ value: program.id, label: program.name }))}
          onChange={selectProgram}
        />
        <SelectField
          id="branch"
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
        <SelectField
          id="semester"
          label="Semester"
          value={filters.semester}
          placeholder={filters.branch ? 'Select semester' : 'Choose a branch first'}
          options={availableSemesters.map((semester) => ({
            value: semester,
            label: `Semester ${semester}`,
          }))}
          onChange={(value) => updateFilter('semester', value)}
          disabled={!filters.branch || availableSemesters.length === 0}
        />
      </section>

      <div className="syllabus-results" aria-live="polite">
        {!allFiltersSelected ? (
          <p className="syllabus-empty-state">
            Select a course, branch and semester to see subjects.
          </p>
        ) : selectedSubject ? (
          <SubjectDetails
            key={selectedSubject.code}
            subject={selectedSubject}
            onBack={() => setSelectedSubjectCode('')}
          />
        ) : subjects.length > 0 ? (
          <section className="subject-list-section" aria-labelledby="subjects-title">
            <div className="syllabus-section-heading">
              <h2 id="subjects-title">Subjects</h2>
              <p>
                {subjects.length} sample {subjects.length === 1 ? 'subject' : 'subjects'}
              </p>
            </div>
            <div className="subject-list">
              <div className="subject-list-heading" aria-hidden="true">
                <span>Subject code</span>
                <span>Subject name</span>
                <span />
              </div>
              {subjects.map((subject) => (
                <SubjectRow
                  key={subject.code}
                  subject={subject}
                  onViewDetails={setSelectedSubjectCode}
                />
              ))}
            </div>
          </section>
        ) : (
          <p className="syllabus-empty-state">
            No sample subjects are available for this selection yet.
          </p>
        )}
      </div>
    </div>
  )
}

export default SyllabusPage
