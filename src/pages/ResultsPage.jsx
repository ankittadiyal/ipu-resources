import { useState } from 'react'
import {
  demoSemesterOptions,
  demoSemesters,
  demoStudent,
} from '../data/resultsSampleData.js'
import './ResultsPage.css'

const overallFilter = 'overall'

function formatGpa(value) {
  return value.toFixed(2)
}

function calculateAverage(values) {
  return values.length
    ? values.reduce((total, value) => total + value, 0) / values.length
    : 0
}

function getAllSubjects() {
  return demoSemesters.flatMap((semester) => semester.subjects)
}

function getSemesterName(semesterId) {
  return demoSemesterOptions.find((semester) => semester.id === semesterId)?.name
    ?? `Semester ${semesterId}`
}

function StudentProfile() {
  const details = [
    { label: 'Student Name', value: demoStudent.name },
    { label: 'Enrollment Number', value: demoStudent.enrollmentNumber },
    { label: 'Program / Course', value: demoStudent.program },
    { label: 'College Name', value: demoStudent.college },
    { label: 'Admission Year', value: demoStudent.admissionYear },
  ]

  return (
    <section className="results-panel" aria-labelledby="student-profile-title">
      <div className="results-section-heading">
        <div>
          <p className="results-eyebrow">DEMO DATA</p>
          <h2 id="student-profile-title">Student Profile</h2>
        </div>
        <span className="results-demo-badge">DEMO DATA</span>
      </div>
      <dl className="student-profile-grid">
        {details.map((detail) => (
          <div className="student-profile-item" key={detail.label}>
            <dt>{detail.label}</dt>
            <dd>{detail.value}</dd>
            <span>DEMO DATA</span>
          </div>
        ))}
      </dl>
    </section>
  )
}

function AcademicSummary({ cgpa, aggregatePercentage }) {
  const summary = [
    { label: 'Overall CGPA', value: formatGpa(cgpa), suffix: '/ 10' },
    { label: 'Aggregate Percentage', value: `${aggregatePercentage.toFixed(2)}%` },
    { label: 'Total Semesters', value: demoStudent.totalSemesters },
    { label: 'Completed Semesters', value: demoSemesters.length },
  ]

  return (
    <section className="results-summary-section" aria-labelledby="academic-summary-title">
      <div className="results-section-heading">
        <div>
          <p className="results-eyebrow">DEMO DATA</p>
          <h2 id="academic-summary-title">Academic Summary</h2>
        </div>
        <span className="results-demo-badge">DEMO DATA</span>
      </div>
      <div className="academic-summary-grid">
        {summary.map((item) => (
          <article className="academic-summary-card" key={item.label}>
            <p>{item.label}</p>
            <strong>{item.value}</strong>
            {item.suffix && <span>{item.suffix}</span>}
            <small>DEMO DATA</small>
          </article>
        ))}
      </div>
    </section>
  )
}

