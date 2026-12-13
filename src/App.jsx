import { useCallback, useEffect, useRef, useState } from 'react'
import Reveal from './components/Reveal'
import { Github, Linkedin, Mail, Phone, Download, Arrow, Icon } from './components/Icons'
import { visuals } from './components/BentoVisuals'
import ProjectModal from './components/ProjectModal'
import TechIcon, { techColor } from './components/TechIcon'
import { useTheme } from './theme'
import { useSmoothScroll, ScrollProgress } from './scroll'
import { motion, useScroll, useTransform } from 'motion/react'
import PillNav from './reactbits/PillNav'
import Grainient from './reactbits/Grainient'
import LightRays from './reactbits/LightRays'
import GradientText from './reactbits/GradientText'
import TextType from './reactbits/TextType'
import DecryptedText from './reactbits/DecryptedText'
import ScrollReveal from './reactbits/ScrollReveal'
import Counter from './reactbits/Counter'
import BorderGlow from './reactbits/BorderGlow'
import SpotlightCard from './reactbits/SpotlightCard'
import GlareHover from './reactbits/GlareHover'
import LogoLoop from './reactbits/LogoLoop'
import StarBorder from './reactbits/StarBorder'
import DotGrid from './reactbits/DotGrid'
import ClickSpark from './reactbits/ClickSpark'
import {
  profile,
  stats,
  statement,
  focus,
  journey,
  experience,
  projects,
  skills,
  achievements,
  education,
} from './data/resume'

function yearsSince(y, m) {
  const now = new Date()
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m)
  return Math.max(1, Math.floor(months / 12))
}
const yoe = yearsSince(2024, 7)

const resumeUrl = `${import.meta.env.BASE_URL}${profile.resume}`

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const heroLines = [
  'reliable AI systems.',
  'orchestration layers.',
  'secure, multi-tenant APIs.',
  'data pipelines that scale.',
]

export const accents = {
  dark: { coral: '#ff7a59', amber: '#ffbe55', violet: '#a28bff', teal: '#3fd6c2', pink: '#ff7eb9', sky: '#5cb8ff' },
  light: { coral: '#e8553a', amber: '#d18b0c', violet: '#6b4ff0', teal: '#0e9f8c', pink: '#d8428a', sky: '#2c86db' },
}
const acc = (name) => ({ '--acc': `var(--c-${name})` })

const palette = {
  dark: { card: '#131628', glow: '260 80 80', spark: '#ff9a7a', dotBase: '#1c2038', dotActive: '#ff7a59',
    hero: ['#0b0d18', '#1f1650', '#6a3df0', '#ff6a4d', '#ffb547'] },
  light: { card: '#ffffff', glow: '260 60 60', spark: '#e8553a', dotBase: '#e6e1ef', dotActive: '#6b4ff0',
    hero: ['#fbf8f3', '#ffe0d2', '#ffb39c', '#c8bcff', '#fff0c4'] },
}
const gradientColors = { dark: ['#ff7a59', '#ff7eb9', '#a28bff', '#5cb8ff', '#ff7a59'], light: ['#e8553a', '#d8428a', '#6b4ff0', '#2c86db', '#e8553a'] }

function Label({ n, children }) {
  return (
    <div className="label">
      <span className="label-n">{n}</span>
      <span className="label-rule" />
      <DecryptedText text={children} animateOn="view" sequential speed={35} className="label-text" encryptedClassName="label-enc" />
    </div>
  )
}

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    navItems.forEach(({ href }) => {
      const el = document.querySelector(href)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button className="theme-toggle" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
      <span className={`tt-icon ${theme === 'dark' ? 'show' : ''}`}><Icon name="moon" size={17} /></span>
      <span className={`tt-icon ${theme === 'light' ? 'show' : ''}`}><Icon name="sun" size={17} /></span>
    </button>
  )
}

function Header() {
  const { theme } = useTheme()
  const active = useActiveSection()
  return (
    <header className="header">
      <PillNav
        key={theme}
        logo={<span className="brand-mark">PV</span>}
        logoAlt="Pekala Vandana, home"
        logoHref="#top"
        items={navItems}
        activeHref={active}
        theme={theme}
        size="md"
        indicator="dot"
        className="header-nav"
      />
      <div className="header-right">
        <ThemeToggle />
        <a href={resumeUrl} className="header-cta" target="_blank" rel="noreferrer">
          Résumé <Arrow width={14} height={14} />
        </a>
      </div>
    </header>
  )
}

