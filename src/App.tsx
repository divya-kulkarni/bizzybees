import { useEffect, useRef, useState, type CSSProperties } from 'react'
import './App.css'

const EMAIL = 'gastouderopvangbizzybees@gmail.com'
const PHONE = '+31643592780'
const ADDRESS = 'Buitendreef 7, 5629 TA Eindhoven'
// Flip to true once the gastouder's name, photo, bio and diplomas are filled in below.
const SHOW_GASTOUDER = false
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Kennismaking Bizzy Bees')}`

const activities = [
  'Kleuren', 'Knutselen', 'Puzzelen', 'Lezen', 'Squla & Gynzy Kids', 'Rollenspel',
  'Bordspellen', 'Zingen & dansen', 'Spelen met zand', 'Speeltuin', 'Gezonde wandeling',
]

type Space = { label: string; emoji: string; src?: string; alt?: string }

// Add a `src` (e.g. '/img/slaapkamer.jpg') once a real photo of the space is available; spaces without one stay hidden.
// shortcut: the photos with activity labels are Unsplash stock; replace with real photos and give them their room name back.
const spaces: Space[] = [
  { label: 'Buiten spelen', emoji: '🌳', src: '/img/tuin.jpg', alt: 'Ruime tuin met grasveld, houten schutting en een rood tuinhuis' },
  { label: 'Samen spelen', emoji: '🧸', src: '/img/speelhoek.jpg', alt: 'Speelgoedautootjes op een speelkleed, met spelende kinderen op de achtergrond' },
  { label: 'Knutselen', emoji: '🎨', src: '/img/knutseltafel.jpg', alt: 'Kindertafel met houten letters en potjes klei' },
  { label: 'Voorlezen', emoji: '📚', src: '/img/leeshoek.jpg', alt: 'Stapel boeken met een appel en ABC-blokken' },
  { label: 'Slaapkamer', emoji: '🌙' },
  { label: 'Eettafel', emoji: '🍎' },
]

const stories: { title: string; space: Space; text: string[]; chips?: boolean }[] = [
  {
    title: 'Filosofie',
    space: { label: 'Huiskamer', emoji: '🛋️', src: '/img/blokken.jpg', alt: 'Peuter bouwt een toren van zachte blokken' },
    text: [
      'Wij voelen sterk voor een maatschappij gebaseerd op gelijkwaardigheid, het zien van ieders kwaliteiten, en ruimte voor culturele, etnische of genderverschillen.',
      'Uw kind geniet van opvang in een huiselijke sfeer die aansluit bij uw eigen levensstijl. We bieden gezonde drank en voeding aan, altijd in overleg met u en afgestemd op de voorkeuren van uw kind.',
    ],
  },
  {
    title: 'Activiteiten',
    space: { label: 'Knutseltafel', emoji: '🎨', src: '/img/verf.jpg', alt: 'Kinderhand vol blauwe verf' },
    text: [
      'Samen met u stellen we een programma op dat past bij de behoeften en voorkeuren van ieder kind. Elke dag is er ruimte om vrij te spelen, te ontdekken en te leren.',
    ],
    chips: true,
  },
  {
    title: 'Omgeving',
    space: { label: 'Speelruimte binnen', emoji: '🧩', src: '/img/tekening.jpg', alt: 'Zelfgetekende weg met speelgoedautootjes op de vloer' },
    text: [
      'Onze prachtige locatie biedt zowel binnen als buiten ruimte voor creatie en inspiratie.',
      'Verwondering, plezier en rust krijgen hier een grote plek, zodat kinderen waardevolle relaties aangaan die ze de rest van hun leven meedragen.',
    ],
  },
]

