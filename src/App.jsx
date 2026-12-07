import { useEffect, useState } from 'react'

/* --------------------------------------------------------------------------
   Données de la maison
   -------------------------------------------------------------------------- */

const NAV = [
  { id: 'cafe', label: 'Le café', index: '01' },
  { id: 'carte', label: 'La carte', index: '02' },
  { id: 'maison', label: 'La maison', index: '03' },
  { id: 'lieu', label: 'Nous trouver', index: '04' },
]

const MARQUEE = [
  'Torréfaction locale, chaque mardi',
  'Brunch servi jusqu’à 15 h',
  'Grains d’Éthiopie & du Kivu',
  'Wi-Fi et prises à chaque table',
  'Sans réservation le matin',
]

const SPECIALTIES = [
  {
    num: '01',
    name: 'Espresso du jour',
    desc: 'Un lot unique, moulu à la commande. Court, dense, avec une pointe d’agrume quand le grain est d’Éthiopie.',
  },
  {
    num: '02',
    name: 'Filtre lent, V60',
    desc: 'Quatre minutes d’infusion pour un café long et clair. C’est la tasse qu’on prend quand on reste un moment.',
  },
  {
    num: '03',
    name: 'Latte signature Mfoa',
    desc: 'Lait entier, sirop de canne très léger, cannelle de Ceylan. Le nôtre, celui qu’on ne retrouve pas ailleurs.',
  },
]

const MENU = [
  {
    id: 'cafes',
    label: 'Cafés',
    note: 'Tous nos grains sont torréfiés sur place. Les cafés sont servis en tasse de 20 cl ; le double est proposé sur demande.',
    items: [
      { name: 'Espresso du jour', desc: 'Éthiopie Guji, torréfaction claire, notes de bergamote.', price: 1500 },
      { name: 'Double espresso', desc: 'Deux extractions serrées, servi en tasse chaude.', price: 2000 },
      { name: 'Filtre lent V60', desc: 'Le grain de la semaine, infusé à la commande.', price: 3000 },
      { name: 'Cappuccino', desc: 'Mousse de lait entier, cacao amer râpé.', price: 2500 },
      { name: 'Latte signature Mfoa', desc: 'Sirop de canne légère, cannelle de Ceylan.', price: 3200 },
      { name: 'Cold brew 16 h', desc: 'Infusion à froid, servi sur glace, sans sucre.', price: 3500 },
      { name: 'Chocolat chaud maison', desc: 'Cacao du Kivu, lait entier, sans sucre ajouté.', price: 2800 },
      { name: 'Matcha latté', desc: 'Matcha cérémonial, lait entier ou avoine.', price: 3500 },
    ],
  },
  {
    id: 'brunch',
    label: 'Brunch',
    note: 'Servi tous les jours jusqu’à 15 h. Les plats sont préparés à la commande : comptez un peu de patience, c’est le principe.',
    items: [
      { name: 'Tartines avocat & œufs pochés', desc: 'Pain au levain, avocat, deux œufs, tomates rôties.', price: 6500 },
      { name: 'Plantain & haricots', desc: 'Plantain grillé, haricots à la tomate, œuf au plat, piment doux.', price: 5000 },
      { name: 'Omelette aux herbes', desc: 'Trois œufs, persil, ciboulette, salade verte croquante.', price: 4500 },
      { name: 'Pancakes à la mangue', desc: 'Pâte épaisse, mangue fraîche, sirop d’érable.', price: 5500 },
      { name: 'Bowl yaourt & fruits', desc: 'Yaourt nature, ananas, papaye, granola maison.', price: 4000 },
      { name: 'Croque Mfoa', desc: 'Jambon de dinde, fromage fondu, pain de mie au levain.', price: 5800 },
    ],
  },
  {
    id: 'patisseries',
    label: 'Pâtisseries',
    note: 'Sorties du four le matin. Quand il n’y en a plus, il n’y en a plus — c’est bon signe.',
    items: [
      { name: 'Croissant au beurre', desc: 'Feuilletage 72 h, beurre de baratte.', price: 1500 },
      { name: 'Pain au chocolat', desc: 'Deux barres de chocolat noir 70 %.', price: 1800 },
      { name: 'Brioche à la cannelle', desc: 'Brioche filante, cannelle, glaçage léger.', price: 2200 },
      { name: 'Tarte mangue & ananas', desc: 'Pâte sablée, crème d’amande, fruits du marché.', price: 2500 },
      { name: 'Cookie cacao & noix', desc: 'Cœur fondant, noix de cajou torréfiées.', price: 1500 },
      { name: 'Cheesecake fruit de la passion', desc: 'Base biscuitée, passion fraîche.', price: 3000 },
    ],
  },
]

