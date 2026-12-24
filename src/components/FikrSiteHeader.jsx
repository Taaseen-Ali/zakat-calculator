/**
 * FIKR site header: a copy of the fikr.us (WordPress / Elementor) header at desktop,
 * tablet (≤1024px) and mobile (≤767px). Styles are in fikr-header.css.
 * As on fikr.us, the contact bar scrolls away and the main bar stays at the top.
 * --fikr-header-height is the full header height (space reserved above the page);
 * --fikr-header-visible is the part still on screen (for bars that sit under it).
 */
import { useState, useEffect, useRef } from 'react'
import './fikr-header.css'

const LOGO = './fikr-header-logo.webp'
const CURRENT = 'https://fikr.us/zakat-calculator/'

const QUICK = [
  ['Islamic Sciences', 'https://fikr.us/isp/'],
  ['ʿĀlimiyyah', 'https://fikr.us/alimiyyah/'],
  ['Postgraduate', 'https://fikr.us/kalam/'],
]

const MENU = [
  { label: 'Home', href: 'https://fikr.us/' },
  { label: 'About', href: 'https://fikr.us/about/', sub: [
    ['Who We Are', 'https://fikr.us/about/'],
    ['Our Faculty', 'https://fikr.us/faculty/'],
    ['Our Students', 'https://fikr.us/testimonials/'],
    ['Our Work With Reverts', 'https://fikr.us/reverts-initiative/'],
  ] },
  { label: 'Study', href: 'https://fikr.us/all-programs/', sub: [
    ['All Programs', 'https://fikr.us/all-programs/'],
    ['Islamic Sciences Program', 'https://fikr.us/isp/'],
    ['Dual-Track Arabic Program', 'https://fikr.us/arabic-program/'],
    ['ʿĀlimiyyah Program', 'https://fikr.us/alimiyyah/'],
    ['Post-Graduate Specialization', 'https://fikr.us/kalam/'],
    ['Course Catalog', 'https://fikr.us/course-catalog/', 'fk-catalog'],
  ] },
  { label: 'Courses', href: 'https://fikr.us/course-catalog/' },
  { label: 'Projects', href: 'https://fikr.us/projects/', sub: [
    ['All Projects', 'https://fikr.us/projects/'],
    ['The Qurʾān Project', 'https://fikr.us/quran-project/'],
    ['The Certainty Project', 'https://fikr.us/helpline/'],
    ['Zakāt Calculator', 'https://fikr.us/zakat-calculator/'],
    ['Laṭāʾif', 'https://fikr.us/lataif/'],
    ['Qaṣaṣ al-Nabiyyīn', 'https://fikr.us/qasas/'],
  ] },
  { label: 'Articles', href: 'https://fikr.us/articles/', sub: [
    ['All Articles', 'https://fikr.us/articles/'],
    ['Islamic Education', 'https://fikr.us/category/islamic-education/'],
    ['Arabic & Classical Texts', 'https://fikr.us/category/arabic-classical-texts/'],
    ['Ḥadīth', 'https://fikr.us/category/hadith/'],
    ['Philosophy & Ethics', 'https://fikr.us/category/philosophy-ethics/'],
  ] },
  { label: 'Contact', href: 'https://fikr.us/contact/' },
  { label: 'Support Us', href: 'https://fikr.us/support-us/', className: 'fk-support' },
]

