import { useEffect, useRef, useState } from 'react'

/* --------------------------------------------------------------------------
   Une photo se pose : la teinte du cliché tient le cadre, puis l'image arrive
   en fondu. Le héros est exclu — il est le LCP, on ne l'anime pas.
   -------------------------------------------------------------------------- */
function Photo({
  src,
  avif,
  width,
  height,
  alt = '',
  eager = false,
  shape = 'petal',
  tone = 'terracotta',
}) {
  const ref = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const img = ref.current
    if (img?.complete && img.naturalWidth > 0) setReady(true)
  }, [])

  return (
    <span className={`photo photo--${shape} photo--${tone}${ready ? ' is-ready' : ''}`}>
      <span className="photo__placeholder" aria-hidden="true">
        <span className="photo__placeholder-mark" />
      </span>
      <picture>
        {avif ? <source type="image/avif" srcSet={avif} /> : null}
        <img
          ref={ref}
          src={src}
          width={width}
          height={height}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          className="photo__img"
          onLoad={() => setReady(true)}
          onError={() => setReady(true)}
        />
      </picture>
    </span>
  )
}

function LogoMark({ className = '' }) {
  return (
    <svg
      className={`logo-mark${className ? ` ${className}` : ''}`}
      viewBox="0 0 48 48"
      role="img"
      aria-label="Symbole Mfoa"
      focusable="false"
    >
      <path
        className="logo-mark__bean"
        d="M18.2 4.2C10.5 6.8 6.1 13.5 7 21.2c.8 7.1 5.1 12.7 11.6 15.3 5.7-3.2 9.3-9 9.5-15.8.2-7.4-3.3-13.9-9.9-16.5Z"
      />
      <path
        className="logo-mark__leaf"
        d="M25.2 40.5c1.7-12.6 8.8-24.4 19.2-33.3 1 12.6-3.1 23.1-11.9 29-2.5 1.7-4.9 3-7.3 4.3Z"
      />
      <path className="logo-mark__vein" d="M28.8 34.9c3.4-6 8.3-11.4 14.1-15.8" />
    </svg>
  )
}

/* --------------------------------------------------------------------------
   Données de la maison
   -------------------------------------------------------------------------- */

const NAV = [
  { id: 'cafe', label: 'Le café', index: '01' },
  { id: 'carte', label: 'La carte', index: '02' },
  { id: 'maison', label: 'La maison', index: '03' },
  { id: 'lieu', label: 'Nous trouver', index: '04' },
]

