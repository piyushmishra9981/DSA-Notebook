import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Eye, EyeOff, MessageSquareQuote } from 'lucide-react'
import { INTERVIEW_PROMPTS } from '../../data/interview/bank.js'
import { QUESTIONS } from '../../data/questions.js'
import { getSolutionForQuestion } from '../../data/solutions/index.js'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'

export default function InterviewPracticePanel() {
  const [deckMode, setDeckMode] = useState('core') // 'core' | 'followups'
  const [index, setIndex] = useState(0)
  const [attempt, setAttempt] = useState('')
  const [revealed, setRevealed] = useState(false)

  const followUpDeck = useMemo(() => {
    return QUESTIONS.flatMap((q) => {
      const sol = getSolutionForQuestion(q.id)
      if (!sol?.interview?.followUps?.length) return []
      return sol.interview.followUps.slice(0, 1).map((fu, i) => ({
        id: `fu-${q.id}-${i}`,
        type: 'Follow-Up',
        difficulty: q.difficulty,
        topic: `#${String(q.number).padStart(3, '0')} · ${q.title}`,
        prompt: fu,
        answer: sol.interview.script,
      }))
    })
  }, [])

  const cards = deckMode === 'core' ? INTERVIEW_PROMPTS : followUpDeck
  const safeIdx = Math.min(index, Math.max(0, cards.length - 1))
  const card = cards[safeIdx]

  const switchCard = (nextIdx) => {
    setIndex(nextIdx)
    setAttempt('')
    setRevealed(false)
  }

  return (
    <div className="space-y-5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-900/90 border border-slate-800 p-1">
          <button
            type="button"
            onClick={() => { setDeckMode('core'); switchCard(0) }}
            className={`h-8 px-3 rounded-lg text-xs font-semibold cursor-pointer ${
              deckMode === 'core' ? 'brand-gradient-bg text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Core Concepts ({INTERVIEW_PROMPTS.length})
          </button>
          <button
            type="button"
            onClick={() => { setDeckMode('followups'); switchCard(0) }}
            className={`h-8 px-3 rounded-lg text-xs font-semibold cursor-pointer ${
              deckMode === 'followups' ? 'brand-gradient-bg text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            120 Problem Follow-Ups ({followUpDeck.length})
          </button>
        </div>

        <span className="font-mono text-xs text-slate-400 tabular-nums">
          Card {safeIdx + 1} / {cards.length}
        </span>
      </div>

      {card && (
        <Card className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="violet">{card.type}</Badge>
            <Badge variant="blue">{card.topic}</Badge>
            <Badge variant={card.difficulty === 'hard' ? 'rose' : card.difficulty === 'easy' ? 'emerald' : 'amber'}>
              {card.difficulty}
            </Badge>
          </div>

          <div className="flex items-start gap-3">
            <MessageSquareQuote className="size-5 text-blue-400 shrink-0 mt-1" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold text-slate-100 leading-relaxed">
              {card.prompt}
            </h3>
          </div>

          <textarea
            value={attempt}
            onChange={(e) => setAttempt(e.target.value)}
            rows={4}
            placeholder="Write your own answer or outline out loud FIRST before revealing the explanation..."
            aria-label="Your interview answer attempt"
            className="w-full rounded-xl bg-slate-950/75 border border-slate-800 p-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none resize-y"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              variant={revealed ? 'secondary' : 'primary'}
              size="sm"
              onClick={() => setRevealed((v) => !v)}
            >
              {revealed ? (
                <>
                  <EyeOff className="size-4" aria-hidden="true" /> Hide Explanation
                </>
              ) : (
                <>
                  <Eye className="size-4" aria-hidden="true" /> Reveal Expert Answer
                </>
              )}
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={safeIdx === 0}
                onClick={() => switchCard(safeIdx - 1)}
              >
                <ChevronLeft className="size-4" aria-hidden="true" /> Prev
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={safeIdx >= cards.length - 1}
                onClick={() => switchCard(safeIdx + 1)}
              >
                Next <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {revealed && (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4 text-sm text-emerald-100 leading-relaxed">
              <strong className="text-emerald-300 block mb-1">Expert Answer:</strong>
              {card.answer}
            </div>
          )}
        </Card>
      )}
    </div>
  )
}