const CHEV = 'M207.029 381.476L12.686 187.132c-9.373-9.373-9.373-24.569 0-33.941l22.667-22.667c9.357-9.357 24.522-9.375 33.901-.04L224 284.505l154.745-154.021c9.379-9.335 24.544-9.317 33.901.04l22.667 22.667c9.373 9.373 9.373 24.569 0 33.941L240.971 381.476c-9.373 9.372-24.569 9.372-33.942 0z'
const SEARCH = 'M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z'
const BARS = 'M104 333H896C929 333 958 304 958 271S929 208 896 208H104C71 208 42 237 42 271S71 333 104 333ZM104 583H896C929 583 958 554 958 521S929 458 896 458H104C71 458 42 487 42 521S71 583 104 583ZM104 833H896C929 833 958 804 958 771S929 708 896 708H104C71 708 42 737 42 771S71 833 104 833Z'
const CLOSE = 'M742 167L500 408 258 167C246 154 233 150 217 150 196 150 179 158 167 167 154 179 150 196 150 212 150 229 154 242 171 254L408 500 167 742C138 771 138 800 167 829 196 858 225 858 254 829L496 587 738 829C750 842 767 846 783 846 800 846 817 842 829 829 842 817 846 804 846 783 846 767 842 750 829 737L588 500 833 258C863 229 863 200 833 171 804 137 775 137 742 167Z'
const DOTS = [
  'M60 50A10 10 0 0 1 50 60 10 10 0 0 1 40 50 10 10 0 0 1 50 40 10 10 0 0 1 60 50Zm-2.06 0A7.94 7.94 0 0 0 50 42.06 7.94 7.94 0 0 0 42.06 50 7.94 7.94 0 0 0 50 57.94 7.94 7.94 0 0 0 57.94 50Z',
  'M60 76.67a10 10 0 0 1-10 10 10 10 0 0 1-10-10 10 10 0 0 1 10-10 10 10 0 0 1 10 10Zm-2.06 0A7.94 7.94 0 0 0 50 68.73a7.94 7.94 0 0 0-7.94 7.94A7.94 7.94 0 0 0 50 84.61a7.94 7.94 0 0 0 7.94-7.94Z',
  'M60 23.33a10 10 0 0 1-10 10 10 10 0 0 1-10-10 10 10 0 0 1 10-10 10 10 0 0 1 10 10Zm-2.06 0A7.94 7.94 0 0 0 50 15.39a7.94 7.94 0 0 0-7.94 7.94A7.94 7.94 0 0 0 50 31.27a7.94 7.94 0 0 0 7.94-7.94Z',
]

const Icon = ({ d, box, className }) => (
  <svg className={className} viewBox={box} aria-hidden="true"><path d={d} /></svg>
)
const Arrow = () => <span className="fk-arrow"><Icon d={CHEV} box="0 0 448 512" /></span>

function SubLinks({ items }) {
  return (
    <ul>
      {items.map(([label, href, className]) => (
        <li key={label} className={className}>
          <a href={href} className={href === CURRENT ? 'fk-active' : undefined} aria-current={href === CURRENT ? 'page' : undefined}>{label}</a>
        </li>
      ))}
    </ul>
  )
}

