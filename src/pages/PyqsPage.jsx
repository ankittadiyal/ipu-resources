import { useState } from 'react'
import { samplePyqPrograms, sampleQuestionPapers } from '../data/pyqSampleData.js'
import './PyqsPage.css'

const initialFilters = {
  program: '',
  branch: '',
  semester: '',
  subject: '',
  examYear: '',
}

function FilterSelect({ id, label, value, options, placeholder, onChange, disabled = false }) {
  return (
    <div className="pyqs-field">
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

function QuestionPaperCard({ paper }) {
  return (
    <article className="question-paper-card">
      <div className="paper-card-meta">
        <span className="paper-year">{paper.examYear}</span>
        <span className="paper-type">{paper.examType}</span>
      </div>
      <h3>{paper.subjectName}</h3>
      <p className="paper-code">Subject code: {paper.subjectCode}</p>

      {paper.pdfUrl ? (
        <div className="paper-actions">
          <a href={paper.pdfUrl} target="_blank" rel="noreferrer">
            View PDF
          </a>
          <a href={paper.pdfUrl} download>
            Download PDF
          </a>
        </div>
      ) : (
        <>
          <p className="pdf-coming-soon">PDF Coming Soon</p>
          <div className="paper-actions">
            <button type="button" disabled title="PDF Coming Soon">
              View PDF
            </button>
            <button type="button" disabled title="PDF Coming Soon">
              Download PDF
            </button>
          </div>
        </>
      )}
    </article>
  )
}

function PyqsPage() {
  const [filters, setFilters] = useState(initialFilters)
  const selectedProgram = samplePyqPrograms.find((program) => program.id === filters.program)
  const papersForBranch = sampleQuestionPapers.filter((paper) =>
    paper.programId === filters.program && paper.branchId === filters.branch,
  )
  const availableSemesters = [...new Set(papersForBranch.map((paper) => paper.semester))]
    .sort((first, second) => Number(first) - Number(second))
  const papersForSemester = papersForBranch.filter((paper) => paper.semester === filters.semester)
  const availableSubjects = Array.from(
    new Map(
      papersForSemester.map((paper) => [
        paper.subjectCode,
        { code: paper.subjectCode, name: paper.subjectName },
      ]),
    ).values(),
  )
  const papersForSubject = papersForSemester.filter(
    (paper) => paper.subjectCode === filters.subject,
  )
  const availableYears = [...new Set(papersForSubject.map((paper) => paper.examYear))]
    .sort((first, second) => second.localeCompare(first))
  const visiblePapers = papersForSubject.filter(
    (paper) => !filters.examYear || paper.examYear === filters.examYear,
  )

  function selectProgram(programId) {
    setFilters({ ...initialFilters, program: programId })
  }

  function selectBranch(branchId) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      branch: branchId,
      semester: '',
      subject: '',
      examYear: '',
    }))
  }

  function selectSemester(semester) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      semester,
      subject: '',
      examYear: '',
    }))
  }

  function selectSubject(subject) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      subject,
      examYear: '',
    }))
  }

  return (
    <div className="pyqs-page">
      <div className="pyqs-intro">
        <p className="pyqs-eyebrow">GGSIPU study resources</p>
        <h1>Previous Year Questions</h1>
        <p>Find previous year question papers by course, subject and exam year.</p>
      </div>

      <div className="pyqs-sample-notice" role="note">
        <strong>Sample data only</strong>
        <span>
          These filter examples are not official GGSIPU papers. No PDF files have been provided.
        </span>
      </div>

      <section className="pyqs-filter-panel" aria-label="Filter question papers">
        <div className="pyqs-filter-heading">
          <div>
            <h2>Find a paper</h2>
            <p>Choose a subject to view its available sample papers.</p>
          </div>
          <button
            className="clear-pyqs-filters"
            type="button"
            onClick={() => setFilters({ ...initialFilters })}
          >
            Clear filters
          </button>
        </div>

        <div className="pyqs-filter-grid">
          <FilterSelect
            id="pyqs-program"
            label="Course / Program"
            value={filters.program}
            placeholder="Select course"
            options={samplePyqPrograms.map((program) => ({
              value: program.id,
              label: program.name,
            }))}
            onChange={selectProgram}
          />
          <FilterSelect
            id="pyqs-branch"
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
          <FilterSelect
            id="pyqs-semester"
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
          <FilterSelect
            id="pyqs-subject"
            label="Subject"
            value={filters.subject}
            placeholder={filters.semester ? 'Select subject' : 'Choose a semester first'}
            options={availableSubjects.map((subject) => ({
              value: subject.code,
              label: subject.name,
            }))}
            onChange={selectSubject}
            disabled={!filters.semester || availableSubjects.length === 0}
          />
          <FilterSelect
            id="pyqs-year"
            label="Exam Year"
            value={filters.examYear}
            placeholder={filters.subject ? 'All available years' : 'Choose a subject first'}
            options={availableYears.map((year) => ({ value: year, label: year }))}
            onChange={(examYear) => setFilters((currentFilters) => ({
              ...currentFilters,
              examYear,
            }))}
            disabled={!filters.subject || availableYears.length === 0}
          />
        </div>
      </section>

      <section className="pyqs-results" aria-live="polite" aria-labelledby="pyqs-results-title">
        {!filters.subject ? (
          <p className="pyqs-empty-state">
            Select a course, branch, semester and subject to see available papers.
          </p>
        ) : visiblePapers.length > 0 ? (
          <>
            <div className="pyqs-results-heading">
              <div>
                <p className="pyqs-eyebrow">Question papers</p>
                <h2 id="pyqs-results-title">
                  {availableSubjects.find((subject) => subject.code === filters.subject)?.name}
                </h2>
              </div>
              <p>{visiblePapers.length} sample {visiblePapers.length === 1 ? 'paper' : 'papers'}</p>
            </div>
            <div className="question-paper-grid">
              {visiblePapers.map((paper) => (
                <QuestionPaperCard key={paper.id} paper={paper} />
              ))}
            </div>
          </>
        ) : (
          <p className="pyqs-empty-state">
            No papers match these filters. Choose another exam year or clear the filters.
          </p>
        )}
      </section>
    </div>
  )
}

export default PyqsPage
