import { useEffect, useState, type CSSProperties } from 'react'
import './App.css'

const EMAIL = 'gastouderopvangbizzybees@gmail.com'
const PHONE = '+31643592780'
const ADDRESS = 'Buitendreef 7, 5629 TA Eindhoven'
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Kennismaking Bizzy Bees')}`

const activities = [
  'Kleuren', 'Knutselen', 'Puzzelen', 'Lezen', 'Squla & Gynzy Kids', 'Rollenspel',
  'Bordspellen', 'Zingen & dansen', 'Spelen met zand', 'Speeltuin', 'Gezonde wandeling',
]

type Space = { label: string; emoji: string; src?: string }

// Add a `src` (e.g. '/img/speelhoek.jpg') once a real photo of the space is available.
const spaces: Space[] = [
  { label: 'Tuin', emoji: '🌳', src: '/img/tuin.jpg' },
  { label: 'Speelhoek', emoji: '🧸' },
  { label: 'Knutseltafel', emoji: '🎨' },
  { label: 'Leeshoek', emoji: '📚' },
  { label: 'Slaapkamer', emoji: '🌙' },
  { label: 'Eettafel', emoji: '🍎' },
]

const stories: { title: string; space: Space; text: string[]; chips?: boolean }[] = [
  {
    title: 'Filosofie',
    space: { label: 'Huiskamer', emoji: '🛋️' },
    text: [
      'Wij voelen sterk voor een maatschappij gebaseerd op gelijkwaardigheid, het zien van ieders kwaliteiten, en ruimte voor culturele, etnische of genderverschillen.',
      'Uw kind geniet van opvang in een huiselijke sfeer die aansluit bij uw eigen levensstijl. We bieden gezonde drank en voeding aan, altijd in overleg met u en afgestemd op de voorkeuren van uw kind.',
    ],
  },
  {
    title: 'Activiteiten',
    space: { label: 'Knutseltafel', emoji: '🎨' },
    text: [
      'Samen met u stellen we een programma op dat past bij de behoeften en voorkeuren van ieder kind. Elke dag is er ruimte om vrij te spelen, te ontdekken en te leren.',
    ],
    chips: true,
  },
  {
    title: 'Omgeving',
    space: { label: 'Speelruimte binnen', emoji: '🧩' },
    text: [
      'Onze prachtige locatie biedt zowel binnen als buiten ruimte voor creatie en inspiratie.',
      'Verwondering, plezier en rust krijgen hier een grote plek, zodat kinderen waardevolle relaties aangaan die ze de rest van hun leven meedragen.',
    ],
  },
]

function SpacePhoto({ space, className = '' }: { space: Space; className?: string }) {
  if (space.src) {
    return <img className={className} src={space.src} alt={`De ${space.label.toLowerCase()} van Bizzy Bees`} loading="lazy" />
  }
  return (
    <div className={`placeholder ${className}`} role="img" aria-label={`${space.label} (foto volgt)`}>
      <span aria-hidden="true">{space.emoji}</span>
      <strong>{space.label}</strong>
      <small>Foto volgt</small>
    </div>
  )
}

function Bee({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 56" aria-hidden="true">
      <ellipse className="bee-wing" cx="26" cy="14" rx="10" ry="13" />
      <ellipse className="bee-wing bee-wing--back" cx="38" cy="14" rx="9" ry="12" />
      <ellipse cx="32" cy="34" rx="20" ry="15" fill="#f6c343" stroke="#2b2420" strokeWidth="3" />
      <path d="M24 21v26M33 19v30M42 22v24" stroke="#2b2420" strokeWidth="5" strokeLinecap="round" />
      <circle cx="49" cy="31" r="2.5" fill="#2b2420" />
    </svg>
  )
}

