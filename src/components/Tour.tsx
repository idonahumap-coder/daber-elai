import { useState } from 'react'
import { Icon } from './Icon'

const KEY = 'tour-done'
export const tourSeen = () => { try { return !!localStorage.getItem(KEY) } catch { return true } }
export const resetTour = () => { try { localStorage.removeItem(KEY) } catch { /* */ } }

const STEPS: { icon: string; title: string; text: string }[] = [
  { icon: 'mic', title: 'פשוט לדבר', text: 'לחיצה על המיקרופון הירוק ומדברים כמו שמדברים לחבר: "מחר בעשר להתקשר לרואה החשבון, ולקנות חלב". לחיצה ארוכה מקליטה כל עוד מחזיקים.' },
  { icon: 'check', title: 'לאשר ולסדר', text: 'אחרי ההקלטה מופיעות המשימות שהבנתי. אפשר לתקן, למחוק או לגרור בין אישי, עבודה, בית וקניות, ואז לאשר.' },
  { icon: 'home', title: 'לחיצה על משימה', text: 'נפתח חלון קטן: ביצעתי, דחה או בטל. שם גם מעבירים משימה לעולם אחר, ולוחצים "עריכה" לכל השאר.' },
  { icon: 'cal', title: 'עולמות', text: 'למעלה בבית בוחרים מה לראות: הכל, אישי, עבודה או בית. משימות בעולם "בית" משותפות עם בן או בת הזוג.' },
  { icon: 'idea', title: 'גם בלי לדבר', text: 'אפשר לכתוב משימה בשורה שבבית, או לצלם פתק בכתב יד והוא יהפוך למשימות. תזכורות יגיעו בזמן.' }
]

export default function Tour({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const done = () => { try { localStorage.setItem(KEY, '1') } catch { /* */ } setLeaving(true); setTimeout(onDone, 220) }
  const s = STEPS[i]
  const last = i === STEPS.length - 1
  return (
    <>
      <div className={'overlay pop-ov' + (leaving ? ' out' : '')} style={{ zIndex: 60 }} />
      <div className={'pop tour' + (leaving ? ' out' : '')} style={{ zIndex: 61 }} role="dialog" aria-label="הדרכה">
        <div className="between">
          <span className="small muted">{i + 1} מתוך {STEPS.length}</span>
          <button className="btn ghost sm" onClick={done}>דלג</button>
        </div>
        <div key={i} className="col tour-step" style={{ alignItems: 'center', textAlign: 'center', gap: 14, padding: '6px 4px 2px' }}>
          <div className="tour-icon"><Icon name={s.icon} size={30} stroke={1.75} /></div>
          <div style={{ fontSize: 21, fontWeight: 600 }}>{s.title}</div>
          <div className="muted" style={{ lineHeight: 1.65, fontSize: 15 }}>{s.text}</div>
        </div>
        <div className="row" style={{ justifyContent: 'center', gap: 6 }}>
          {STEPS.map((_, k) => <span key={k} className={'tour-dot' + (k === i ? ' on' : '')} />)}
        </div>
        <div className="row" style={{ gap: 10 }}>
          {i > 0 && <button className="btn" onClick={() => setI(i - 1)}>הקודם</button>}
          <button className="btn primary grow" onClick={() => (last ? done() : setI(i + 1))}>{last ? 'יאללה, מתחילים' : 'הבא'}</button>
        </div>
      </div>
    </>
  )
}
