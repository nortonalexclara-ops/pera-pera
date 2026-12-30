import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import ChoiceButtonGroup from '../../components/ui/ChoiceButtonGroup'
import { mockHiraganaList, mockKatakanaList } from './mockKana'
import KanaSheet from './KanaSheet'
import './KanaChart.css'

const SCRIPTS = ['Hiragana', 'Katakana']
const VOWELS = ['a', 'i', 'u', 'e', 'o']

// Disposition traditionnelle (gojūon) : une ligne par consonne, une colonne
// par voyelle, "・" = case vide. Écrite en hiragana ; la version katakana
// est au même rang dans sa liste (voir KANA_TABLE, mockKana.ts).
const SECTIONS = [
  {
    title: 'Les 46 de base',
    rows: ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や・ゆ・よ', 'らりるれろ', 'わ・・・を', 'ん・・・・'],
  },
  { title: 'Avec les deux petits traits ゛', rows: ['がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ'] },
  { title: 'Avec le petit rond ゜', rows: ['ぱぴぷぺぽ'] },
]

export default function KanaChart() {
  const [script, setScript] = useState(SCRIPTS[0])
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const close = useCallback(() => setOpenIndex(null), [])
  const list = script === 'Katakana' ? mockKatakanaList : mockHiraganaList

  return (
    <section className="kana-chart">
      <h2 className="kana-chart__title">Tableau des kana</h2>
      <p className="kana-chart__hint">
        Apprends-les ligne par ligne, de gauche à droite (les numéros donnent l&apos;ordre). Touche un kana pour voir
        ses traits et t&apos;entraîner.
      </p>
      <ChoiceButtonGroup options={SCRIPTS} selected={[script]} onToggle={setScript} />

      {SECTIONS.map((section) => (
        <div key={section.title} className="kana-chart__section">
          <p className="custom-builder__label">{section.title}</p>
          <div className="kana-chart__grid kana-chart__grid--head" aria-hidden="true">
            {VOWELS.map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
          {section.rows.map((row) => (
            <div key={row} className="kana-chart__grid">
              {Array.from(row).map((char, column) => {
                const index = mockHiraganaList.findIndex((k) => k.character === char)
                if (index < 0) return <span key={column} />
                const kana = list[index]
                return (
                  <button key={column} type="button" className="kana-chart__cell" onClick={() => setOpenIndex(index)}>
                    <span className="kana-chart__order">{index + 1}</span>
                    <span className="kana-chart__char">{kana.character}</span>
                    <span className="kana-chart__romaji">{kana.romaji}</span>
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      ))}

      {/* Portail : la page Kana est animée à l'entrée (transform), ce qui
          empêcherait le panneau `position: fixed` de couvrir l'écran. */}
      {openIndex !== null &&
        createPortal(<KanaSheet list={list} index={openIndex} onChange={setOpenIndex} onClose={close} />, document.body)}
    </section>
  )
}