const STATS = [
  { value: '2019', label: 'Ouverture rue des Manguiers' },
  { value: '3', label: 'Origines en rotation' },
  { value: '100 %', label: 'Torréfié à Brazzaville' },
  { value: '12 h', label: 'De service par jour' },
]

const VOICES = [
  {
    text: 'Le seul endroit où je peux travailler deux heures sans qu’on me presse de partir. Le filtre du matin est une merveille.',
    name: 'Nadia M.',
    role: 'Architecte, Bacongo',
    initials: 'NM',
  },
  {
    text: 'On y va le samedi en famille. Les enfants prennent les pancakes, moi le plantain. Personne ne repart mécontent.',
    name: 'Patrick O.',
    role: 'Enseignant, Poto-Poto',
    initials: 'PO',
  },
  {
    text: 'J’ai retrouvé un vrai café de spécialité à deux pas du marché. Le latte est meilleur que dans la plupart des capitales où j’ai vécu.',
    name: 'Awa K.',
    role: 'Consultante, en mission à Brazzaville',
    initials: 'AK',
  },
]

const HOURS = [
  { days: 'Lundi — Vendredi', short: 'Lun–Ven', open: '07:00', close: '19:00', dayIndex: [1, 2, 3, 4, 5] },
  { days: 'Samedi', short: 'Sam', open: '08:00', close: '20:00', dayIndex: [6] },
  { days: 'Dimanche', short: 'Dim', open: '09:00', close: '16:00', dayIndex: [0] },
]

const WHATSAPP = 'https://wa.me/242060000000?text=Bonjour%20Mfoa%2C%20je%20souhaite%20r%C3%A9server%20une%20table.'
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Poto-Poto%2C+Brazzaville'

/* --------------------------------------------------------------------------
   Petites icônes
   -------------------------------------------------------------------------- */

function IconWhatsApp({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.13c-.25.7-1.44 1.34-1.98 1.39-.54.05-1.05.24-3.53-.73-2.98-1.17-4.88-4.22-5.03-4.42-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.93 2.22.08.15.13.33.03.53-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.13.07.75-.18 1.45Z" />
    </svg>
  )
}