export function FikrSiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openSub, setOpenSub] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const headerRef = useRef(null)
  const topRef = useRef(null)
  const searchBtnRef = useRef(null)
  const inputRef = useRef(null)

  // Reserve the header's full height above the page, and slide the contact bar away on scroll.
  useEffect(() => {
    const header = headerRef.current, top = topRef.current
    if (!header) return
    const root = document.documentElement.style
    const update = () => {
      const full = header.offsetHeight
      const topH = top && top.offsetParent !== null ? top.offsetHeight : 0
      const shift = Math.min(Math.max(window.scrollY, 0), topH)
      header.style.transform = shift ? `translateY(${-shift}px)` : ''
      root.setProperty('--fikr-header-height', `${full}px`)
      root.setProperty('--fikr-header-visible', `${full - shift}px`)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(header)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { ro.disconnect(); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1025px)')
    const onChange = (e) => { if (e.matches) { setMenuOpen(false); setOpenSub(null) } }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (searchOpen) { setSearchOpen(false); searchBtnRef.current?.focus() }
      else if (menuOpen) { setMenuOpen(false); setOpenSub(null) }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [searchOpen, menuOpen])

  useEffect(() => { if (searchOpen) inputRef.current?.focus() }, [searchOpen])

  // In the drop-down, a parent opens its sub-menu on the first tap and follows its link on the second.
  const onDropParent = (e, item) => {
    const onArrow = !!e.target.closest('.fk-arrow')
    if (openSub === item.label && !onArrow && item.href) return
    e.preventDefault()
    setOpenSub(openSub === item.label ? null : item.label)
  }

  const dot = (i) => (
    <div className="fk-dot" key={i}><div><svg viewBox="0 0 100 100" aria-hidden="true">{DOTS.map((d) => <path key={d} d={d} />)}</svg></div></div>
  )

  return (
    <header className="fk-header fk-fixed" ref={headerRef} dir="ltr">
      <div className="fk-top" ref={topRef}><div className="fk-row">
        <div className="fk-top-l"><ul className="fk-list fk-contact">
          <li><a href="tel:+13479752489">Tel: (+1) 347-975-2489</a></li>
          <li aria-hidden="true"><span /></li>
          <li><a href="mailto:info@fikr.us">Email: info@fikr.us</a></li>
        </ul></div>
        <div className="fk-top-r"><ul className="fk-list fk-quick" aria-label="Programs">
          {QUICK.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}
        </ul></div>
      </div></div>

      <div className="fk-main"><div className="fk-row">
        <div className="fk-col1">
          <a className="fk-logo" href="https://fikr.us"><img src={LOGO} width="260" height="75" alt="FIKR, Foundation for Inquiry, Knowledge, and Revival logo" /></a>
          <div className="fk-search">
            <button ref={searchBtnRef} className="fk-search-toggle" type="button" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(true)}>
              <Icon d={SEARCH} box="0 0 512 512" />
            </button>
            <form className={`fk-search-form${searchOpen ? ' fk-open' : ''}`} role="search" action="https://fikr.us" method="get" onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false) }}>
              <input ref={inputRef} type="search" name="s" placeholder="Search..." aria-label="Search fikr.us" />
              <button className="fk-search-close" type="button" aria-label="Close search" onClick={() => { setSearchOpen(false); searchBtnRef.current?.focus() }}>
                <Icon d={CLOSE} box="0 0 1000 1000" />
              </button>
            </form>
          </div>
          <div className="fk-navw">
            <nav className="fk-nav" aria-label="Menu">
              <ul>
                {MENU.map((item) => (
                  <li key={item.label} className={item.className}>
                    <a href={item.href || undefined} tabIndex={item.href ? undefined : 0} role={item.href ? undefined : 'button'} aria-haspopup={item.sub ? 'true' : undefined}
                      onClick={item.href ? undefined : (e) => { e.preventDefault(); e.currentTarget.focus() }}>
                      {item.label}{item.sub && <Arrow />}
                    </a>
                    {item.sub && <SubLinks items={item.sub} />}
                  </li>
                ))}
              </ul>
            </nav>
            <button className="fk-toggle" type="button" aria-label="Menu Toggle" aria-expanded={menuOpen} aria-controls="fk-drop" onClick={() => { setMenuOpen(!menuOpen); setOpenSub(null) }}>
              <Icon className="fk-bars" d={BARS} box="0 0 1000 1000" />
              <Icon className="fk-close" d={CLOSE} box="0 0 1000 1000" />
            </button>
            <nav className={`fk-drop${menuOpen ? ' fk-open' : ''}`} id="fk-drop" aria-label="Menu" aria-hidden={!menuOpen}>
              <ul>
                {MENU.map((item) => (
                  <li key={item.label} className={openSub === item.label ? 'fk-open' : item.className}>
                    <a href={item.href || undefined} tabIndex={item.href ? undefined : 0} role={item.href ? undefined : 'button'}
                      aria-haspopup={item.sub ? 'true' : undefined} aria-expanded={item.sub ? openSub === item.label : undefined}
                      onClick={item.sub ? (e) => onDropParent(e, item) : undefined}>
                      {item.label}{item.sub && <Arrow />}
                    </a>
                    {item.sub && <SubLinks items={item.sub} />}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="fk-col2" aria-hidden="true">{[0, 1, 2].map(dot)}</div>
      </div></div>
    </header>
  )
}