function App() {
  const [showMap, setShowMap] = useState(false)

  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.15 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Naar inhoud</a>
      <header className="nav">
        <a href="#home" className="nav-logo">
          <img src="/img/logo-temp.png" alt="Gastouderopvang Bizzy Bees" width="120" height="64" />
        </a>
        <nav aria-label="Hoofdmenu">
          <a href="#informatie">Informatie</a>
          <a href="#over-ons">Over ons</a>
          <a href="#gastouder">Gastouder</a>
          <a href="#contact" className="btn btn--small">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section id="home" className="hero">
          <div className="hero-text">
            <p className="eyebrow">Gastouderopvang in Eindhoven</p>
            <h1>
              Nieuwsgierige geesten, <span className="hl">zorgzame harten</span>, gezonde lichamen
            </h1>
            <p className="lead">
              Bij Bizzy Bees staat de hele ontwikkeling van uw kind centraal: emotioneel, sociaal,
              intellectueel en fysiek. In een veilige, warme en huiselijke omgeving.
            </p>
            <div className="hero-cta">
              <a className="btn" href="#contact">Kom kennismaken</a>
              <a className="btn btn--ghost" href="#informatie">Bekijk tarief</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="blob">
              <img src="/img/tuin.jpg" alt="De tuin van Bizzy Bees met vijver en grasveld" />
            </div>
            <svg className="flight-path" viewBox="0 0 300 200" aria-hidden="true">
              <path d="M10 180 C 60 80, 140 200, 170 110 S 260 40, 290 20" />
            </svg>
            <Bee className="bee bee--hero" />
          </div>
        </section>

        <section id="informatie" className="section">
          <h2 className="reveal">Opvang op maat</h2>
          <p className="section-intro reveal">
            Samen met u stellen we een plan van aanpak op dat speciaal op uw kind is gericht. Zo voelt
            ieder kind zich gezien en krijgt het steun bij zijn of haar eigen ontwikkelpunten.
          </p>
          <div className="cards">
            <article className="card reveal">
              <span className="card-icon" aria-hidden="true">🏡</span>
              <h3>Diensten</h3>
              <p>Dagopvang, voorschoolse en naschoolse opvang. In een veilige, warme en gezonde omgeving.</p>
            </article>
            <article className="card reveal">
              <span className="card-icon" aria-hidden="true">⏰</span>
              <h3>Openingstijden</h3>
              <p><strong>08:00 – 18:00</strong> op schooldagen.</p>
              <p>Eerder of later nodig? In overleg en op basis van beschikbaarheid denken we graag mee.</p>
            </article>
            <article className="card card--accent reveal">
              <span className="card-icon" aria-hidden="true">🍎</span>
              <h3>Tarief</h3>
              <p className="price">€ 8,85 <small>per uur</small></p>
              <p>Inclusief warme maaltijd, vers fruit en melk. <strong>Geen</strong> extra kosten voor flexibele uren.</p>
            </article>
          </div>
        </section>

        <section className="gallery">
          <div className="gallery-track" role="region" aria-label="Onze ruimtes" tabIndex={0}>
            {spaces.map((s) => (
              <div key={s.label} className="gallery-item">
                <SpacePhoto space={s} />
                <span className="gallery-label">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="over-ons" className="section">
          <h2 className="reveal">Over ons</h2>
          {stories.map((s, i) => (
            <div key={s.title} className={`story reveal ${i % 2 ? 'story--flip' : ''}`}>
              <SpacePhoto space={s.space} className="story-media" />
              <div>
                <h3>{s.title}</h3>
                {s.text.map((t) => <p key={t}>{t}</p>)}
                {s.chips && (
                  <ul className="chips">
                    {activities.map((a, j) => (
                      <li key={a} style={{ '--i': j } as CSSProperties}>{a}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </section>

        <section id="gastouder" className="section owner">
          <div className="owner-portrait reveal">
            {/* Replace with <img src="/img/gastouder.jpg" alt="[Naam], gastouder" /> */}
            <div className="placeholder" role="img" aria-label="Portretfoto gastouder (foto volgt)">
              <span aria-hidden="true">👩</span>
              <small>Foto volgt</small>
            </div>
            <Bee className="bee bee--owner" />
          </div>
          <div className="owner-text reveal">
            <p className="eyebrow">Maak kennis met uw gastouder</p>
            <h2>Hoi, ik ben [Naam]!</h2>
            <p className="lead">
              [Een paar zinnen over uzelf: wie u bent, waarom u gastouder bent geworden en wat u het
              mooiste vindt aan werken met kinderen.]
            </p>
            <p>
              [Iets persoonlijks: bijvoorbeeld uw gezin, hobby's, talen die u spreekt, of hoe een
              dag bij Bizzy Bees er voor u uitziet.]
            </p>
            <ul className="chips">
              <li>[Diploma]</li>
              <li>[EHBO voor kinderen]</li>
              <li>[Registratie LRK]</li>
              <li>[X jaar ervaring]</li>
            </ul>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="contact-card reveal">
            <h2>Kom gezellig kennismaken</h2>
            <p>We vertellen u graag meer over Bizzy Bees. Neem contact op of kom eens langs.</p>
            <ul className="contact-list">
              <li><span aria-hidden="true">📍</span>{ADDRESS}</li>
              <li><span aria-hidden="true">✉️</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><span aria-hidden="true">📞</span><a href={`tel:${PHONE}`}>+31 (0)6 43 59 27 80</a></li>
            </ul>
            <div className="hero-cta">
              <a className="btn" href={MAILTO}>Stuur een e-mail</a>
              <a className="btn btn--ghost" href={`tel:${PHONE}`}>Bel ons</a>
            </div>
          </div>
          {showMap ? (
            <iframe
              className="map"
              title="Kaart: Bizzy Bees, Buitendreef 7 Eindhoven"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&z=15&output=embed`}
            />
          ) : (
            <div className="map map--consent reveal">
              <span aria-hidden="true">🗺️</span>
              <p>De kaart wordt geladen via Google Maps. Google kan daarbij gegevens verzamelen.</p>
              <div className="hero-cta">
                <button type="button" className="btn" onClick={() => setShowMap(true)}>Kaart tonen</button>
                <a
                  className="btn btn--ghost"
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Route plannen
                </a>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <Bee className="bee bee--footer" />
        <p>© {new Date().getFullYear()} Gastouderopvang Bizzy Bees · {ADDRESS}</p>
      </footer>
    </>
  )
}

export default App