function Hero() {
  const { theme } = useTheme()
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 140])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  return (
    <section className="hero" id="top" ref={heroRef}>
      <motion.div className="hero-bg" aria-hidden="true">
        {theme === 'dark' ? (
          <>
            <LightRays
              raysOrigin="top-center"
              raysColor="#e9e2ff"
              raysSpeed={0.8}
              lightSpread={0.9}
              rayLength={2.2}
              intensity={0.85}
              followMouse
              mouseInfluence={0.08}
              clickPulse={false}
              cursorShadow={false}
            />
            <div className="hero-tint" />
          </>
        ) : (
          <Grainient
            colors={palette.light.hero}
            lightMode
            angle={135}
            speed={0.55}
            flow={0.9}
            silk={0.45}
            softness={1.1}
            grainAmount={0.06}
            saturation={1.05}
            interactive
            stir={0.8}
          />
        )}
      </motion.div>
      <div className="hero-fade" aria-hidden="true" />

      <motion.div className="hero-parallax" style={{ y, opacity, scale }}>
      <div className="wrap hero-inner">
        <Reveal className="hero-badge">
          <span className="avail-dot" />
          <DecryptedText text="Open to AI Engineering roles" animateOn="view" sequential speed={30} />
        </Reveal>

        <Reveal delay={80} as="h1" className="hero-name">
          <span className="hn-first">Pekala</span>{' '}
          <GradientText colors={gradientColors[theme]} animationSpeed={6} className="hn-grad">
            Vandana
          </GradientText>
        </Reveal>

        <div className="hero-line">
          <span className="serif">I build</span>{' '}
          <TextType
            as="span"
            text={heroLines}
            typingSpeed={55}
            deletingSpeed={28}
            pauseDuration={1800}
            cursorCharacter="▍"
            className="hero-type"
          />
        </div>

        <Reveal delay={200} className="hero-actions">
          <a href="#projects" className="btn btn-solid">
            See projects <Arrow width={15} height={15} />
          </a>
          <a href={resumeUrl} className="btn btn-ghost" target="_blank" rel="noreferrer">
            <Download width={15} height={15} /> Résumé
          </a>
          <span className="hero-social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github width={18} height={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin width={18} height={18} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail width={18} height={18} /></a>
          </span>
        </Reveal>
      </div>

      <Reveal delay={350} className="wrap">
        <dl className="snapshot">
          <div><dt>Target role</dt><dd>AI Engineer</dd></div>
          <div><dt>Experience</dt><dd>{yoe}+ yrs · SDE @ CAMS</dd></div>
          <div><dt>Education</dt><dd>B.Tech + M.Tech, IIT Kharagpur</dd></div>
          <div><dt>Core stack</dt><dd>Python · GraphQL · gRPC · Spring Boot</dd></div>
          <div><dt>Location</dt><dd>India</dd></div>
        </dl>
      </Reveal>
      </motion.div>
    </section>
  )
}

function Stat({ s, delay }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => setVal(s.to), delay)
        io.disconnect()
      }
    }, { threshold: 0.4 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [s.to, delay])
  return (
    <div className="stat" ref={ref}>
      <div className="stat-num">
        {s.prefix && <span className="stat-affix">{s.prefix.trim()}</span>}
        <Counter value={val} fontSize={44} duration={1.4} fontWeight={500} intro={false} />
        {s.suffix && <span className="stat-affix">{s.suffix}</span>}
      </div>
      <p>{s.label}</p>
    </div>
  )
}