const SPECIALTIES = [
  {
    name: 'Espresso du jour',
    desc: 'Un lot unique, moulu à la commande. Court, dense, avec une pointe d’agrume quand le grain est d’Éthiopie.',
  },
  {
    name: 'Filtre lent, V60',
    desc: 'Quatre minutes d’infusion pour un café long et clair. C’est la tasse qu’on prend quand on reste un moment.',
  },
  {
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

const VOICES = [
  {
    text: 'Le seul endroit où je peux travailler deux heures sans qu’on me presse de partir. Le filtre du matin est une merveille.',
    name: 'Nadia M.',
    role: 'Architecte, Bacongo',
  },
  {
    text: 'On y va le samedi en famille. Les enfants prennent les pancakes, moi le plantain. Personne ne repart mécontent.',
    name: 'Patrick O.',
    role: 'Enseignant, Poto-Poto',
  },
  {
    text: 'J’ai retrouvé un vrai café de spécialité à deux pas du marché. Le latte est meilleur que dans la plupart des capitales où j’ai vécu.',
    name: 'Awa K.',
    role: 'Consultante, en mission à Brazzaville',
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

function SectionTransition({ to, direction = 'left', motif = 'curve' }) {
  return (
    <div
      className={`section-transition section-transition--${to} section-transition--${direction} reveal`}
      aria-hidden="true"
    >
      <span className="section-transition__curve" />
      {motif === 'flower' ? (
        <span className="section-transition__flower">
          <span className="section-transition__petal" />
          <span className="section-transition__petal" />
          <span className="section-transition__petal" />
          <span className="section-transition__petal" />
          <span className="section-transition__flower-core" />
        </span>
      ) : null}
    </div>
  )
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
  const burgerRef = useRef(null)
  const panelRef = useRef(null)
  const navWasOpen = useRef(false)

  useReveal()

  useEffect(() => {
    if (!navOpen) {
      // On ne rend le focus au bouton que si le panneau vient d'être refermé :
      // au premier rendu, voler le focus serait déroutant.
      if (navWasOpen.current) {
        navWasOpen.current = false
        burgerRef.current?.focus()
      }
      return
    }

    navWasOpen.current = true

    // La visibilité du panneau bascule en début de transition : on attend
    // une image pour que le premier lien soit réellement focusable.
    const raf = requestAnimationFrame(() => {
      panelRef.current?.querySelector('a[href]')?.focus()
    })

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setNavOpen(false)
        return
      }
      if (event.key !== 'Tab') return

      // Le panneau couvre la page : la tabulation tourne entre l'en-tête
      // (marque, bouton) et les liens du panneau, sans filer derrière.
      const focusables = [
        ...document.querySelectorAll(
          '.site-header a[href], .site-header button, #menu-mobile a[href]',
        ),
      ].filter((el) => el.getClientRects().length > 0)
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 992) setNavOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    document.body.style.overflow = 'hidden'

    return () => {
      cancelAnimationFrame(raf)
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
            <LogoMark />
            <span className="wordmark__lockup">
              <span className="wordmark__name">Mfoa</span>
              <span className="wordmark__sub">Café · Brunch</span>
            </span>
          </a>

          <nav className="nav" aria-label="Navigation principale">
            {NAV.map((item) => (
              <a key={item.id} className="nav__link" href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a className="btn btn--sm header__cta" href={WHATSAPP} target="_blank" rel="noreferrer">
              <IconWhatsApp className="btn__icon" />
              Réserver
            </a>
            <button
              className="burger"
              type="button"
              ref={burgerRef}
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
      <div className="nav-panel" id="menu-mobile" data-open={navOpen} ref={panelRef}>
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

      <main id="contenu" inert={navOpen}>
        {/* -------------------------------------------------------------- Héros */}
        <section className="hero" id="haut">
          <div className="hero__bg" aria-hidden="true">
            <Photo
              src="/images/hero.jpg"
              avif="/images/hero.avif"
              width="1000"
              height="1333"
              alt=""
              eager
              shape="orbit"
              tone="cream"
            />
          </div>

          <div className="hero__inner">
            <div className="hero__copy">
              <p className="hero__place">42 avenue de la Paix — Poto-Poto, Brazzaville</p>

              <h1 className="hero__title">
                Ici, le café prend <em>son temps</em>.
              </h1>

              <p className="hero__text">
                Torréfaction locale, brunch jusqu’à 15 h et une grande table au calme, à deux pas du
                marché. On vous garde une place.
              </p>

              <div className="hero__actions">
                <a className="btn btn--light" href="#carte">
                  Voir la carte
                  <IconArrow className="btn__icon" />
                </a>
                <a className="btn btn--outline-light" href={WHATSAPP} target="_blank" rel="noreferrer">
                  <IconWhatsApp className="btn__icon" />
                  Réserver une table
                </a>
              </div>
            </div>

            <div className="hero__foot">
              <ul className="hero__facts">
                <li>Ouvert 7 h – 19 h</li>
                <li>Brunch jusqu’à 15 h</li>
                <li>Torréfié sur place</li>
              </ul>
              <p className="hero__since">Depuis 2019</p>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ Bandeau service */}
        <div className="ledger">
          <div className="shell ledger__grid">
            <div className="ledger__item">
              <p className="ledger__key">Torréfaction</p>
              <p className="ledger__val">Chaque mardi, dans l’arrière-cour.</p>
            </div>
            <div className="ledger__item">
              <p className="ledger__key">Brunch</p>
              <p className="ledger__val">Tous les jours, jusqu’à 15 h.</p>
            </div>
            <div className="ledger__item">
              <p className="ledger__key">Le lieu</p>
              <p className="ledger__val">Poto-Poto, avenue de la Paix.</p>
            </div>
            <div className="ledger__item">
              <p className="ledger__key">Nous joindre</p>
              <p className="ledger__val">
                <a href={WHATSAPP} target="_blank" rel="noreferrer">
                  WhatsApp, réponse dans l’heure.
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------- Le café */}
        <section className="section cafe" id="cafe" aria-labelledby="cafe-title">
          <div className="shell cafe__grid">
            <div className="cafe__intro reveal">
              <h2 className="display section-title" id="cafe-title">
                Trois façons de boire notre grain.
              </h2>

              <p className="cafe__opening">
                Nous torréfions par petits lots, chaque mardi, dans l’arrière-cour. Ce que vous buvez
                cette semaine était encore vert il y a dix jours.
              </p>

              <blockquote className="cafe__quote">
                Un bon café ne se presse pas. Ni le grain, ni la tasse, ni la personne qui la boit.
              </blockquote>

              <a className="link-arrow" href="#carte">
                Voir toute la carte
                <IconArrow />
              </a>
            </div>

            <div className="specialties reveal" style={{ '--delay': '120ms' }}>
              {SPECIALTIES.map((item) => (
                <article className="specialty" key={item.name}>
                  <h3 className="specialty__name">{item.name}</h3>
                  <p className="specialty__desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SectionTransition to="forest" direction="right" motif="flower" />

        {/* ------------------------------------------------------------ La carte */}
        <section className="menu" id="carte" aria-labelledby="carte-title">
          <div className="menu__bg" aria-hidden="true">
            <Photo
              src="/images/brunch.jpg"
              avif="/images/brunch.avif"
              width="1000"
              height="1000"
              alt=""
              shape="stone"
              tone="ochre"
            />
          </div>

          <div className="shell">
            <div className="menu__sheet">
              <header className="menu__head reveal">
                <h2 className="display section-title" id="carte-title">
                  Ce qu’on sert, et à quel prix.
                </h2>
                <p className="lead">
                  Prix en francs CFA, service compris. La carte suit les arrivages : certains plats
                  disparaissent une semaine, puis reviennent.
                </p>
              </header>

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
                    Allergies ou régime particulier ? Dites-le nous, la cuisine s’adapte presque
                    toujours.
                  </p>
                  <a className="btn btn--ghost" href={WHATSAPP} target="_blank" rel="noreferrer">
                    <IconWhatsApp className="btn__icon" />
                    Demander la carte du jour
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionTransition to="paper" direction="left" />

        {/* ------------------------------------------------------------ Galerie */}
        <section className="section spread" aria-labelledby="galerie-title">
          <div className="shell">
            <div className="spread__head reveal">
              <h2 className="display section-title" id="galerie-title">
                Ce qui sort de la cuisine.
              </h2>
              <p className="lead">
                Des assiettes franches, des produits du marché, et beaucoup de beurre. Rien de
                compliqué : c’est justement ce qui prend du temps.
              </p>
            </div>

            <div className="spread__grid">
              <figure className="spread__fig spread__fig--a reveal">
                <div className="spread__frame">
                  <Photo
                    src="/images/latte.jpg"
                    avif="/images/latte.avif"
                    width="900"
                    height="1200"
                    alt="Un barista verse le lait dans une tasse pour dessiner une rosette de latte art."
                    shape="petal"
                    tone="terracotta"
                  />
                </div>
                <figcaption className="spread__cap">
                  <em>Latte signature</em> — lait entier, cannelle de Ceylan
                </figcaption>
              </figure>

              <figure className="spread__fig spread__fig--b reveal" style={{ '--delay': '100ms' }}>
                <div className="spread__frame">
                  <Photo
                    src="/images/brunch.jpg"
                    avif="/images/brunch.avif"
                    width="1000"
                    height="1000"
                    alt="Assiette de brunch : tartines au levain, avocat, œufs pochés, tomates rôties et plantain grillé, avec un latte."
                    shape="leaf"
                    tone="forest"
                  />
                </div>
                <figcaption className="spread__cap">
                  <em>Le brunch</em> — servi jusqu’à 15 h
                </figcaption>
              </figure>

              <figure className="spread__fig spread__fig--c reveal" style={{ '--delay': '160ms' }}>
                <div className="spread__frame">
                  <Photo
                    src="/images/patisserie.jpg"
                    avif="/images/patisserie.avif"
                    width="1300"
                    height="975"
                    alt="Comptoir de pâtisseries : croissants, brioches, cookies et tartes aux fruits tropicaux sous cloche."
                    shape="ribbon"
                    tone="ochre"
                  />
                </div>
                <figcaption className="spread__cap">
                  <em>Le comptoir du matin</em> — sorties du four à 7 h
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <SectionTransition to="paper-2" direction="right" motif="flower" />

        {/* ------------------------------------------------------------ La maison */}
        <section className="house" id="maison" aria-labelledby="maison-title">
          <div className="house__grid">
            <div className="house__media reveal">
              <Photo
                src="/images/patisserie.jpg"
                avif="/images/patisserie.avif"
                width="1300"
                height="975"
                alt="Pâtisseries et viennoiseries disposées sur le comptoir en bois du café."
                shape="drop"
                tone="terracotta-deep"
              />
            </div>

            <div className="house__copy reveal" style={{ '--delay': '100ms' }}>
              <h2 className="display section-title" id="maison-title">
                Une cour, deux manguiers, et beaucoup de patience.
              </h2>

              <div className="house__body">
                <p className="house__opening">
                  Mfoa a ouvert en 2019 dans une ancienne quincaillerie de Poto-Poto. On a gardé les
                  murs épais, ajouté des tables longues et installé le torréfacteur au fond, là où
                  l’on peut le voir travailler.
                </p>
                <p>
                  Le matin, la salle sent le pain grillé et le café vert qui chauffe. L’après-midi,
                  elle devient un bureau : <strong>personne ne vous demandera de libérer la
                  table</strong>.
                </p>
                <p>
                  Nous achetons une partie de nos fruits au marché Total, à quelques rues d’ici, et
                  nous formons nos baristas sur place. Le reste, c’est du temps.
                </p>
              </div>

              <p className="house__facts">
                <span>Depuis 2019</span>
                <span>3 origines en rotation</span>
                <span>100 % torréfié à Brazzaville</span>
                <span>12 h de service par jour</span>
              </p>
            </div>
          </div>
        </section>

        <SectionTransition to="forest" direction="left" />

        {/* --------------------------------------------------------- Témoignages */}
        <section className="voices" aria-labelledby="voix-title">
          <div className="voices__bg" aria-hidden="true">
            <Photo
              src="/images/patisserie.jpg"
              avif="/images/patisserie.avif"
              width="1300"
              height="975"
              alt=""
              shape="leaf"
              tone="forest"
            />
          </div>

          <div className="shell">
            <h2 className="display voices__title reveal" id="voix-title">
              Ce qu’on entend à table.
            </h2>

            <figure className="voices__lead reveal" style={{ '--delay': '80ms' }}>
              <blockquote>« {VOICES[0].text} »</blockquote>
              <figcaption>
                {VOICES[0].name} — {VOICES[0].role}
              </figcaption>
            </figure>

            <div className="voices__more">
              {VOICES.slice(1).map((voice, index) => (
                <figure
                  className="voices__aside reveal"
                  key={voice.name}
                  style={{ '--delay': `${index * 90}ms` }}
                >
                  <blockquote>« {voice.text} »</blockquote>
                  <figcaption>
                    {voice.name} — {voice.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <SectionTransition to="paper" direction="right" motif="flower" />

        {/* --------------------------------------------------------- Nous trouver */}
        <section className="section visit" id="lieu" aria-labelledby="lieu-title">
          <div className="shell">
            <div className="visit__top reveal">
              <h2 className="display section-title" id="lieu-title">
                Poto-Poto, avenue de la Paix.
              </h2>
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
                <p className="visit__fine">
                  Dernière commande de cuisine un quart d’heure avant la fermeture. Fermé le 1er
                  janvier et le 15 août.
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

                <div className="visit__notes">
                  <div className="visit__note">
                    <h3>Réserver une table</h3>
                    <p>
                      Le matin, on s’installe sans réserver. Pour le brunch du week-end, un message
                      la veille suffit : dites-nous le nombre de personnes et l’heure.
                    </p>
                  </div>
                  <div className="visit__note">
                    <h3>Groupes & événements</h3>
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

        <SectionTransition to="forest-2" direction="left" />
      </main>

      {/* ------------------------------------------------------------ Pied de page */}
      <footer className="site-footer" inert={navOpen}>
        <div className="footer__bg" aria-hidden="true">
          <Photo
            src="/images/latte.jpg"
            avif="/images/latte.avif"
            width="900"
            height="1200"
            alt=""
            shape="ribbon"
            tone="ochre"
          />
        </div>

        <div className="shell">
          <div className="footer__top">
            <div className="footer__brand">
              <p className="footer__wordmark">
                <LogoMark />
                <span>Mfoa</span>
              </p>
              <p className="footer__subline">Café · Brunch</p>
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
              © 2026 Mfoa. Maquette de démonstration : le lieu, les prix et les horaires sont
              fictifs. Les quatre visuels de cette page ont été générés par IA et ne représentent
              pas l’établissement.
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
