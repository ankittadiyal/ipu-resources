import './AboutPage.css'

const offers = [
  {
    title: 'Syllabus',
    description: 'Explore semester-wise syllabus subjects and unit outlines.',
    href: '/syllabus',
  },
  {
    title: 'Previous Year Questions',
    description: 'Find question paper resources by course, subject and year.',
    href: '/pyqs',
  },
  {
    title: 'Study Notes',
    description: 'Browse subject-wise and unit-wise study notes.',
    href: '/notes',
  },
  {
    title: 'Practicals',
    description: 'Explore lab experiment details and practical file resources.',
    href: '/practicals',
  },
  {
    title: 'Academic Results Dashboard',
    description: 'View a demonstration dashboard for academic performance.',
    href: '/results',
  },
]

const configuredEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? ''
const configuredRepository = import.meta.env.VITE_GITHUB_REPO_URL?.trim() ?? ''
const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configuredEmail)
const hasValidRepository = /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(?:\.git)?\/?$/
  .test(configuredRepository)

function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-intro">
        <p className="about-eyebrow">IPU Resources</p>
        <h1>About IPU Resources</h1>
        <p>
          IPU Resources brings academic materials together to help GGSIPU students
          find useful resources in one place.
        </p>
      </div>

      <section className="about-panel mission-panel" aria-labelledby="mission-title">
        <p className="about-eyebrow">Our purpose</p>
        <h2 id="mission-title">Mission</h2>
        <p>
          Our mission is to make it easier for students to discover and organize
          syllabus, question papers, notes, practical resources and academic
          information throughout their studies.
        </p>
      </section>

      <section className="about-offer-section" aria-labelledby="offer-title">
        <div className="about-section-heading">
          <div>
            <p className="about-eyebrow">Student resources</p>
            <h2 id="offer-title">What We Offer</h2>
          </div>
          <p>Browse the resources available across the platform.</p>
        </div>
        <div className="about-offer-grid">
          {offers.map((offer) => (
            <a className="about-offer-card" href={offer.href} key={offer.href}>
              <span className="about-offer-title">{offer.title}</span>
              <span className="about-offer-description">{offer.description}</span>
              <span className="about-offer-link">Explore <span aria-hidden="true">→</span></span>
            </a>
          ))}
        </div>
      </section>

      <section className="about-panel audience-panel" aria-labelledby="audience-title">
        <p className="about-eyebrow">Built for students</p>
        <h2 id="audience-title">Across programs and branches</h2>
        <p>
          The platform is designed for students across GGSIPU programs and
          branches. Resources can be explored by course, branch, semester and
          subject as relevant to each section.
        </p>
      </section>

      <section className="about-disclaimer" aria-labelledby="disclaimer-title">
        <div>
          <p className="about-eyebrow">Please note</p>
          <h2 id="disclaimer-title">Independent student resource</h2>
        </div>
        <p>
          IPU Resources is an independent student resource platform and is not an
          official GGSIPU website. Always verify academic information with
          authorized university sources.
        </p>
      </section>

      <section className="about-panel contact-panel" aria-labelledby="contact-title">
        <p className="about-eyebrow">Stay in touch</p>
        <h2 id="contact-title">Contact / Feedback</h2>
        <p>
          {hasValidEmail
            ? <>For questions or feedback, email <a href={`mailto:${configuredEmail}`}>{configuredEmail}</a>.</>
            : 'No contact email is configured yet. A verified feedback address can be added when available.'}
        </p>
        <div className="about-repository">
          {hasValidRepository ? (
            <a href={configuredRepository} target="_blank" rel="noreferrer">
              View the project on GitHub
            </a>
          ) : (
            <span>No project repository link is configured.</span>
          )}
        </div>
      </section>
    </div>
  )
}

export default AboutPage
