import { parseResultResponse } from '../utils/resultParser.js'
import './ResultsPage.css'

const profileLabels = {
  stname: 'Student Name',
  nrollno: 'Enrollment Number',
  iname: 'Institute',
  prgname: 'Program',
  byoa: 'Batch',
  yoa: 'Year of Admission',
}

function formatFieldLabel(field) {
  return profileLabels[field.toLowerCase()]
    ?? field
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ')
      .replace(/^./, (character) => character.toUpperCase())
}

function formatCellValue(value) {
  if (value === null || value === undefined || value === '') return '—'
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

function getSemesterGroups(data) {
  const semesterColumn = data.header.findIndex((header) =>
    /\b(?:semester|sem\.?)\b/i.test(header),
  )

  if (semesterColumn === -1) {
    return [{ name: null, rows: data.stresult }]
  }

  const groups = new Map()
  for (const row of data.stresult) {
    const semester = formatCellValue(row[semesterColumn])
    const name = semester === '—' ? 'Unspecified semester' : semester
    if (!groups.has(name)) groups.set(name, [])
    groups.get(name).push(row)
  }

  return [...groups].map(([name, rows]) => ({ name, rows }))
}

function StudentProfile({ profile }) {
  const fields = Object.entries(profile).filter(([, value]) =>
    value !== null && value !== undefined && value !== '',
  )

  if (fields.length === 0) return null

  return (
    <section className="results-panel" aria-labelledby="student-profile-title">
      <div className="results-section-heading">
        <h2 id="student-profile-title">Student Profile</h2>
      </div>
      <dl className="results-profile-grid">
        {fields.map(([field, value]) => (
          <div className="results-profile-item" key={field}>
            <dt>{formatFieldLabel(field)}</dt>
            <dd>{formatCellValue(value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function ResultTable({ header, rows, caption }) {
  return (
    <div className="results-table-wrap">
      <table className="results-table">
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            {header.map((label, index) => (
              <th scope="col" key={`${label}-${index}`}>{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((value, cellIndex) => (
                <td key={cellIndex}>{formatCellValue(value)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ResultsDashboard({ data }) {
  const semesterGroups = getSemesterGroups(data)
  const hasSemesterColumn = semesterGroups[0]?.name !== null

  return (
    <div className="results-dashboard">
      <StudentProfile profile={data.stprofile} />
      <section className="results-panel" aria-labelledby="results-table-title">
        <div className="results-section-heading">
          <h2 id="results-table-title">Subject Results</h2>
        </div>
        <div className="results-semester-groups">
          {semesterGroups.map((group, index) => (
            <section className="results-semester-group" key={group.name ?? index}>
              {hasSemesterColumn && <h3>{group.name}</h3>}
              <ResultTable
                header={data.header}
                rows={group.rows}
                caption={group.name ? `Results for ${group.name}` : 'Student subject results'}
              />
            </section>
          ))}
        </div>
      </section>
    </div>
  )
}

function ResultsPage({ response }) {
  const parsed = response === undefined || response === null
    ? null
    : parseResultResponse(response)

  return (
    <div className="results-page">
      <header className="results-intro">
        <h1>Academic Results</h1>
        <a
          className="results-portal-link"
          href="https://examweb.ggsipu.ac.in/web/login.jsp"
          target="_blank"
          rel="noreferrer"
        >
          Open Official Result Portal
        </a>
      </header>

      {parsed && !parsed.ok && (
        <p className="results-message results-error" role="alert">{parsed.error}</p>
      )}
      {parsed?.ok && parsed.empty && (
        <p className="results-message" role="status">No result rows were provided.</p>
      )}
      {parsed?.ok && !parsed.empty && <ResultsDashboard data={parsed.data} />}
    </div>
  )
}

export default ResultsPage
