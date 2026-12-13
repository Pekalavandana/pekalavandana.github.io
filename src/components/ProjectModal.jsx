import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { visuals } from './BentoVisuals'
import { Arrow, Close, Icon } from './Icons'
import { setScrollLocked } from '../scroll'

export default function ProjectModal({ projects, index, onClose, onNavigate }) {
  const open = index !== null
  const p = open ? projects[index] : null
  const closeRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setScrollLocked(true)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate(1)
      if (e.key === 'ArrowLeft') onNavigate(-1)
    }
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = prevOverflow
      setScrollLocked(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, onNavigate])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [index])

  const Visual = p ? visuals[p.visual] : null
  const next = open ? projects[(index + 1) % projects.length] : null

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.article
            className="modal"
            style={{ '--acc': `var(--c-${p.accent})` }}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            <div className="modal-bar">
              <span className="modal-crumb">
                Case study <span className="muted">· {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
              </span>
              <div className="modal-bar-actions">
                <button className="icon-btn" onClick={() => onNavigate(-1)} aria-label="Previous project">
                  <span style={{ display: 'inline-flex', transform: 'rotate(-135deg)' }}><Arrow width={15} height={15} /></span>
                </button>
                <button className="icon-btn" onClick={() => onNavigate(1)} aria-label="Next project">
                  <span style={{ display: 'inline-flex', transform: 'rotate(45deg)' }}><Arrow width={15} height={15} /></span>
                </button>
                <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Close case study">
                  <Close width={16} height={16} />
                </button>
              </div>
            </div>

            <div className="modal-scroll" ref={scrollRef} data-lenis-prevent>
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                >
                  <header className="modal-head">
                    <span className="bento-kind">{p.kind}</span>
                    <h2 id="modal-title">{p.title}</h2>
                    <p className="modal-lede">{p.overview}</p>
                  </header>

                  <div className="modal-visual">
                    <Visual />
                  </div>

                  <dl className="modal-meta">
                    <div><dt>Role</dt><dd>{p.role}</dd></div>
                    <div><dt>Timeline</dt><dd>{p.timeline}</dd></div>
                    <div><dt>Where</dt><dd>{p.org}</dd></div>
                    <div><dt>Result</dt><dd className="accent-dd">{p.result}</dd></div>
                  </dl>

                  <section className="modal-section">
                    <h3>The challenge</h3>
                    <p>{p.problem}</p>
                  </section>

                  <section className="modal-section">
                    <h3>What I did</h3>
                    <ol className="modal-steps">
                      {p.did.map((d, i) => (
                        <li key={i}>
                          <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section className="modal-section">
                    <h3>Outcomes</h3>
                    <div className="modal-outcomes">
                      {p.outcomes.map((o) => (
                        <div key={o} className="outcome">
                          <span className="outcome-icon"><Icon name="shield" size={16} /></span>
                          {o}
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="modal-section">
                    <h3>Stack</h3>
                    <div className="stack-tags">
                      {p.stack.map((s) => (
                        <span key={s} className="pill-tag">{s}</span>
                      ))}
                    </div>
                  </section>

                  <aside className="modal-ai">
                    <span className="modal-ai-icon"><Icon name="zap" size={16} /></span>
                    <div>
                      <h3>Why it matters for AI engineering</h3>
                      <p>{p.ai}</p>
                    </div>
                  </aside>

                  <footer className="modal-foot">
                    {p.link ? (
                      <a href={p.link} target="_blank" rel="noreferrer" className="btn btn-ghost">
                        {p.linkLabel || 'Visit'} <Arrow width={14} height={14} />
                      </a>
                    ) : (
                      <span className="muted small-note">Internal production system: code is private.</span>
                    )}
                    <button className="modal-next" onClick={() => onNavigate(1)}>
                      <span className="muted">Next</span>
                      <strong>{next.title}</strong>
                      <Arrow width={16} height={16} />
                    </button>
                  </footer>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