function GpaJourneyChart({ selectedSemester }) {
  const chartWidth = 640
  const chartHeight = 270
  const plotLeft = 54
  const plotRight = 620
  const plotTop = 22
  const plotBottom = 214
  const plotHeight = plotBottom - plotTop
  const plotWidth = plotRight - plotLeft
  const points = demoSemesters.map((semester, index) => {
    const x = demoSemesters.length === 1
      ? plotLeft + plotWidth / 2
      : plotLeft + (index / (demoSemesters.length - 1)) * plotWidth
    const y = plotTop + ((10 - semester.sgpa) / 10) * plotHeight
    return { ...semester, x, y }
  })
  const linePath = points.map((point, index) =>
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`,
  ).join(' ')

  return (
    <figure className="results-chart-card" aria-labelledby="gpa-journey-title">
      <figcaption className="results-chart-heading">
        <div>
          <h3 id="gpa-journey-title">GPA Journey</h3>
          <p>SGPA across completed semesters</p>
        </div>
        <span className="results-demo-badge">DEMO DATA</span>
      </figcaption>
      <svg
        className="gpa-journey-chart"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        role="img"
        aria-labelledby="gpa-journey-title gpa-journey-description"
      >
        <desc id="gpa-journey-description">
          Sample line chart showing SGPA for each completed semester.
        </desc>
        {[0, 5, 10].map((value) => {
          const y = plotTop + ((10 - value) / 10) * plotHeight
          return (
            <g key={value}>
              <line className="chart-grid-line" x1={plotLeft} y1={y} x2={plotRight} y2={y} />
              <text className="chart-axis-label" x={plotLeft - 15} y={y + 4} textAnchor="end">
                {value}
              </text>
            </g>
          )
        })}
        <path className="gpa-line" d={linePath} />
        {points.map((point) => (
          <g key={point.id}>
            <circle
              className={selectedSemester === point.id ? 'gpa-point is-selected' : 'gpa-point'}
              cx={point.x}
              cy={point.y}
              r={selectedSemester === point.id ? 7 : 5}
            >
              <title>{`${point.name}: ${formatGpa(point.sgpa)} SGPA (Demo)`}</title>
            </circle>
            <text className="chart-axis-label chart-semester-label" x={point.x} y={plotBottom + 25} textAnchor="middle">
              Sem {point.id}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  )
}

function GradeDistribution({ subjects, selectedSemester }) {
  const counts = subjects.reduce((distribution, subject) => {
    distribution[subject.grade] = (distribution[subject.grade] ?? 0) + 1
    return distribution
  }, {})
  const gradeOrder = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F']
  const grades = gradeOrder.filter((grade) => counts[grade])
  const maxCount = Math.max(1, ...grades.map((grade) => counts[grade]))
  const heading = selectedSemester === overallFilter
    ? 'Overall Grade Distribution'
    : `${getSemesterName(selectedSemester)} Grade Distribution`

  return (
    <figure className="results-chart-card grade-distribution-card" aria-labelledby="grade-distribution-title">
      <figcaption className="results-chart-heading">
        <div>
          <h3 id="grade-distribution-title">{heading}</h3>
          <p>{subjects.length} sample subject results</p>
        </div>
        <span className="results-demo-badge">DEMO DATA</span>
      </figcaption>
      {grades.length > 0 ? (
        <div className="grade-bars">
          {grades.map((grade) => (
            <div className="grade-bar-row" key={grade}>
              <span className="grade-name">{grade}</span>
              <div
                className="grade-bar-track"
                role="img"
                aria-label={`${grade}: ${counts[grade]} demo results`}
              >
                <span
                  className="grade-bar"
                  style={{ width: `${(counts[grade] / maxCount) * 100}%` }}
                />
              </div>
              <span className="grade-count">{counts[grade]}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="results-empty-state">No grade data is available for this selection.</p>
      )}
    </figure>
  )
}

function SemesterPerformance({ selectedSemester }) {
  const activeSemester = demoSemesters.find((semester) => semester.id === selectedSemester)
  const performanceValue = selectedSemester === overallFilter
    ? formatGpa(calculateAverage(demoSemesters.map((semester) => semester.sgpa)))
    : activeSemester ? formatGpa(activeSemester.sgpa) : '—'
  const performanceLabel = selectedSemester === overallFilter
    ? 'Overall CGPA'
    : `${getSemesterName(selectedSemester)} SGPA`

  return (
    <section className="results-performance-section" aria-labelledby="semester-performance-title">
      <div className="results-section-heading">
        <div>
          <p className="results-eyebrow">DEMO DATA</p>
          <h2 id="semester-performance-title">Semester-wise Performance</h2>
        </div>
        <span className="results-demo-badge">DEMO DATA</span>
      </div>

      <div className="semester-sgpa-list" aria-label="Semester SGPA values">
        {demoSemesters.map((semester) => (
          <article
            className={selectedSemester === semester.id ? 'semester-sgpa-card is-selected' : 'semester-sgpa-card'}
            key={semester.id}
          >
            <span>{semester.name}</span>
            <strong>{formatGpa(semester.sgpa)}</strong>
            <small>SGPA · DEMO DATA</small>
          </article>
        ))}
      </div>

      <div className="selected-performance">
        <span>{performanceLabel}</span>
        <strong>{performanceValue}</strong>
        <small>DEMO DATA</small>
      </div>

      <div className="results-chart-grid">
        <GpaJourneyChart
          selectedSemester={selectedSemester === overallFilter ? '' : selectedSemester}
        />
        <GradeDistribution subjects={getAllSubjectsForFilter(selectedSemester)} selectedSemester={selectedSemester} />
      </div>
    </section>
  )
}

function getAllSubjectsForFilter(selectedSemester) {
  if (selectedSemester === overallFilter) return getAllSubjects()
  return demoSemesters.find((semester) => semester.id === selectedSemester)?.subjects ?? []
}

function SemesterFilter({ value, onChange }) {
  return (
    <label className="semester-filter">
      <span>Semester Filter</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} aria-label="Semester filter">
        <option value={overallFilter}>Overall</option>
        {demoSemesterOptions.map((semester) => (
          <option value={semester.id} key={semester.id}>
            {semester.name}{semester.hasDemoResults ? '' : ' (No demo data)'}
          </option>
        ))}
      </select>
    </label>
  )
}

function AcademicTranscript({ subjects, selectedSemester }) {
  const heading = selectedSemester === overallFilter
    ? 'Academic Transcript · Overall'
    : `Academic Transcript · ${getSemesterName(selectedSemester)}`

  return (
    <section className="results-panel transcript-panel" aria-labelledby="transcript-title">
      <div className="results-section-heading">
        <div>
          <p className="results-eyebrow">DEMO DATA</p>
          <h2 id="transcript-title">{heading}</h2>
        </div>
        <span className="results-demo-badge">DEMO DATA</span>
      </div>

      {subjects.length > 0 ? (
        <div className="transcript-table-wrap">
          <table className="transcript-table">
            <caption className="visually-hidden">Demo academic transcript and marks</caption>
            <thead>
              <tr>
                <th scope="col">Subject Code</th>
                <th scope="col">Subject Name</th>
                <th scope="col">Internal Marks</th>
                <th scope="col">External Marks</th>
                <th scope="col">Total Marks</th>
                <th scope="col">Grade</th>
                <th scope="col">Result Status</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subject) => (
                <tr key={subject.code}>
                  <td>{subject.code}</td>
                  <td>{subject.name}</td>
                  <td>{subject.internalMarks} <span className="demo-mark">DEMO</span></td>
                  <td>{subject.externalMarks} <span className="demo-mark">DEMO</span></td>
                  <td>{subject.totalMarks} <span className="demo-mark">DEMO</span></td>
                  <td><span className="transcript-grade">{subject.grade}</span></td>
                  <td><span className="result-status">{subject.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="results-empty-state">
          No result data is available for this semester. Official results must be accessed through authorized GGSIPU services.
        </p>
      )}
    </section>
  )
}

function ResultsPage() {
  const [selectedSemester, setSelectedSemester] = useState(overallFilter)
  const allSubjects = getAllSubjects()
  const totalMarks = allSubjects.reduce((total, subject) => total + subject.totalMarks, 0)
  const aggregatePercentage = totalMarks / allSubjects.length
  const cgpa = calculateAverage(demoSemesters.map((semester) => semester.sgpa))
  const transcriptSubjects = getAllSubjectsForFilter(selectedSemester)

  return (
    <div className="results-page">
      <div className="results-intro">
        <p className="results-eyebrow">GGSIPU study resources</p>
        <h1>Academic Results</h1>
        <p>Review a student profile, semester performance and academic transcript.</p>
      </div>

      <div className="results-disclaimer" role="note">
        <strong>DEMO DATA · SAMPLE RESULTS</strong>
        <span>
          Sample data is displayed for demonstration. Official results must be accessed through authorized GGSIPU services.
        </span>
      </div>

      <StudentProfile />
      <AcademicSummary cgpa={cgpa} aggregatePercentage={aggregatePercentage} />

      <section className="results-filter-section" aria-label="Filter results by semester">
        <div>
          <p className="results-eyebrow">DEMO DATA</p>
          <h2>Semester Results</h2>
          <p>Choose an overall view or a completed semester.</p>
        </div>
        <SemesterFilter value={selectedSemester} onChange={setSelectedSemester} />
      </section>

      <SemesterPerformance selectedSemester={selectedSemester} />
      <AcademicTranscript subjects={transcriptSubjects} selectedSemester={selectedSemester} />
    </div>
  )
}

export default ResultsPage
