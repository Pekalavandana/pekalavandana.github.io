import { useEffect, useRef, useState } from 'react'
import GlassIcons from '../reactbits/GlassIcons'
import DecryptedText from '../reactbits/DecryptedText'
import CountUp from '../reactbits/CountUp'
import { Icon } from './Icons'
import { useTheme } from '../theme'

function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setInView(true), io.disconnect()), { threshold: 0.3 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return [ref, inView]
}

/* eKYC hub: live onboarding queue */
function KycVisual() {
  const rows = [
    ['Partner · Mutual Fund A', 'Verified', 'ok'],
    ['Partner · Broker B', 'IPV pending', 'wait'],
    ['Partner · AMC C', 'Verified', 'ok'],
    ['Partner · Fintech D', 'In review', 'wait'],
  ]
  const roles = ['Admin', 'Ops', 'Partner', 'Auditor']
  return (
    <div className="v-kyc">
      <div className="v-kyc-roles">
        {roles.map((r, i) => (
          <span key={r} className={i === 0 ? 'on' : ''}>{r}</span>
        ))}
      </div>
      <div className="v-kyc-rows">
        {rows.map(([name, status, kind], i) => (
          <div key={name} className="v-kyc-row" style={{ animationDelay: `${i * 0.6}s` }}>
            <span className="v-kyc-avatar">{name.split('· ')[1][0]}</span>
            <span className="v-kyc-name">{name}</span>
            <span className={`v-chip v-chip-${kind}`}>{status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* CarbonTokens: secure backend building blocks as glass icons */
function DockVisual() {
  const { theme } = useTheme()
  const items = [
    { icon: <Icon name="lock" />, color: 'indigo', label: 'Auth' },
    { icon: <Icon name="key" />, color: 'orange', label: 'Tokens' },
    { icon: <Icon name="server" />, color: 'blue', label: 'Express' },
    { icon: <Icon name="database" />, color: 'green', label: 'MySQL' },
  ]
  return (
    <div className="v-dock">
      <GlassIcons items={items} size={50} gap={22} columns={2} theme={theme} labels="hover" tilt={18} />
    </div>
  )
}

/* API integration layer: hub-and-spoke orbit */
function OrbitVisual() {
  const nodes = [
    { name: 'braces', label: 'GraphQL', a: 210, r: 42 },
    { name: 'zap', label: 'gRPC', a: 330, r: 42 },
    { name: 'globe', label: 'REST', a: 90, r: 42 },
    { name: 'file', label: 'Swagger', a: 20, r: 78 },
    { name: 'layers', label: 'Services', a: 150, r: 78 },
    { name: 'shield', label: 'Errors', a: 265, r: 78 },
  ]
  return (
    <div className="v-orbit">
      <span className="v-ring r1" />
      <span className="v-ring r2" />
      <span className="v-orbit-hub">
        <Icon name="hub" />
      </span>
      <div className="v-orbit-spin">
        {nodes.map((n) => {
          const rad = (n.a * Math.PI) / 180
          return (
            <span
              key={n.label}
              className="v-orbit-node"
              title={n.label}
              style={{ left: `calc(50% + ${Math.cos(rad) * n.r * 1.9}px)`, top: `calc(50% + ${Math.sin(rad) * n.r}px)` }}
            >
              <Icon name={n.name} />
            </span>
          )
        })}
      </div>
      <span className="v-orbit-count">90+ APIs</span>
    </div>
  )
}

/* API rationalization: duplicates collapse into one */
function DedupeVisual() {
  const apis = [
    ['GET /v1/investor', 'keep'],
    ['GET /v1/investor-info', 'dup'],
    ['POST /v2/kyc/verify', 'keep'],
    ['POST /kyc/verify-old', 'dup'],
  ]
  return (
    <div className="v-list">
      {apis.map(([path, kind]) => (
        <div key={path} className={`v-list-row ${kind}`}>
          <span className="v-dot" />
          <span className="v-path">{path}</span>
          <span className="v-bar" />
          <span className="v-tag">{kind === 'dup' ? 'merged' : 'canonical'}</span>
        </div>
      ))}
    </div>
  )
}

/* Tests: editor + runner */
function TestsVisual() {
  return (
    <div className="v-editor">
      <div className="v-editor-bar">
        <span /> <span /> <span /> <em>KycServiceTest.java</em>
      </div>
      <div className="v-cmd">
        <span className="muted">$</span>{' '}
        <DecryptedText text="mvn test -Pfunctional" animateOn="view" sequential speed={40} />
      </div>
      <pre className="v-code">
        <span><i>1</i> <b>@Test</b> routesRequestByApiType() <em>✓</em></span>
        <span><i>2</i> <b>@Test</b> rejectsUnauthorisedRole() <em>✓</em></span>
        <span><i>3</i> <b>@Test</b> handlesUpstreamFailure() <em>✓</em></span>
        <span><i>4</i> <b>@Test</b> honoursGrpcContract() <em>✓</em></span>
      </pre>
      <div className="v-coverage">
        <span>coverage</span>
        <span className="v-coverage-bar"><span /></span>
        <strong>100%</strong>
      </div>
    </div>
  )
}

/* Stock market simulator: price + sparkline */
function ChartVisual() {
  const [ref, inView] = useInView()
  const pts = [8, 14, 11, 19, 17, 25, 22, 30, 27, 36, 33, 41, 46, 43, 52, 58]
  const w = 300
  const h = 120
  const step = w / (pts.length - 1)
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${(i * step).toFixed(1)},${(h - (p / 60) * h).toFixed(1)}`).join(' ')
  return (
    <div className="v-chart" ref={ref}>
      <span className="v-chart-label">KGP · simulated index</span>
      <div className="v-chart-num">
        <CountUp to={1284} duration={2} separator="," />
        <span className="v-chart-delta">+2.4%</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={inView ? 'in' : ''}>
        <defs>
          <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.22" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${path} L${w},${h} L0,${h} Z`} fill="url(#chartFill)" className="v-chart-area" />
        <path d={path} fill="none" stroke="currentColor" strokeWidth="2" className="v-chart-line" pathLength="1" />
      </svg>
    </div>
  )
}

export const visuals = {
  kyc: KycVisual,
  dock: DockVisual,
  orbit: OrbitVisual,
  dedupe: DedupeVisual,
  tests: TestsVisual,
  chart: ChartVisual,
}
