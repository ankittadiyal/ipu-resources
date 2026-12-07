import { useState } from 'react'
import { samplePracticalPrograms, samplePracticalSubjects } from '../data/practicalsSampleData.js'
import './PracticalsPage.css'

const initialFilters = {
  program: '',
  branch: '',
  semester: '',
  subject: '',
}

function PracticalFilter({ id, label, value, options, placeholder, onChange, disabled = false }) {
  return (
    <div className="practicals-field">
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

function experimentSearchText(experiment) {
  return [
    experiment.number,
    experiment.title,
    experiment.aim,
    experiment.requirements.join(' '),
    experiment.theory,
    experiment.procedure.join(' '),
    experiment.code ?? '',
    experiment.expectedOutput ?? '',
  ].join(' ').toLowerCase()
}

function subjectMatchesSearch(subject, query) {
  if (!query) return true

  const subjectText = `${subject.code} ${subject.name}`.toLowerCase()
  return subjectText.includes(query)
    || subject.experiments.some((experiment) => experimentSearchText(experiment).includes(query))
}

function PracticalPdfActions({ experiment }) {
  return experiment.pdfUrl ? (
    <div className="practical-pdf-actions">
      <a href={experiment.pdfUrl} target="_blank" rel="noreferrer">View PDF</a>
      <a href={experiment.pdfUrl} download>Download PDF</a>
    </div>
  ) : (
    <>
      <p className="practical-coming-soon">Practical file Coming Soon</p>
      <div className="practical-pdf-actions">
        <button type="button" disabled title="Practical file Coming Soon">View PDF</button>
        <button type="button" disabled title="Practical file Coming Soon">Download PDF</button>
      </div>
    </>
  )
}

function PracticalSubjectCard({ subject, onOpen }) {
  return (
    <button
      className="practical-subject-card"
      type="button"
      onClick={onOpen}
      aria-label={`View experiments for ${subject.name}`}
    >
      <span className="practical-subject-code">{subject.code}</span>
      <span className="practical-subject-name">{subject.name}</span>
      <span className="practical-subject-meta">
        {subject.experiments.length} sample {subject.experiments.length === 1 ? 'experiment' : 'experiments'}
      </span>
      <span className="practical-card-action">View experiments <span aria-hidden="true">→</span></span>
    </button>
  )
}

function PracticalExperimentCard({ experiment, onViewDetails }) {
  return (
    <article className="practical-experiment-card">
      <div className="practical-experiment-heading">
        <div>
          <p className="practical-unit-label">Experiment {experiment.number}</p>
          <h3>{experiment.title}</h3>
        </div>
        <span className="practical-sample-label">Placeholder</span>
      </div>
      <p className="practical-experiment-aim">{experiment.aim}</p>
      <p className="practical-content-status">Official practical content Coming Soon</p>
      <div className="practical-card-actions">
        <button type="button" onClick={onViewDetails}>View Details</button>
        <PracticalPdfActions experiment={experiment} />
      </div>
    </article>
  )
}

function PracticalExperimentDetails({ subject, experiment, onBack }) {
  return (
    <section className="practical-details" aria-labelledby="practical-details-title">
      <button className="practical-back-button" type="button" onClick={onBack}>
        ← Back to experiments
      </button>

      <div className="practical-details-heading">
        <div>
          <p className="practicals-eyebrow">{subject.code} · Experiment {experiment.number}</p>
          <h2 id="practical-details-title">{experiment.title}</h2>
        </div>
        <span className="practical-sample-label">Placeholder content</span>
      </div>

      <div className="practical-content-notice" role="note">
        Official practical content Coming Soon. The fields below are sample placeholders only.
      </div>

      <div className="practical-info-grid">
        <section className="practical-info-card">
          <h3>Aim</h3>
          <p>{experiment.aim}</p>
        </section>
        <section className="practical-info-card">
          <h3>Requirements</h3>
          <ul>{experiment.requirements.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section className="practical-info-card">
          <h3>Theory</h3>
          <p>{experiment.theory}</p>
        </section>
        <section className="practical-info-card">
          <h3>Procedure</h3>
          <ol>{experiment.procedure.map((step) => <li key={step}>{step}</li>)}</ol>
        </section>
        <section className="practical-info-card">
          <h3>Code</h3>
          {experiment.code ? (
            <pre><code>{experiment.code}</code></pre>
          ) : (
            <p>Code Coming Soon or not applicable to this sample.</p>
          )}
        </section>
        <section className="practical-info-card">
          <h3>Expected output</h3>
          <p>{experiment.expectedOutput || 'Expected output Coming Soon.'}</p>
        </section>
      </div>

      <div className="practical-detail-actions">
        <PracticalPdfActions experiment={experiment} />
      </div>
    </section>
  )
}

function PracticalsPage() {
  const [filters, setFilters] = useState(initialFilters)
  const [selectedSubjectId, setSelectedSubjectId] = useState('')
  const [selectedExperimentId, setSelectedExperimentId] = useState('')
  const [search, setSearch] = useState('')

  const selectedProgram = samplePracticalPrograms.find(
    (program) => program.id === filters.program,
  )
  const subjectsForBranch = samplePracticalSubjects.filter((subject) =>
    subject.programId === filters.program && subject.branchId === filters.branch,
  )
  const availableSemesters = [...new Set(subjectsForBranch.map((subject) => subject.semester))]
    .sort((first, second) => Number(first) - Number(second))
  const subjectsForSemester = subjectsForBranch.filter(
    (subject) => subject.semester === filters.semester,
  )
  const selectedSubjectFilter = subjectsForSemester.find(
    (subject) => subject.id === filters.subject,
  )
  const filteredSubjects = filters.subject
    ? selectedSubjectFilter ? [selectedSubjectFilter] : []
    : subjectsForSemester
  const visibleSubjects = filteredSubjects.filter((subject) =>
    subjectMatchesSearch(subject, search.trim().toLowerCase()),
  )
  const selectedSubject = subjectsForSemester.find(
    (subject) => subject.id === selectedSubjectId,
  )
  const selectedExperiment = selectedSubject?.experiments.find(
    (experiment) => experiment.id === selectedExperimentId,
  )
  const visibleExperiments = selectedSubject?.experiments.filter((experiment) =>
    !search.trim() || experimentSearchText(experiment).includes(search.trim().toLowerCase()),
  ) ?? []
  const allFiltersSelected = Boolean(filters.program && filters.branch && filters.semester)

  function selectProgram(program) {
    setFilters({ ...initialFilters, program })
    setSelectedSubjectId('')
    setSelectedExperimentId('')
  }

  function selectBranch(branch) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      branch,
      semester: '',
      subject: '',
    }))
    setSelectedSubjectId('')
    setSelectedExperimentId('')
  }

  function selectSemester(semester) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      semester,
      subject: '',
    }))
    setSelectedSubjectId('')
    setSelectedExperimentId('')
  }

  function selectSubject(subject) {
    setFilters((currentFilters) => ({ ...currentFilters, subject }))
    setSelectedSubjectId('')
    setSelectedExperimentId('')
  }

  function resetFilters() {
    setFilters({ ...initialFilters })
    setSelectedSubjectId('')
    setSelectedExperimentId('')
    setSearch('')
  }

  function updateSearch(value) {
    setSearch(value)
    setSelectedExperimentId('')
  }

  return (
    <div className="practicals-page">
      <div className="practicals-intro">
        <p className="practicals-eyebrow">GGSIPU study resources</p>
        <h1>Practical Resources</h1>
        <p>Browse subject-wise lab experiments and practical files for your course and semester.</p>
      </div>

      <div className="practicals-sample-notice" role="note">
        <strong>Sample data only</strong>
        <span>
          Experiment details are placeholders, not verified GGSIPU practicals. No practical PDFs have been provided.
        </span>
      </div>

      <section className="practicals-filter-panel" aria-label="Filter and search practicals">
        <div className="practicals-filter-heading">
          <div>
            <h2>Find practicals</h2>
            <p>Choose a course, branch and semester to explore sample experiments.</p>
          </div>
          <button className="practicals-reset-button" type="button" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>

        <div className="practicals-filter-grid">
          <PracticalFilter
            id="practicals-program"
            label="Course / Program"
            value={filters.program}
            placeholder="Select course"
            options={samplePracticalPrograms.map((program) => ({
              value: program.id,
              label: program.name,
            }))}
            onChange={selectProgram}
          />
          <PracticalFilter
            id="practicals-branch"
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
          <PracticalFilter
            id="practicals-semester"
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
          <PracticalFilter
            id="practicals-subject"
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

        <label className="practicals-search">
          <span>Search subjects and experiments</span>
          <input
            type="search"
            value={search}
            onChange={(event) => updateSearch(event.target.value)}
            placeholder="Search by subject, experiment or detail..."
            aria-label="Search subjects and experiments"
          />
        </label>
      </section>

      <section className="practicals-results" aria-live="polite">
        {selectedExperiment && selectedSubject ? (
          <PracticalExperimentDetails
            subject={selectedSubject}
            experiment={selectedExperiment}
            onBack={() => setSelectedExperimentId('')}
          />
        ) : selectedSubject ? (
          <section aria-labelledby="practical-experiments-title">
            <button
              className="practical-back-button practical-back-to-subjects"
              type="button"
              onClick={() => {
                setSelectedSubjectId('')
                setSelectedExperimentId('')
              }}
            >
              ← Back to subjects
            </button>
            <div className="practical-section-heading">
              <div>
                <p className="practicals-eyebrow">{selectedSubject.code}</p>
                <h2 id="practical-experiments-title">{selectedSubject.name}</h2>
              </div>
              <p>{visibleExperiments.length} sample {visibleExperiments.length === 1 ? 'experiment' : 'experiments'}</p>
            </div>
            {visibleExperiments.length > 0 ? (
              <div className="practical-experiment-list">
                {visibleExperiments.map((experiment) => (
                  <PracticalExperimentCard
                    key={experiment.id}
                    experiment={experiment}
                    onViewDetails={() => setSelectedExperimentId(experiment.id)}
                  />
                ))}
              </div>
            ) : (
              <p className="practicals-empty-state">
                No experiments match “{search}”. Try another search or clear it to see all experiments.
              </p>
            )}
          </section>
        ) : !allFiltersSelected ? (
          <p className="practicals-empty-state">
            Select a course, branch and semester to browse practical subjects.
          </p>
        ) : visibleSubjects.length > 0 ? (
          <section aria-labelledby="practical-subjects-title">
            <div className="practical-section-heading">
              <h2 id="practical-subjects-title">Practical subjects</h2>
              <p>{visibleSubjects.length} sample {visibleSubjects.length === 1 ? 'subject' : 'subjects'}</p>
            </div>
            <div className="practical-subject-grid">
              {visibleSubjects.map((subject) => (
                <PracticalSubjectCard
                  key={subject.id}
                  subject={subject}
                  onOpen={() => {
                    setSelectedSubjectId(subject.id)
                    setSelectedExperimentId('')
                  }}
                />
              ))}
            </div>
          </section>
        ) : (
          <p className="practicals-empty-state">
            No subjects or experiments match these filters. Try another search or reset the filters.
          </p>
        )}
      </section>
    </div>
  )
}

export default PracticalsPage
