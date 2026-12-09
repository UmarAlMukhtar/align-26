import React, { useEffect, useRef, useState } from 'react'
import ReactDOM from 'react-dom/client'
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react'
import { ArrowUpRight, CalendarDays, Hand, Instagram, Linkedin, MapPin, Plus, X } from 'lucide-react'
import './styles.css'
import './footer.css'
import './motion.css'
import './green-pattern.css'
import './branding.css'

const ease = [0.16, 1, 0.3, 1]
const loaderEaseOut = [0.22, 0.61, 0.36, 1]
const registrationUrl = 'https://luma.com/event/evt-IoNI4f9zYe4N9zd'
const reveal = { initial: { opacity: 0, y: 28, filter: 'blur(8px)' }, whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' }, viewport: { once: true, amount: 0.18 }, transition: { duration: .85, ease } }
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=LBS+College+of+Engineering%2C+Povval%2C+Kasaragod%2C+Kerala+671542'
const mapsEmbedUrl = 'https://www.openstreetmap.org/export/embed.html?bbox=75.07703%2C12.50133%2C75.08453%2C12.50583&layer=mapnik&marker=12.50358%2C75.08078'

const timeline = [
  ['09:30', 'Registration & Reporting', 'Participant arrival, reporting and attendance.'],
  ['10:15', 'Inaugural Ceremony', 'Opening with institutional leaders, IEEE faculty advisors, speakers, student leadership and invited dignitaries.'],
  ['11:00', 'Industry Panel Discussion', 'Bridging Academia and Industry for Future-Ready Engineering Professionals. Perspectives from industry, startups and academia.'],
  ['12:00', 'Lunch Break', 'Lunch and refreshments for registered participants.'],
  ['13:15', 'IEEE IAS Distinguished Lecture', 'A session under the IEEE IAS Distinguished Lecturer Program.'],
  ['15:00', 'Technical Quiz & Closing', 'An individual technical quiz based on the day’s concepts, followed by recognition and closing remarks.']
]

const organizerCredit = 'IEEE IAS SBC, IEEE SB LBSCEK & IEEE IA/IE/PELS Joint Chapter Kerala'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const [loaderHoldFinished, setLoaderHoldFinished] = useState(false)
  const [loaderFinished, setLoaderFinished] = useState(false)
  const [overDarkSection, setOverDarkSection] = useState(false)
  const headerLogo = useRef(null)

  useEffect(() => {
    if (reduceMotion) return
    const timeout = window.setTimeout(() => setLoaderHoldFinished(true), 850)
    return () => window.clearTimeout(timeout)
  }, [reduceMotion])

  useEffect(() => {
    const darkSections = document.querySelectorAll('.darkSection, .siteFooter')
    let observer

    const observeLogoBackground = () => {
      observer?.disconnect()
      const logo = headerLogo.current
      const midpoint = Math.floor(logo.offsetTop + logo.offsetHeight / 2)
      const bottomInset = Math.max(0, document.documentElement.clientHeight - midpoint - 1)
      const sectionsBehindLogo = new Set()

      observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) sectionsBehindLogo.add(target)
          else sectionsBehindLogo.delete(target)
        }
        setOverDarkSection(sectionsBehindLogo.size > 0)
      }, {
        // Narrow the viewport to a one-pixel strip through the fixed logo.
        rootMargin: `-${midpoint}px 0px -${bottomInset}px 0px`,
      })

      darkSections.forEach(section => observer.observe(section))
    }

    observeLogoBackground()
    window.addEventListener('resize', observeLogoBackground)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', observeLogoBackground)
    }
  }, [])

  const navigation = [
    ['About', '#about'], ['Program', '#program'], ['Distinguished Lecture', '#distinguished-lecture'],
    ['Why Attend', '#why-attend'], ['Venue', '#venue'], ['FAQ', '#faq'],
  ]

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence onExitComplete={() => setLoaderFinished(true)}>
        {!loaderHoldFinished && !reduceMotion && <motion.div className="siteLoader" aria-hidden="true">
          <motion.div className="siteLoaderHalf" exit={{ y: '-100%' }} transition={{ duration: .78, ease: loaderEaseOut }} />
          <motion.div className="siteLoaderHalf" exit={{ y: '100%' }} transition={{ duration: .78, ease: loaderEaseOut }} />
          <motion.img className="siteLoaderWordmark" src="/align-wordmark-white.webp" alt="" width="1571" height="269" exit={{ opacity: 0 }} transition={{ duration: .25, ease: loaderEaseOut }} />
          <motion.div className="siteLoaderIndicator" exit={{ opacity: 0 }} transition={{ duration: .2 }}>
            <span />
          </motion.div>
        </motion.div>}
      </AnimatePresence>
      <style>{`.menuButton{border:0;cursor:pointer;font-family:inherit}.menuPanel{position:fixed;z-index:45;top:72px;right:16px;width:min(360px,calc(100vw - 32px));background:#050505;color:#fff;border-radius:22px;box-shadow:0 22px 60px rgba(0,0,0,.24);padding:18px}.menuPanelInner{display:flex;flex-direction:column;gap:18px}.menuLabel{font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:#888}.menuLinks{display:grid;gap:3px}.menuLinks a{display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #242424;font-size:18px;font-weight:400;letter-spacing:-.025em;text-decoration:none}.menuLinks a span{font-size:14px;color:#aaa}.menuNotice{font-size:12px;color:#aaa;line-height:1.45}@media(min-width:768px){.menuPanel{top:84px;right:32px;width:390px}}`}</style>
      <motion.nav initial={{y:-16, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:.8, ease}}>
        <div className="cluster">
          <a ref={headerLogo} className="logo" href="#top" aria-label="ALIGN ’26 home">
            <img className="navWordmark" src={overDarkSection ? '/align-wordmark-white.webp' : '/align-wordmark-dark.webp'} alt="" width="1571" height="269" />
          </a>
          <div className="pill desktopOnly"><span>Industry Connect</span><span>Distinguished Lecture</span></div>
        </div>
        <div className="cluster">
          <a className="iasHeaderLogo desktopOnly" href="https://ieeeiaslbscek.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="IEEE Industry Applications Society LBSCEK website">
            <img src="/ieee-ias-primary-logo.png" alt="IEEE Industry Applications Society" width="1875" height="521" />
          </a>
          <motion.button
            className="pill dark menuButton"
            type="button"
            onClick={() => setMenuOpen(open => !open)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
          >
            <motion.span
              className="circle"
              aria-hidden="true"
              animate={{ rotate: menuOpen && !reduceMotion ? 45 : 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 21 }}
            >
              {menuOpen && reduceMotion ? <X size={12} strokeWidth={3} /> : <Plus size={12} strokeWidth={3} />}
            </motion.span>
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu"
            className="menuPanel"
            style={{ transformOrigin: 'top right' }}
            initial={{ opacity: 0, scale: 0.85, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -8, transition: { duration: 0.18, ease } }}
            transition={{
              type: 'spring',
              stiffness: 380,
              damping: 21,
              opacity: { duration: 0.16 },
            }}
          >
            <div className="menuPanelInner">
              <span className="menuLabel">Navigate</span>
              <div className="menuLinks">{navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<span>↗</span></a>)}</div>
              <a className="menuNotice" href={registrationUrl} data-luma-action="checkout" data-luma-event-id="evt-IoNI4f9zYe4N9zd" onClick={() => setMenuOpen(false)}>Register for ALIGN ’26</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <link rel="preconnect" href="https://embed.lu.ma" />
      <link rel="preconnect" href="https://luma.com" />
      <script
        id="luma-checkout"
        src="https://embed.lu.ma/checkout-button.js"
        async
        onLoad={() => window.luma?.initCheckout()}
      />

      <main>
        <section className="hero" id="top">
          <motion.div className="videoWrap" initial={{opacity:0, scale:1.05}} animate={{opacity:1, scale:1}} transition={{duration:1.8, ease}}>
            <video autoPlay muted loop playsInline src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4"/>
            <div className="veil"/>
          </motion.div>

          <div className="heroFooter">
            <div className="footGrid">
              <motion.div
                initial={false}
                animate={loaderFinished || reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: reduceMotion ? 0 : .72, ease: loaderEaseOut }}
              >
                <h1>
                  <img className="heroWordmark" src="/align-poster-logo.webp" alt="ALIGN ’26 — Academia Linking Industry for Growth & Networks" width="1571" height="350" fetchPriority="high" />
                </h1>
                <p className="heroDescription">IEEE IAS Industry–Academia Connect</p>
                <p className="eventDate"><time dateTime="2026-12-18">Friday, 18 December 2026</time> · 9:30 AM–5:00 PM IST · LBS College of Engineering, Kasaragod</p>
                <div className="mobileEventDetails">
                  <div>
                    <CalendarDays size={20} aria-hidden="true" />
                    <p><time dateTime="2026-12-18">Friday, 18 December 2026</time><span>9:30 AM–5:00 PM IST</span></p>
                  </div>
                  <div>
                    <MapPin size={20} aria-hidden="true" />
                    <p>LBS College of Engineering, Kasaragod</p>
                  </div>
                </div>
                <div className="buttons">
                  <a
                    className="btn primary registrationButton"
                    href={registrationUrl}
                    data-luma-action="checkout"
                    data-luma-event-id="evt-IoNI4f9zYe4N9zd"
                  >
                    Register for ALIGN ’26 <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <a className="btn secondary" href="#program">View the program</a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="content" id="about">
          <div className="shell">
            <h2 className="sectionTitle">About ALIGN ’26</h2>
            <p className="lead">ALIGN ’26 brings students and faculty together with engineers and startup founders for an industry panel, an IEEE IAS Distinguished Lecture and an individual technical quiz.</p>
            <p className="aboutOrganizers"><strong>Jointly organized by</strong><br />{organizerCredit}</p>
            <ul className="partnerLogos" aria-label="IEEE partners" role="list">
              <li><img src="/ieee-wordmark.png" alt="IEEE" width="1192" height="348" loading="lazy" /></li>
              <li><img src="/ieee-joint-chapter-kerala.png" alt="IEEE IA, IE and PELS Joint Chapter Kerala" width="960" height="300" loading="lazy" /></li>
              <li><img src="/ieee-student-branch-lbscek.png" alt="IEEE Student Branch LBSCEK" width="557" height="390" loading="lazy" /></li>
              <li><img className="partnerLogoIas" src="/ieee-ias-primary-logo.png" alt="IEEE Industry Applications Society" width="1875" height="521" loading="lazy" /></li>
            </ul>
          </div>
        </section>

        <section className="content" id="program">
          <div className="shell">
            <h2 className="sectionTitle">Event schedule</h2>
            <div className="program">
              {timeline.map(([time,title,text]) => (
                <motion.div className="row" key={time+title} {...reveal}>
                  <div className="time">{time}</div>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="content darkSection">
          <div className="shell">
            <h2 className="sectionTitle">Industry panel</h2>
            <p className="lead">How does an engineering degree prepare students for their first industry role? The panel brings together an industry professional, a startup founder and a faculty moderator.</p>
            <div className="grid3">
              <Card title="Industry professional">Perspective from power systems, automation, manufacturing, renewable energy or electrical infrastructure.</Card>
              <Card title="Startup founder">Perspective from building products in robotics, automation, embedded systems, industrial IoT, additive manufacturing or clean technology.</Card>
              <Card title="Faculty moderator">A senior faculty member will connect the discussion to engineering curricula and research opportunities.</Card>
            </div>
          </div>
        </section>

        <section className="content darkSection" id="distinguished-lecture">
          <div className="shell">
            <h2 className="sectionTitle">IEEE IAS Distinguished Lecture</h2>
            <p className="lead">The lecture is part of the IEEE IAS Distinguished Lecturer Program and begins at 1:15 PM IST.</p>
          </div>
        </section>

        <section className="content" id="why-attend">
          <div className="shell">
            <h2 className="sectionTitle">Why attend</h2>
            <div className="grid3">
              <Card title="Engineering careers">Hear how engineers apply classroom concepts at work and what employers look for in graduates.</Card>
              <Card title="Further study and projects">Discuss internships, research and starting a company with people working in those areas.</Card>
              <Card title="IEEE community">Meet other students and learn about the IEEE IAS chapter at LBSCEK.</Card>
            </div>
          </div>
        </section>

        <section className="content" id="venue">
          <div className="shell">
            <h2 className="sectionTitle">Venue</h2>
            <div className="venue">
              <div className="card">
                <h3>Amphitheater</h3>
                <p>LBS College of Engineering<br/>Kasaragod, Kerala</p>
                <div className="buttons"><a className="btn primary" href={mapsUrl} target="_blank" rel="noreferrer">Get Directions</a></div>
              </div>
              <VenueMap />
            </div>
          </div>
        </section>

        <section className="content" id="faq">
          <div className="shell">
            <h2 className="sectionTitle">Frequently asked questions</h2>
            <div className="faq">
              <Faq q="Who can participate?">Undergraduate and M.Tech students, IEEE and non-IEEE students, faculty members, industry professionals and other interested participants.</Faq>
              <Faq q="Is the event limited to IEEE members?">No. Students can attend without an IEEE membership.</Faq>
              <Faq q="Is food provided?">Yes. Lunch and refreshments are planned for registered participants.</Faq>
              <Faq q="When is the IEEE IAS Distinguished Lecture?">The lecture begins at 1:15 PM IST.</Faq>
              <Faq q="How do I register?">Open the <a href={registrationUrl}>ALIGN ’26 registration page on Luma</a> to register.</Faq>
              <Faq q="Will certificates be provided?">Yes. Certificates will be provided.</Faq>
            </div>
          </div>
        </section>

      </main>

      <footer className="siteFooter">
        <div className="shell">
          <motion.div className="footerGrid" {...reveal} transition={{duration:.9, delay:.08, ease}}>
            <div className="footerBrand">
              <a className="footerLogo" href="#top" aria-label="ALIGN 2026 home">
                <img className="footerWordmark" src="/align-wordmark-white.webp" alt="" width="1571" height="269" loading="lazy" />
              </a>
              <a className="iasLogoLink" href="https://ieeeiaslbscek.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="IEEE Industry Applications Society LBSCEK website">
                <img className="iasLogo" src="/ieee-ias-primary-logo-white.png" alt="IEEE Industry Applications Society" width="1875" height="521" loading="lazy" />
              </a>
              <p className="footerOrganizers"><strong>Jointly organized by</strong><br />{organizerCredit}</p>
            </div>
            <nav className="footerNav" aria-label="Footer navigation">
              <span className="footerLabel">Explore</span>
              <a href="#about">About</a><a href="#program">Program</a><a href="#distinguished-lecture">Distinguished Lecture</a><a href="#why-attend">Why Attend</a><a href="#venue">Venue</a><a href="#faq">FAQ</a>
            </nav>
            <div className="footerSocial">
              <span className="footerLabel">Follow IEEE IAS LBSCEK</span>
              <a href="https://www.instagram.com/ieee.ias.lbscek" target="_blank" rel="noopener noreferrer"><Instagram size={18}/><span>Instagram</span><ArrowUpRight size={16}/></a>
              <a href="https://www.linkedin.com/showcase/ieee-ias-lbscek/" target="_blank" rel="noopener noreferrer"><Linkedin size={18}/><span>LinkedIn</span><ArrowUpRight size={16}/></a>
              <a href="https://ieeeiaslbscek.vercel.app/" target="_blank" rel="noopener noreferrer"><span className="webGlyph">www</span><span>Chapter website</span><ArrowUpRight size={16}/></a>
            </div>
          </motion.div>
          <motion.div className="footerBottom" {...reveal} transition={{duration:.8, delay:.12, ease}}><span>© 2026 IEEE IAS SBC LBSCEK</span><span>18 December 2026 · Kasaragod, Kerala</span><a href="#top">Back to top ↑</a></motion.div>
        </div>
      </footer>
    </MotionConfig>
  )
}

function VenueMap() {
  const [active, setActive] = useState(false)
  const [touchOnly, setTouchOnly] = useState(() => window.matchMedia('(hover: none) and (pointer: coarse)').matches)
  const interactive = !touchOnly || active

  useEffect(() => {
    const input = window.matchMedia('(hover: none) and (pointer: coarse)')
    const updateInput = () => {
      setTouchOnly(input.matches)
      setActive(false)
    }
    input.addEventListener('change', updateInput)
    return () => input.removeEventListener('change', updateInput)
  }, [])

  return (
    <div className={interactive ? 'map mapActive' : 'map'}>
      {touchOnly && <button
        className="btn mapToggle"
        type="button"
        aria-controls="venue-map"
        onClick={() => setActive(value => !value)}
      >
        {!active && <Hand size={16} aria-hidden="true" />}
        {active ? 'Done with map' : 'Interact with map'}
      </button>}
      <iframe
        id="venue-map"
        title="LBS College of Engineering location"
        src={mapsEmbedUrl}
        inert={!interactive}
        tabIndex={interactive ? 0 : -1}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}

function Card({title,children}) {
  return <motion.article className="card" {...reveal}><h3>{title}</h3><p>{children}</p></motion.article>
}
function Faq({q,children}) {
  const [open, setOpen] = useState(false)
  return <motion.div className={`faqItem${open ? ' isOpen' : ''}`} {...reveal}>
    <button className="faqQuestion" type="button" onClick={() => setOpen(value => !value)} aria-expanded={open}>
      <span>{q}</span><span className="faqPlus" aria-hidden="true">+</span>
    </button>
    <AnimatePresence initial={false}>
      {open && <motion.div className="faqAnswer" initial={{height:0, opacity:0}} animate={{height:'auto', opacity:1}} exit={{height:0, opacity:0}} transition={{height:{duration:.45, ease}, opacity:{duration:.28, ease}}}>
        <p>{children}</p>
      </motion.div>}
    </AnimatePresence>
  </motion.div>
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>)
