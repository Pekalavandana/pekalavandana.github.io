import {
  siPython,
  siCplusplus,
  siOpenjdk,
  siJavascript,
  siHtml5,
  siCss,
  siSpringboot,
  siNodedotjs,
  siExpress,
  siGraphql,
  siSwagger,
  siApachemaven,
  siPostgresql,
  siMysql,
  siMongodb,
  siReact,
  siDocker,
  siGit,
  siGitlab,
  siPostman,
  siNumpy,
  siPandas,
  siJupyter,
  siAnsys,
  siDassaultsystemes,
} from 'simple-icons'
import { Icon } from './Icons'
import { useTheme } from '../theme'

// Brand logos from Simple Icons; line-icon fallbacks where no brand mark exists.
const brands = {
  Python: siPython,
  'C++': siCplusplus,
  Java: siOpenjdk,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  'Spring Boot': siSpringboot,
  'Node.js': siNodedotjs,
  'Express.js': siExpress,
  GraphQL: siGraphql,
  Swagger: siSwagger,
  Maven: siApachemaven,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  'React.js': siReact,
  Docker: siDocker,
  Git: siGit,
  GitLab: siGitlab,
  Postman: siPostman,
  NumPy: siNumpy,
  Pandas: siPandas,
  Jupyter: siJupyter,
  ANSYS: siAnsys,
  SolidWorks: siDassaultsystemes,
}

const fallbacks = {
  gRPC: { glyph: 'zap', hex: '244C5A' },
  REST: { glyph: 'globe', hex: '5CB8FF' },
  Matplotlib: { glyph: 'data', hex: '11557C' },
  MATLAB: { glyph: 'data', hex: 'E16737' },
  Drools: { glyph: 'layers', hex: 'A28BFF' },
  Excel: { glyph: 'file', hex: '217346' },
  Abaqus: { glyph: 'layers', hex: '005386' },
}

function luminance(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

// Keep brand colour, but lift near-black marks in dark mode and deepen very light marks in light mode.
function readable(hex, theme) {
  const L = luminance(hex)
  if (theme === 'dark' && L < 0.06) return '#e6e8f5'
  if (theme === 'light' && L > 0.6) return `color-mix(in srgb, #${hex} 70%, #000)`
  return `#${hex}`
}

export function techColor(name, theme) {
  const b = brands[name]
  const hex = b ? b.hex : fallbacks[name]?.hex || '7E84A3'
  return readable(hex, theme)
}

export default function TechIcon({ name, size = 16 }) {
  const { theme } = useTheme()
  const b = brands[name]
  const color = techColor(name, theme)
  if (b) {
    return (
      <svg role="img" aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill={color}>
        <path d={b.path} />
      </svg>
    )
  }
  const f = fallbacks[name]
  return (
    <span style={{ color, display: 'inline-flex' }} aria-hidden="true">
      <Icon name={f?.glyph || 'layers'} size={size} />
    </span>
  )
}
