import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SpeakButton from '../../components/ui/SpeakButton'
import FicheOverlayShell from '../kanji/FicheOverlayShell'
import WritingCanvas from '../kanji/WritingCanvas'
import KanaStrokeSteps from './KanaStrokeSteps'
import type { Kana } from './mockKana'
import '../kanji/SessionCard.css'
import './KanaChart.css'

interface KanaSheetProps {
  // Tout l'alphabet affiché, dans l'ordre du tableau — pour passer au kana
  // précédent/suivant sans refermer la fenêtre.
  list: Kana[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

/** Fenêtre ouverte en touchant un kana du tableau : lecture, ordre des traits, entraînement. */
export default function KanaSheet({ list, index, onChange, onClose }: KanaSheetProps) {
  const [showGuide, setShowGuide] = useState(true)
  const kana = list[index]
  const count = kana.strokePaths.length

  return (
    <FicheOverlayShell ariaLabel={`Kana ${kana.character}`} backLabel="Retour au tableau" onClose={onClose}>
      <div className="kana-sheet">
        <div className="kana-sheet__head">
          <button
            type="button"
            className="kana-sheet__nav"
            onClick={() => onChange(index - 1)}
            disabled={index === 0}
            title="Kana précédent"
          >
            <ChevronLeft size={28} strokeWidth={2} />
          </button>
          <div className="kana-sheet__identity">
            <span className="kanji-fiche__char">{kana.character}</span>
            <p className="kana-sheet__romaji">
              {kana.romaji}
              <SpeakButton text={kana.character} />
            </p>
          </div>
          <button
            type="button"
            className="kana-sheet__nav"
            onClick={() => onChange(index + 1)}
            disabled={index === list.length - 1}
            title="Kana suivant"
          >
            <ChevronRight size={28} strokeWidth={2} />
          </button>
        </div>

        <p className="flip-card__label">
          Ordre des traits — {count} trait{count > 1 ? 's' : ''}
        </p>
        <KanaStrokeSteps kana={kana} />

        <label className="kana-sheet__toggle">
          <input type="checkbox" checked={showGuide} onChange={(e) => setShowGuide(e.target.checked)} />
          Afficher le modèle pour repasser dessus
        </label>
        <div className="kana-sheet__practice">
          <WritingCanvas
            strokeKey={kana.id}
            title="À toi"
            guide={
              showGuide && (
                <svg className="kana-sheet__guide" viewBox="0 0 1024 1024" aria-hidden="true">
                  {kana.strokePaths.map((d, i) => (
                    <path key={i} d={d} />
                  ))}
                </svg>
              )
            }
          />
        </div>

        <p className="kana-sheet__example">
          {kana.example.word}
          <SpeakButton text={kana.example.word} />
          <span className="kana-sheet__meaning">{kana.example.meaning}</span>
        </p>
      </div>
    </FicheOverlayShell>
  )
}