function SpacePhoto({ space, className = '' }: { space: Space; className?: string }) {
  if (space.src) {
    return <img className={className} src={space.src} alt={space.alt ?? `De ${space.label.toLowerCase()} van Bizzy Bees`} loading="lazy" />
  }
  return (
    <div className={`placeholder ${className}`} role="img" aria-label={`${space.label} (foto volgt)`}>
      <span aria-hidden="true">{space.emoji}</span>
      <strong>{space.label}</strong>
      <small>Foto volgt</small>
    </div>
  )
}

const photos = spaces.filter((s) => s.src)

function Gallery() {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const onScroll = () => {
    const el = track.current
    if (!el) return
    const items = [...el.children] as HTMLElement[]
    // The last photo can't snap to the start, so treat "scrolled to the end" as the last one.
    if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 2) return setActive(items.length - 1)
    const x = el.scrollLeft + items[0].offsetLeft
    setActive(items.reduce((best, it, i) => (Math.abs(it.offsetLeft - x) < Math.abs(items[best].offsetLeft - x) ? i : best), 0))
  }

  const goTo = (i: number) => {
    const el = track.current
    if (!el) return
    const items = el.children as HTMLCollectionOf<HTMLElement>
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    el.scrollTo({ left: items[i].offsetLeft - items[0].offsetLeft, behavior })
  }

  return (
    <section className="gallery">
      <div ref={track} className="gallery-track" role="region" aria-label="Sfeerbeelden" tabIndex={0} onScroll={onScroll}>
        {photos.map((s) => (
          <div key={s.label} className="gallery-item">
            <SpacePhoto space={s} />
            <span className="gallery-label">{s.label}</span>
          </div>
        ))}
      </div>
      <div className="gallery-controls">
        <button type="button" className="gallery-arrow" aria-label="Vorige foto" disabled={active === 0} onClick={() => goTo(active - 1)}>
          <span aria-hidden="true">‹</span>
        </button>
        <div className="gallery-dots">
          {photos.map((s, i) => (
            <button
              key={s.label}
              type="button"
              className="gallery-dot"
              aria-label={`Foto ${i + 1} van ${photos.length}: ${s.label}`}
              aria-current={i === active || undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button type="button" className="gallery-arrow" aria-label="Volgende foto" disabled={active === photos.length - 1} onClick={() => goTo(active + 1)}>
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <p className="gallery-note">Sfeerbeelden. Foto's van het huis van Bizzy Bees volgen binnenkort.</p>
    </section>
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

// x/y: start position (% of viewport), dx/dy: drift over the full page scroll (vw/vh)
const clouds = [
  { x: 4, y: 10, w: 220, dx: 35, dy: -6 },
  { x: 62, y: 6, w: 150, dx: -25, dy: -4 },
  { x: 80, y: 34, w: 280, dx: 45, dy: -12 },
  { x: -18, y: 48, w: 320, dx: 70, dy: -16 },
  { x: 40, y: 70, w: 180, dx: -40, dy: -8 },
  { x: 92, y: 80, w: 240, dx: -60, dy: -14 },
]

function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      {clouds.map((c, i) => (
        <svg
          key={i}
          className="cloud"
          viewBox="0 0 200 90"
          style={{ left: `${c.x}%`, top: `${c.y}%`, width: `min(${c.w}px, ${c.w / 5}vw)`, '--dx': c.dx, '--dy': c.dy } as CSSProperties}
        >
          <path d="M30 88a28 28 0 0 1-2-56 36 36 0 0 1 64-16 40 40 0 0 1 70 18 28 28 0 0 1 10 54z" />
        </svg>
      ))}
    </div>
  )
}

function App() {
  const [showMap, setShowMap] = useState(false)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const sky = document.querySelector<HTMLElement>('.sky')
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - innerHeight
      sky?.style.setProperty('--p', String(max > 0 ? scrollY / max : 0))
    }
    const onScroll = () => { frame ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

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
      <Sky />
      <a className="skip-link" href="#main">Naar inhoud</a>
      <header className="nav">
        <a href="#home" className="nav-logo">
          <img src="/img/logo-temp.png" alt="Gastouderopvang Bizzy Bees" width="120" height="64" />
        </a>
        <nav aria-label="Hoofdmenu">
          <a href="#informatie">Informatie</a>
          <a href="#over-ons">Over ons</a>
          {SHOW_GASTOUDER && <a href="#gastouder">Gastouder</a>}
          <a href="#contact" className="btn btn--small">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section id="home" className="hero">
          <div className="hero-text">
            <p className="eyebrow">Gastouderopvang in Eindhoven · 0–12 jaar</p>
            <h1>
              Nieuwsgierige geesten, <span className="hl">zorgzame harten</span>, gezonde lichamen
            </h1>
            <p className="lead">
              Bij Bizzy Bees staat de hele ontwikkeling van uw kind centraal: emotioneel, sociaal,
              intellectueel en fysiek. In een veilige, warme en huiselijke omgeving.
            </p>
            <div className="hero-cta">
              <a className="btn" href="#contact">Kom kennismaken</a>
              <a className="btn btn--ghost" href="#tarief">Bekijk tarief</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="blob">
              <img src="/img/tuin.jpg" alt="Ruime tuin met grasveld, houten schutting en een rood tuinhuis" />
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
              <p>Dagopvang, voorschoolse en naschoolse opvang voor kinderen van 0 tot 12 jaar. In een veilige, warme en gezonde omgeving.</p>
            </article>
            <article className="card reveal">
              <span className="card-icon" aria-hidden="true">⏰</span>
              <h3>Openingstijden</h3>
              <p><strong>08:00 – 18:00</strong> op schooldagen.</p>
              <p>Eerder of later nodig? In overleg en op basis van beschikbaarheid denken we graag mee.</p>
            </article>
            <article id="tarief" className="card card--accent reveal">
              <span className="card-icon" aria-hidden="true">🍎</span>
              <h3>Tarief</h3>
              <p className="price">€ 8,85 <small>per uur</small></p>
              <p>Inclusief warme maaltijd, vers fruit en melk. <strong>Geen</strong> extra kosten voor flexibele uren.</p>
              {/* shortcut: no LRK number yet; add it with a link to the register (landelijkregisterkinderopvang.nl) once known. */}
              <p>LRK-geregistreerd, dus u kunt <strong>kinderopvangtoeslag</strong> aanvragen.</p>
            </article>
          </div>
        </section>

        <Gallery />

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

        {SHOW_GASTOUDER && <section id="gastouder" className="section owner">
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
        </section>}

        <section id="contact" className="section contact">
          <div className="contact-card reveal">
            <h2>Kom gezellig kennismaken</h2>
            <p>We vertellen u graag meer over Bizzy Bees. Neem contact op of kom eens langs.</p>
            <ul className="contact-list">
              <li>
                <span aria-hidden="true">📍</span>
                <div>
                  {ADDRESS}
                  <div className="map-links">
                    <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noopener noreferrer">
                      Route plannen
                    </a>
                    <button type="button" className="link-button" aria-expanded={showMap} onClick={() => setShowMap(!showMap)}>
                      {showMap ? 'Kaart verbergen' : 'Kaart tonen'}
                    </button>
                  </div>
                  {!showMap && <small className="map-note">De kaart komt van Google Maps. Google kan daarbij gegevens verzamelen.</small>}
                </div>
              </li>
              <li><span aria-hidden="true">✉️</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><span aria-hidden="true">📞</span><a href={`tel:${PHONE}`}>+31 (0)6 43 59 27 80</a></li>
            </ul>
            {showMap && (
              <iframe
                className="map"
                title="Kaart: Bizzy Bees, Buitendreef 7 Eindhoven"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&z=15&output=embed`}
              />
            )}
            <div className="hero-cta">
              <a className="btn" href={MAILTO}>Stuur een e-mail</a>
              <a className="btn btn--ghost" href={`tel:${PHONE}`}>Bel ons</a>
            </div>
          </div>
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