function IconArrow({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

function IconPin({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

function IconClock({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 1.8" />
    </svg>
  )
}

function IconBean({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" focusable="false">
      <ellipse cx="12" cy="12" rx="6.4" ry="9" transform="rotate(38 12 12)" />
      <path d="M7.6 16.4c2.2-1.1 6.6-5.5 8.8-8.8" />
    </svg>
  )
}

/* --------------------------------------------------------------------------
   Hooks
   -------------------------------------------------------------------------- */

function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.reveal'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-in'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}

/* --------------------------------------------------------------------------
   Utilitaires
   -------------------------------------------------------------------------- */

const formatPrice = (value) => value.toLocaleString('fr-FR')

const todayIndex = new Date().getDay()

/* --------------------------------------------------------------------------
   Page
   -------------------------------------------------------------------------- */

export default function App() {
  const scrolled = useScrolled()
  const [navOpen, setNavOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState(MENU[0].id)

  useReveal()

  useEffect(() => {
    if (!navOpen) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setNavOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 992) setNavOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
      document.body.style.overflow = ''
    }
  }, [navOpen])

  const activeMenu = MENU.find((category) => category.id === activeCategory) ?? MENU[0]

  const handleTabKey = (event, index) => {
    let next = null
    if (event.key === 'ArrowRight') next = (index + 1) % MENU.length
    if (event.key === 'ArrowLeft') next = (index - 1 + MENU.length) % MENU.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = MENU.length - 1
    if (next === null) return

    event.preventDefault()
    setActiveCategory(MENU[next].id)
    document.getElementById(`tab-${MENU[next].id}`)?.focus()
  }

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>

      {/* ---------------------------------------------------------------- En-tête */}
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="site-header__inner">
          <a className="wordmark" href="#haut" aria-label="Mfoa, retour en haut de page">
            <span className="wordmark__name">Mfoa</span>
            <span className="wordmark__dot" aria-hidden="true" />
            <span className="wordmark__sub">Poto-Poto</span>
          </a>

          <nav className="nav" aria-label="Navigation principale">
            {NAV.map((item) => (
              <a key={item.id} className="nav__link" href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a className="btn header__cta" href={WHATSAPP} target="_blank" rel="noreferrer">
              <IconWhatsApp className="btn__icon" />
              Réserver
            </a>
            <button
              className="burger"
              type="button"
              aria-expanded={navOpen}
              aria-controls="menu-mobile"
              aria-label={navOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => setNavOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Panneau de navigation mobile */}
      <div className="nav-panel" id="menu-mobile" data-open={navOpen}>
        <ul className="nav-panel__list">
          {NAV.map((item) => (
            <li key={item.id}>
              <a className="nav-panel__link" href={`#${item.id}`} onClick={() => setNavOpen(false)}>
                {item.label}
                <small>{item.index}</small>
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-panel__foot">
          <p>42 avenue de la Paix, Poto-Poto — Brazzaville</p>
          <a className="btn btn--cream" href={WHATSAPP} target="_blank" rel="noreferrer">
            <IconWhatsApp className="btn__icon" />
            Écrire sur WhatsApp
          </a>
        </div>
      </div>

      <main id="contenu">
        {/* -------------------------------------------------------------- Héros */}
        <section className="hero" id="haut">
          <div className="shell hero__grid">
            <div className="hero__copy">
              <p className="eyebrow">Poto-Poto · Brazzaville</p>

              <h1 className="display hero__title">
                Ici, le café prend <em>son temps</em>.
              </h1>

              <p className="hero__text">
                Torréfaction locale, brunch jusqu’à 15 h et une grande table au calme, à deux pas du
                marché. On vous garde une place.
              </p>

              <div className="hero__actions">
                <a className="btn" href="#carte">
                  Voir la carte
                  <IconArrow className="btn__icon" />
                </a>
                <a className="btn btn--ghost" href={WHATSAPP} target="_blank" rel="noreferrer">
                  <IconWhatsApp className="btn__icon" />
                  Réserver une table
                </a>
              </div>

              <ul className="hero__meta">
                <li>Ouvert 7 h – 19 h</li>
                <li>Brunch jusqu’à 15 h</li>
                <li>Torréfié sur place</li>
              </ul>
            </div>

            <div className="hero__media">
              <div className="hero__frame">
                <img
                  className="hero__img"
                  src="/images/hero.jpg"
                  width="1000"
                  height="1448"
                  alt="Salle du café Mfoa : murs terracotta, chaises en rotin et grandes plantes, un barista travaille derrière le comptoir."
                  fetchPriority="high"
                />
              </div>
              <p className="hero__seal">
                <IconBean />
                Torréfié ici · Poto-Poto
              </p>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ Bandeau */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            <div className="marquee__group">
              {MARQUEE.map((item) => (
                <span className="marquee__item" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <div className="marquee__group">
              {MARQUEE.map((item) => (
                <span className="marquee__item" key={`bis-${item}`}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------- Le café */}
        <section className="section" id="cafe" aria-labelledby="cafe-title">
          <div className="shell cafe__grid">
            <div className="cafe__intro reveal">
              <p className="eyebrow">Le café</p>
              <h2 className="display section-title" id="cafe-title">
                Trois façons de boire notre grain.
              </h2>
              <p className="lead">
                Nous torréfions par petits lots, chaque mardi, dans l’arrière-cour. Ce que vous buvez
                cette semaine était encore vert il y a dix jours.
              </p>
              <blockquote className="cafe__quote">
                « Un bon café ne se presse pas. Ni le grain, ni la tasse, ni la personne qui la boit. »
              </blockquote>
              <a className="link-arrow" href="#carte">
                Voir toute la carte
                <IconArrow />
              </a>
            </div>

            <div className="specialties reveal" style={{ '--delay': '120ms' }}>
              {SPECIALTIES.map((item) => (
                <article className="specialty" key={item.num}>
                  <span className="specialty__num">{item.num}</span>
                  <h3 className="specialty__name">{item.name}</h3>
                  <p className="specialty__desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ La carte */}
        <section className="section menu" id="carte" aria-labelledby="carte-title">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="eyebrow">La carte</p>
                <h2 className="display section-title" id="carte-title">
                  Ce qu’on sert, et à quel prix.
                </h2>
              </div>
              <p className="lead">
                Prix en francs CFA, service compris. La carte suit les arrivages : certains plats
                disparaissent une semaine, puis reviennent.
              </p>
            </div>

            <div className="tabs reveal" role="tablist" aria-label="Catégories de la carte">
              {MENU.map((category, index) => (
                <button
                  key={category.id}
                  className="tab"
                  type="button"
                  role="tab"
                  id={`tab-${category.id}`}
                  aria-selected={activeCategory === category.id}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={activeCategory === category.id ? 0 : -1}
                  onClick={() => setActiveCategory(category.id)}
                  onKeyDown={(event) => handleTabKey(event, index)}
                >
                  {category.label}
                  <span className="tab__count">{category.items.length}</span>
                </button>
              ))}
            </div>

            <div
              className="menu__panel"
              role="tabpanel"
              id={`panel-${activeMenu.id}`}
              aria-labelledby={`tab-${activeMenu.id}`}
              tabIndex={0}
            >
              <p className="menu__note">{activeMenu.note}</p>

              <ul className="menu__list" key={activeMenu.id}>
                {activeMenu.items.map((item) => (
                  <li className="menu__item" key={item.name}>
                    <h3 className="menu__name">{item.name}</h3>
                    <span className="menu__dots" aria-hidden="true" />
                    <p className="menu__price">
                      {formatPrice(item.price)}
                      <small>FCFA</small>
                    </p>
                    <p className="menu__desc">{item.desc}</p>
                  </li>
                ))}
              </ul>

              <div className="menu__foot">
                <p>
                  Allergies ou régime particulier ? Dites-le nous, la cuisine s’adapte presque toujours.
                </p>
                <a className="btn btn--ghost" href={WHATSAPP} target="_blank" rel="noreferrer">
                  <IconWhatsApp className="btn__icon" />
                  Demander la carte du jour
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ Galerie */}
        <section className="section" aria-labelledby="galerie-title">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="eyebrow">En images</p>
                <h2 className="display section-title" id="galerie-title">
                  Ce qui sort de la cuisine.
                </h2>
              </div>
              <p className="lead">
                Des assiettes franches, des produits du marché, et beaucoup de beurre. Rien de
                compliqué : c’est justement ce qui prend du temps.
              </p>
            </div>

            <div className="gallery">
              <figure className="gallery__cell gallery__cell--a reveal">
                <div className="gallery__item gallery__item--tall">
                  <img
                    src="/images/latte.jpg"
                    width="900"
                    height="1200"
                    loading="lazy"
                    alt="Un barista verse le lait dans une tasse pour dessiner une rosette de latte art."
                  />
                </div>
                <figcaption className="gallery__cap">
                  <span>Latte signature</span>
                  <span>Lait entier, cannelle</span>
                </figcaption>
              </figure>

              <figure className="gallery__cell gallery__cell--b reveal" style={{ '--delay': '100ms' }}>
                <div className="gallery__item">
                  <img
                    src="/images/brunch.jpg"
                    width="1000"
                    height="1000"
                    loading="lazy"
                    alt="Assiette de brunch : tartines au levain, avocat, œufs pochés, tomates rôties et plantain grillé, avec un latte."
                  />
                </div>
                <figcaption className="gallery__cap">
                  <span>Le brunch</span>
                  <span>Servi jusqu’à 15 h</span>
                </figcaption>
              </figure>

              <figure className="gallery__cell gallery__cell--c reveal" style={{ '--delay': '160ms' }}>
                <div className="gallery__item">
                  <img
                    src="/images/patisserie.jpg"
                    width="1300"
                    height="975"
                    loading="lazy"
                    alt="Comptoir de pâtisseries : croissants, brioches, cookies et tartes aux fruits tropicaux sous cloche."
                  />
                </div>
                <figcaption className="gallery__cap">
                  <span>Le comptoir du matin</span>
                  <span>Sorties du four à 7 h</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ La maison */}
        <section className="section house" id="maison" aria-labelledby="maison-title">
          <div className="shell house__grid">
            <div className="house__media reveal">
              <img
                src="/images/patisserie.jpg"
                width="1300"
                height="975"
                loading="lazy"
                alt="Pâtisseries et viennoiseries disposées sur le comptoir en bois du café."
              />
            </div>

            <div className="house__copy reveal" style={{ '--delay': '100ms' }}>
              <p className="eyebrow">La maison</p>
              <h2 className="display section-title" id="maison-title">
                Une cour, deux manguiers, et beaucoup de patience.
              </h2>

              <div className="house__body">
                <p>
                  Mfoa a ouvert en 2019 dans une ancienne quincaillerie de Poto-Poto. On a gardé les
                  murs épais, ajouté des tables longues et installé le torréfacteur au fond, là où l’on
                  peut le voir travailler.
                </p>
                <p>
                  Le matin, la salle sent le pain grillé et le café vert qui chauffe. L’après-midi, elle
                  devient un bureau : <strong>personne ne vous demandera de libérer la table</strong>.
                </p>
                <p>
                  Nous achetons une partie de nos fruits au marché Total, à quelques rues d’ici, et nous
                  formons nos baristas sur place. Le reste, c’est du temps.
                </p>
              </div>

              <div className="stats">
                {STATS.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <p className="stat__value">{stat.value}</p>
                    <p className="stat__label">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------- Témoignages */}
        <section className="section voices" aria-labelledby="voix-title">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="eyebrow eyebrow--cream">On en parle</p>
                <h2 className="display section-title" id="voix-title">
                  Ce qu’on entend à table.
                </h2>
              </div>
              <p className="lead" style={{ color: 'rgba(241, 232, 215, 0.72)' }}>
                Trois habitués, trois raisons de revenir. Les prénoms sont réels, les rôles aussi.
              </p>
            </div>

            <div className="voices__grid">
              {VOICES.map((voice, index) => (
                <figure
                  className="voice reveal"
                  key={voice.name}
                  style={{ '--delay': `${index * 90}ms` }}
                >
                  <span className="voice__mark" aria-hidden="true">
                    “
                  </span>
                  <blockquote className="voice__text">{voice.text}</blockquote>
                  <figcaption className="voice__who">
                    <span className="voice__initials" aria-hidden="true">
                      {voice.initials}
                    </span>
                    <span>
                      <span className="voice__name">{voice.name}</span>
                      <br />
                      <span className="voice__role">{voice.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------- Nous trouver */}
        <section className="section" id="lieu" aria-labelledby="lieu-title">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="eyebrow">Nous trouver</p>
                <h2 className="display section-title" id="lieu-title">
                  Poto-Poto, avenue de la Paix.
                </h2>
              </div>
              <p className="lead">
                À cinq minutes du marché Total, à pied. La porte est peinte en vert forêt ; si vous
                voyez les manguiers, vous y êtes.
              </p>
            </div>

            <div className="visit__grid">
              <div className="visit__col reveal">
                <p className="visit__label">Horaires</p>
                <dl className="hours">
                  {HOURS.map((row) => {
                    const isToday = row.dayIndex.includes(todayIndex)
                    return (
                      <div
                        className={`hours__row${isToday ? ' hours__row--today' : ''}`}
                        key={row.days}
                      >
                        <dt>{row.days}</dt>
                        <dd>
                          {row.open} – {row.close}
                        </dd>
                      </div>
                    )
                  })}
                  <div className="hours__row">
                    <dt>Brunch</dt>
                    <dd>07:00 – 15:00</dd>
                  </div>
                </dl>
                <p style={{ fontSize: '0.8125rem', color: 'var(--ink-mute)' }}>
                  Dernière commande de cuisine un quart d’heure avant la fermeture. Fermé le 1er janvier
                  et le 15 août.
                </p>
              </div>

              <div className="visit__col reveal" style={{ '--delay': '100ms' }}>
                <p className="visit__label">Adresse</p>
                <address className="visit__address">
                  42 avenue de la Paix
                  <br />
                  Poto-Poto, Brazzaville
                  <span>République du Congo · +242 06 000 00 00</span>
                </address>

                <div className="visit__actions">
                  <a className="btn" href={MAPS} target="_blank" rel="noreferrer">
                    <IconPin className="btn__icon" />
                    Ouvrir l’itinéraire
                  </a>
                  <a className="btn btn--ghost" href={WHATSAPP} target="_blank" rel="noreferrer">
                    <IconWhatsApp className="btn__icon" />
                    Écrire sur WhatsApp
                  </a>
                </div>

                <div className="visit__card">
                  <div>
                    <h3>Réserver une table</h3>
                    <p>
                      Le matin, on s’installe sans réserver. Pour le brunch du week-end, un message la
                      veille suffit : dites-nous le nombre de personnes et l’heure.
                    </p>
                  </div>
                  <div>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <IconClock className="btn__icon" style={{ width: '1rem', height: '1rem' }} />
                      Groupes & événements
                    </h3>
                    <p>
                      La salle du fond accueille jusqu’à 20 personnes, sur demande. Nous privatisons
                      aussi le café certains soirs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ------------------------------------------------------------ Pied de page */}
      <footer className="site-footer">
        <div className="shell">
          <div className="footer__top">
            <div className="footer__brand">
              <p className="footer__wordmark">Mfoa</p>
              <p className="footer__tag">
                Café de spécialité et brunch, torréfiés à Brazzaville. Poto-Poto, avenue de la Paix.
              </p>
              <a className="btn btn--on-dark" href={WHATSAPP} target="_blank" rel="noreferrer">
                <IconWhatsApp className="btn__icon" />
                Nous écrire
              </a>
            </div>

            <div className="footer__cols">
              <div className="footer__col">
                <h4>Le lieu</h4>
                <p>
                  42 avenue de la Paix
                  <br />
                  Poto-Poto, Brazzaville
                </p>
                <a href={MAPS} target="_blank" rel="noreferrer">
                  Itinéraire
                </a>
              </div>

              <div className="footer__col">
                <h4>Horaires</h4>
                <p>Lun–Ven · 07:00 – 19:00</p>
                <p>Samedi · 08:00 – 20:00</p>
                <p>Dimanche · 09:00 – 16:00</p>
              </div>

              <div className="footer__col">
                <h4>Contact</h4>
                <a href={WHATSAPP} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                <a href="tel:+242060000000">+242 06 000 00 00</a>
                <a href="mailto:bonjour@mfoa.cg">bonjour@mfoa.cg</a>
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <p>
              © 2026 Mfoa. Maquette de démonstration : le lieu, les prix et les horaires sont fictifs.
              Les quatre visuels de cette page ont été générés par IA et ne représentent pas
              l’établissement.
            </p>
            <p>
              <a href="#haut">Retour en haut</a> · Fait à Brazzaville
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