function About() {
  const { theme } = useTheme()
  return (
    <section id="about" className="section">
      <div className="wrap">
        <Label n="01">About</Label>
        <ScrollReveal baseOpacity={0.12} enableBlur baseRotation={1} blurStrength={6} containerClassName="statement" textClassName="statement-text">
          {statement}
        </ScrollReveal>

        <div className="about-bento">
          <Reveal variant="left" className="ab-profile">
            <SpotlightCard theme={theme} className="ab-card ab-profile-card" intensity={0.14} spotlightSize={320}>
              <div className="ab-avatar">
                <span className="ab-ring" aria-hidden="true" />
                <span className="ab-mono">PV</span>
              </div>
              <h3>{profile.name}</h3>
              <p className="ab-role">Software Development Engineer · CAMS</p>
              <div className="ab-badges">
                <span className="pill-tag"><Icon name="cap" size={13} />&nbsp; IIT Kharagpur</span>
                <span className="pill-tag"><Icon name="globe" size={13} />&nbsp; India</span>
                <span className="pill-tag ok"><span className="avail-dot sm" />&nbsp; Open to AI roles</span>
              </div>
              <div className="ab-socials">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github width={17} height={17} /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin width={17} height={17} /></a>
                <a href={`mailto:${profile.email}`} aria-label="Email"><Mail width={17} height={17} /></a>
                <a href={resumeUrl} target="_blank" rel="noreferrer" aria-label="Résumé"><Download width={17} height={17} /></a>
              </div>
            </SpotlightCard>
          </Reveal>

          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} variant="scale" className="ab-stat">
              <div className="ab-card stat-card" style={acc(s.accent)}>
                <Stat s={s} delay={i * 150} />
              </div>
            </Reveal>
          ))}

          <Reveal className="ab-journey" variant="scale" delay={120}>
            <div className="ab-card journey-card">
              <span className="ab-card-label">Journey</span>
              <ol className="journey">
                {journey.map((j, i) => (
                  <li key={j.title} className={j.next ? 'next' : ''} style={{ '--i': i, ...acc(j.accent) }}>
                    <span className="j-year">{j.year}</span>
                    <span className="j-dot"><Icon name={j.icon} size={15} /></span>
                    <span className="j-title">{j.title}</span>
                    <span className="j-sub">{j.sub}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {focus.map((f, i) => (
            <Reveal key={f.title} delay={i * 80} variant="scale" className="ab-focus">
              <div className="ab-card focus-card" style={acc(f.accent)}>
                <span className="focus-icon"><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.short}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Work() {
  const { theme } = useTheme()
  return (
    <section id="work" className="section">
      <div className="wrap">
        <Label n="02">Experience</Label>
        <Reveal as="h2" variant="mask" className="h2">Where I've <span className="serif">built</span></Reveal>
        <div className="jobs">
          {experience.map((job) => (
            <div key={job.company} className="job">
              <Reveal className="job-head">
                <div>
                  <h3 className="job-title">
                    {job.link ? (
                      <a href={job.link} target="_blank" rel="noreferrer" className="link">{job.company}</a>
                    ) : (
                      job.company
                    )}
                  </h3>
                  <span className="job-role serif">{job.role}</span>
                </div>
                <div className="job-meta">
                  <span className="pill-tag">{job.period}</span>
                  <span className="muted">{job.location}</span>
                </div>
              </Reveal>
              <div className={`job-groups n${job.groups.length}`}>
                {job.groups.map((g, i) => (
                  <Reveal key={g.name} delay={i * 110} variant="tilt">
                    <SpotlightCard theme={theme} className="group-card" style={acc(['violet', 'sky', 'amber'][i])} intensity={0.12} spotlightSize={260}>
                      <span className="group-n">0{i + 1}</span>
                      <h4>{g.name}</h4>
                      <ul>
                        {g.points.map((p, k) => (
                          <li key={k}>{p}</li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
              <Reveal className="job-tags">
                {job.tags.map((t) => (
                  <span key={t} className="pill-tag">{t}</span>
                ))}
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const { theme } = useTheme()
  const p = palette[theme]
  const [openIdx, setOpenIdx] = useState(null)
  const close = useCallback(() => setOpenIdx(null), [])
  const navigate = useCallback((d) => setOpenIdx((i) => (i === null ? i : (i + d + projects.length) % projects.length)), [])
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Label n="03">Projects</Label>
        <div className="h2-row">
          <Reveal as="h2" variant="mask" className="h2">What I've <span className="serif">shipped</span></Reveal>
          <p className="h2-hint">Click any card for the full case study</p>
        </div>
        <div className="bento">
          {projects.map((proj, i) => {
            const Visual = visuals[proj.visual]
            return (
              <Reveal key={proj.title} delay={(i % 3) * 90} variant="tilt" className={`bento-cell span-${proj.span}`}>
                <div
                  className="bento-hit"
                  style={acc(proj.accent)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open case study: ${proj.title}`}
                  onClick={() => setOpenIdx(i)}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpenIdx(i))}
                >
                  <BorderGlow
                    className="bento-card"
                    backgroundColor={p.card}
                    glowColor={p.glow}
                    colors={[accents[theme][proj.accent], accents[theme].pink, accents[theme][proj.accent]]}
                    borderRadius={22}
                    glowRadius={28}
                    glowIntensity={0.8}
                    fillOpacity={0.25}
                  >
                    <div className="bento-visual">
                      <Visual />
                    </div>
                    <div className="bento-body">
                      <div className="bento-top">
                        <span className="bento-kind">{proj.kind}</span>
                        <span className="bento-open" aria-hidden="true">
                          Case study <Arrow width={13} height={13} />
                        </span>
                      </div>
                      <h3>{proj.title}</h3>
                      <p>{proj.description}</p>
                      <span className="bento-result"><Icon name="zap" size={13} /> {proj.result}</span>
                    </div>
                  </BorderGlow>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
      <ProjectModal projects={projects} index={openIdx} onClose={close} onNavigate={navigate} />
    </section>
  )
}

function Stack() {
  const all = [...new Set(skills.flatMap((s) => s.items))]
  const half = Math.ceil(all.length / 2)
  const { theme } = useTheme()
  const toLogos = (arr) =>
    arr.map((t) => ({
      node: (
        <span className="loop-chip" style={{ '--brand-c': techColor(t, theme) }}>
          <span className="loop-icon"><TechIcon name={t} size={18} /></span>
          {t}
        </span>
      ),
      title: t,
    }))
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Label n="04">Stack</Label>
        <Reveal as="h2" variant="mask" className="h2">Tools of the <span className="serif">trade</span></Reveal>
      </div>
      <div className="loops">
        <LogoLoop logos={toLogos(all.slice(0, half))} speed={45} gap={12} logoHeight={44} pauseOnHover fadeOut ariaLabel="Skills" />
        <LogoLoop logos={toLogos(all.slice(half))} speed={45} direction="right" gap={12} logoHeight={44} pauseOnHover fadeOut ariaLabel="More skills" />
      </div>
      <div className="wrap">
        <div className="stack">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={(i % 3) * 90} variant="tilt" className="stack-card" style={acc(s.accent)}>
              <h3>{s.group}</h3>
              <div className="tech-grid">
                {s.items.map((it) => (
                  <span key={it} className="tech-tile" style={{ '--brand-c': techColor(it, theme) }} title={it}>
                    <span className="tech-icon"><TechIcon name={it} size={20} /></span>
                    <span className="tech-name">{it}</span>
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Recognition() {
  const { theme } = useTheme()
  const glare = theme === 'dark' ? '#ffffff' : '#c8a46a'
  return (
    <section className="section">
      <div className="wrap">
        <Label n="05">Recognition & Education</Label>
        <div className="awards">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 90} variant="scale">
              <GlareHover className="award" style={acc(['amber', 'coral', 'pink'][i])} background="var(--card)" borderColor="var(--line)" borderRadius="20px" glareColor={glare} glareOpacity={0.25}>
                <span className="award-icon"><Icon name="trophy" size={18} /></span>
                <span className="award-metric">{a.metric}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </GlareHover>
            </Reveal>
          ))}
        </div>
        <div className="edu">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 90} variant="left" className="edu-card" style={acc(['violet', 'sky', 'teal'][i])}>
              <span className="edu-icon"><Icon name="cap" size={18} /></span>
              <div className="edu-body">
                <h3>{e.school}</h3>
                <p>{e.degree}</p>
              </div>
              <div className="edu-meta">
                <span className="pill-tag">{e.score}</span>
                <span className="muted">{e.period}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">
      {copied ? '✓ Copied' : 'Copy email'}
    </button>
  )
}

function Contact() {
  const { theme } = useTheme()
  const p = palette[theme]
  return (
    <section id="contact" className="contact">
      <div className="contact-bg" aria-hidden="true">
        <DotGrid key={theme} dotSize={4} gap={22} baseColor={p.dotBase} activeColor={p.dotActive} proximity={130} shockRadius={240} shockStrength={4} />
      </div>
      <div className="wrap contact-inner">
        <Label n="06">Contact</Label>
        <Reveal>
          <h2 className="contact-title">
            Let's build something <span className="serif">intelligent.</span>
          </h2>
          <p className="contact-kicker">Hiring for an AI or backend engineering role? Email me or grab the résumé below.</p>
        </Reveal>
        <Reveal className="contact-actions">
          <StarBorder as="a" href={`mailto:${profile.email}`} theme={theme} radius={999} duration={5} className="contact-star">
            <Mail width={16} height={16} /> {profile.email}
          </StarBorder>
          <CopyEmail />
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Download width={16} height={16} /> Résumé
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Linkedin width={16} height={16} /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Github width={16} height={16} /> GitHub
          </a>
          {profile.showPhone && (
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="btn btn-ghost">
              <Phone width={16} height={16} /> {profile.phone}
            </a>
          )}
        </Reveal>
      </div>
      <div className="wrap footer">
        <span>© {new Date().getFullYear()} Pekala Vandana</span>
        <a href="#top" className="link">Back to top ↑</a>
      </div>
    </section>
  )
}

export default function App() {
  const { theme } = useTheme()
  useSmoothScroll()
  return (
    <ClickSpark sparkColor={palette[theme].spark} sparkSize={9} sparkRadius={18} sparkCount={8} duration={420}>
      <a href="#about" className="skip">Skip to content</a>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Projects />
        <Stack />
        <Recognition />
        <Contact />
      </main>
    </ClickSpark>
  )
}
