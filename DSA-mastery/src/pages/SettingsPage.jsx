import { useRef, useState } from 'react'
import { Download, RotateCcw, Save, Upload, User } from 'lucide-react'
import { useProgress } from '../context/ProgressContext.jsx'
import { exportStateAsJson } from '../utils/storage.js'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import ConfirmModal from '../components/ui/ConfirmModal.jsx'
import Badge from '../components/ui/Badge.jsx'

export default function SettingsPage() {
  const {
    state,
    overall,
    setDailyGoal,
    updatePreferences,
    resetAllProgress,
    importStateData,
    pushToast,
  } = useProgress()

  const [learnerName, setLearnerName] = useState(state.preferences.learnerName)
  const [targetYear, setTargetYear] = useState(state.preferences.targetPlacementYear)
  const [preferredLanguage, setPreferredLanguage] = useState(state.preferences.preferredLanguage)
  const [resetModalOpen, setResetModalOpen] = useState(false)
  const fileInputRef = useRef(null)

  const handleSaveProfile = (event) => {
    event.preventDefault()
    updatePreferences({
      learnerName: learnerName.trim() || 'Placement 2029 Aspirant',
      targetPlacementYear: targetYear,
      preferredLanguage,
    })
  }

  const handleExport = () => {
    exportStateAsJson(state)
    pushToast('Exported JSON progress backup', 'success')
  }

  const handleImportFile = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    try {
      const text = await file.text()
      const parsed = JSON.parse(text)
      const ok = importStateData(parsed)
      if (ok && parsed?.preferences) {
        if (parsed.preferences.learnerName) setLearnerName(parsed.preferences.learnerName)
        if (parsed.preferences.targetPlacementYear) setTargetYear(parsed.preferences.targetPlacementYear)
        if (parsed.preferences.preferredLanguage) setPreferredLanguage(parsed.preferences.preferredLanguage)
      }
    } catch {
      pushToast('Could not read JSON backup file', 'error')
    }
  }

  return (
    <div className="space-y-6 max-w-4xl min-w-0">
      {/* Header */}
      <section className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
          Settings
        </h2>
        <p className="text-sm text-slate-400">
          Customize your study targets, display options, and local backup data.
        </p>
      </section>

      {/* Profile Settings */}
      <Card className="p-5 sm:p-6">
        <form onSubmit={handleSaveProfile} className="space-y-5">
          <div className="flex items-center gap-2.5">
            <User className="size-5 text-blue-400" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold text-slate-100">Learner Profile</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-slate-300">Display Name</span>
              <input
                type="text"
                value={learnerName}
                onChange={(e) => setLearnerName(e.target.value)}
                maxLength={50}
                className="w-full h-10 px-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:border-blue-400/60 focus:outline-none"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-slate-300">Target Placement Year</span>
              <select
                value={targetYear}
                onChange={(e) => setTargetYear(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:border-blue-400/60 focus:outline-none cursor-pointer"
              >
                <option value="2027" className="bg-[#0b1224]">2027</option>
                <option value="2028" className="bg-[#0b1224]">2028</option>
                <option value="2029" className="bg-[#0b1224]">2029</option>
                <option value="2030" className="bg-[#0b1224]">2030</option>
              </select>
            </label>

            <label className="space-y-1.5 block sm:col-span-2">
              <span className="text-xs font-medium text-slate-300">Preferred Explanation Language</span>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:border-blue-400/60 focus:outline-none cursor-pointer"
              >
                <option value="C++" className="bg-[#0b1224]">C++17 (STL — Full Solutions Included)</option>
                <option value="Java" className="bg-[#0b1224]">Java (Reference option)</option>
                <option value="Python" className="bg-[#0b1224]">Python (Reference option)</option>
              </select>
            </label>
          </div>

          <div className="flex justify-end">
            <Button type="submit" variant="primary" size="sm">
              <Save className="size-4" aria-hidden="true" />
              Save Profile
            </Button>
          </div>
        </form>
      </Card>

      {/* Study Goal & Preferences */}
      <Card className="p-5 sm:p-6 space-y-5">
        <h3 className="text-base sm:text-lg font-bold text-slate-100">Study Goal &amp; Interface</h3>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-slate-200">Daily Learning Goal</span>
            <Badge variant="blue" className="tabular-nums">
              {state.dailyGoal} question{state.dailyGoal === 1 ? '' : 's'} / day
            </Badge>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            value={state.dailyGoal}
            onChange={(e) => setDailyGoal(Number(e.target.value))}
            aria-label="Daily learning goal slider"
            className="w-full accent-blue-500 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-500 tabular-nums">
            <span>1 / day</span>
            <span>10 / day</span>
            <span>20 / day</span>
          </div>
        </div>
      </Card>

      {/* Data Persistence & Backup */}
      <Card className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-100">
              Local Storage &amp; Backups
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Currently tracking {overall.completed} solved, {overall.inProgress} active,{' '}
              {overall.withNotes} notes, {state.testHistory.length} MCQ tests, and{' '}
              {state.mistakeNotebook.length} logged mistakes in browser storage.
            </p>
          </div>
          <Badge variant="emerald">Auto-sync On</Badge>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" onClick={handleExport}>
            <Download className="size-4" aria-hidden="true" />
            Export JSON Backup
          </Button>

          <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
            <Upload className="size-4" aria-hidden="true" />
            Import Backup
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
            aria-label="Import progress JSON file"
          />
        </div>

        <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-rose-300">Reset All Progress</p>
            <p className="text-xs text-slate-400">
              Clears all question statuses, streaks, bookmarks, notes, MCQ test history, spaced-repetition schedules, self-assessments, and mistake notebook entries.
            </p>
          </div>
          <Button variant="danger" onClick={() => setResetModalOpen(true)}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Reset to Zero
          </Button>
        </div>
      </Card>

      <ConfirmModal
        open={resetModalOpen}
        title="Reset all DSA Mastery progress?"
        description="This will reset all 120 question statuses, daily streak history, bookmarks, notes, MCQ test history, revision schedules, self-assessments, and mistake notebook back to zero. Consider exporting a JSON backup first."
        confirmLabel="Yes, Reset Everything"
        cancelLabel="Keep My Progress"
        variant="danger"
        onConfirm={() => {
          resetAllProgress()
          setResetModalOpen(false)
        }}
        onCancel={() => setResetModalOpen(false)}
      />
    </div>
  )
}
