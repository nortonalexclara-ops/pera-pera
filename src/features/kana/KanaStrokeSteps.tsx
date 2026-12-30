import type { Kana } from './mockKana'

// Une vignette par trait, cumulative : le trait ajouté à cette étape est en
// couleur, les précédents en gris. Les tracés kana sont des formes pleines
// (contrairement aux lignes des kanjis), d'où `--kana` : remplis, pas
// seulement contournés (voir SessionCard.css).
export default function KanaStrokeSteps({ kana }: { kana: Kana }) {
  return (
    <div className="stroke-order__steps">
      {kana.strokePaths.map((_, i) => (
        <div key={i} className="stroke-order__step stroke-order__step--kana">
          {/* Espace de coordonnées 1024×1024 (source animCJK) — différent
              des 109×109 des kanjis, voir mockKana.ts. */}
          <svg viewBox="0 0 1024 1024">
            {kana.strokePaths.slice(0, i + 1).map((d, j) => (
              <path key={j} d={d} className={j === i ? 'is-current' : undefined} />
            ))}
          </svg>
          <span className="stroke-order__step-number">{i + 1}</span>
        </div>
      ))}
    </div>
  )
}
