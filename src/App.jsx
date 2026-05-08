import { useState, useMemo, useEffect, useCallback } from 'react'
import {
  INITIAL_HABITS,
  COMPANION_NAMES,
  TRAITS,
  computeMagicState,
} from './data/mockData'
import { getRandomTeacher, getTeacherMessage } from './data/teacherData'
import {
  loadProfile,
  saveProfile,
  loadOrbs,
  saveOrbs,
  loadDailyState,
  saveDailyState,
  loadEntries,
  saveJournalEntries,
  saveReadingEntries,
  saveReflectionEntries,
  saveMathsEntries,
  clearDailyState,
  clearAll,
} from './lib/storage'

import AppShell from './components/AppShell'
import Header from './components/Header'
import MagicStateCard from './components/MagicStateCard'
import HabitCard from './components/HabitCard'
import CompanionHero from './components/companion/CompanionHero'
import CoachMessageCard from './components/CoachMessageCard'
import ActionStepsPanel from './components/ActionStepsPanel'
import BottomNav from './components/BottomNav'
import SpeechBubble from './components/SpeechBubble'
import DailyResetButton from './components/DailyResetButton'
import DayCompleteModal from './components/DayCompleteModal'
import OnboardingFlow from './onboarding/OnboardingFlow'
import JournalingScreen from './screens/JournalingScreen'
import MathsScreen from './screens/MathsScreen'
import ReadingScreen from './screens/ReadingScreen'
import HabitsScreen from './screens/HabitsScreen'
import CompanionScreen from './screens/CompanionScreen'
import ProgressScreen from './screens/ProgressScreen'

const DEFAULT_TRAITS = Object.fromEntries(TRAITS.map((t) => [t.id, 0]))
const STARTING_ORBS = 30

export default function App() {
  const [isOnboarded, setIsOnboarded] = useState(() => loadProfile().isOnboarded)
  const [profile, setProfile] = useState(() => loadProfile().profile)

  // Session teacher — picked once on mount, sticky for the session
  const [sessionTeacher] = useState(() => getRandomTeacher())

  const [habits, setHabits] = useState(() => loadDailyState(INITIAL_HABITS).habits)
  const [orbs, setOrbs] = useState(() => loadOrbs(STARTING_ORBS))
  const [coachMessage, setCoachMessage] = useState(null)
  const [speechBubble, setSpeechBubble] = useState(null)

  // Navigation
  const [activeScreen, setActiveScreen] = useState('home')

  // Entry history
  const [journalEntries, setJournalEntries] = useState(() => loadEntries().journalEntries)
  const [readingEntries, setReadingEntries] = useState(() => loadEntries().readingEntries)
  const [reflectionEntries, setReflectionEntries] = useState(() => loadEntries().reflectionEntries)
  const [mathsEntries, setMathsEntries] = useState(() => loadEntries().mathsEntries)

  // Full Magic celebration state
  const [showBurst, setShowBurst] = useState(false)
  const [showDayComplete, setShowDayComplete] = useState(false)
  const [fullMagicCelebrated, setFullMagicCelebrated] = useState(
    () => loadDailyState(INITIAL_HABITS).fullMagicCelebrated
  )

  useEffect(() => {
    const messageText = getTeacherMessage(sessionTeacher, 'general')
    setCoachMessage({ coach: sessionTeacher.name, message: messageText })
  }, [])

  // ─── Persist to localStorage ──────────────────────────────────────────────
  useEffect(() => { saveOrbs(orbs) }, [orbs])
  useEffect(() => { saveDailyState(habits, fullMagicCelebrated) }, [habits, fullMagicCelebrated])
  useEffect(() => { saveJournalEntries(journalEntries) }, [journalEntries])
  useEffect(() => { saveReadingEntries(readingEntries) }, [readingEntries])
  useEffect(() => { saveReflectionEntries(reflectionEntries) }, [reflectionEntries])
  useEffect(() => { saveMathsEntries(mathsEntries) }, [mathsEntries])

  const completedCount = useMemo(
    () => habits.filter((h) => h.completed).length,
    [habits]
  )
  const magicState = useMemo(() => computeMagicState(habits), [habits])

  // ─── Shared completion logic ──────────────────────────────────────────────
  function completeHabit(id, nextHabits) {
    const nextMagicState = computeMagicState(nextHabits)
    const isFullMagic = nextMagicState === 'Full Magic'
    const orbsEarned = isFullMagic ? 3 : 1

    setOrbs((o) => o + orbsEarned)

    const context = isFullMagic ? 'fullMagic' : id
    const messageText = getTeacherMessage(sessionTeacher, context)
    const msg = { coach: sessionTeacher.name, message: messageText }
    setCoachMessage(msg)
    setSpeechBubble({
      key: `${id}-${Date.now()}`,
      habitId: id,
      teacher: sessionTeacher,
      coach: sessionTeacher.name,
      message: messageText,
      orbsEarned,
      isFullMagic,
    })

    // Trigger aura burst + day complete modal once per day
    if (isFullMagic && !fullMagicCelebrated) {
      setFullMagicCelebrated(true)
      setShowBurst(true)
      setTimeout(() => setShowBurst(false), 2600)
      // Modal appears just after speech bubble auto-dismisses (4500ms)
      setTimeout(() => setShowDayComplete(true), 4800)
    }
  }

  // ─── Home habit card tap ──────────────────────────────────────────────────
  function handleToggleHabit(id) {
    const currentHabit = habits.find((h) => h.id === id)
    if (!currentHabit) return

    if (id === 'journal' && !currentHabit.completed) {
      setActiveScreen('journal')
      return
    }
    if (id === 'maths' && !currentHabit.completed) {
      setActiveScreen('maths')
      return
    }
    if (id === 'reading' && !currentHabit.completed) {
      setActiveScreen('reading')
      return
    }

    if (!currentHabit.completed) {
      const nextHabits = habits.map((h) =>
        h.id === id ? { ...h, completed: true } : h
      )
      setHabits(nextHabits)
      completeHabit(id, nextHabits)
    } else {
      setHabits((prev) =>
        prev.map((h) => (h.id === id ? { ...h, completed: false } : h))
      )
      setOrbs((o) => Math.max(0, o - 1))
    }
  }

  // ─── Maths complete ───────────────────────────────────────────────────────
  function handleMathsComplete(entry = null) {
    if (entry && (entry.text || entry.image)) {
      setMathsEntries((prev) => [
        { id: Date.now().toString(), text: entry.text ?? '', image: entry.image, timestamp: new Date() },
        ...prev,
      ])
    }
    const mathsAlreadyDone = habits.find((h) => h.id === 'maths')?.completed
    if (!mathsAlreadyDone) {
      const nextHabits = habits.map((h) =>
        h.id === 'maths' ? { ...h, completed: true } : h
      )
      setHabits(nextHabits)
      completeHabit('maths', nextHabits)
    }
    setActiveScreen('home')
  }

  // ─── Reading save ─────────────────────────────────────────────────────────
  function handleReadingSave(entry) {
    setReadingEntries((prev) => [entry, ...prev])
    const readingAlreadyDone = habits.find((h) => h.id === 'reading')?.completed
    if (!readingAlreadyDone) {
      const nextHabits = habits.map((h) =>
        h.id === 'reading' ? { ...h, completed: true } : h
      )
      setHabits(nextHabits)
      completeHabit('reading', nextHabits)
    }
    setActiveScreen('home')
  }

  // ─── Journal save ─────────────────────────────────────────────────────────
  function handleJournalSave(entry) {
    setJournalEntries((prev) => [entry, ...prev])
    const journalAlreadyDone = habits.find((h) => h.id === 'journal')?.completed
    if (!journalAlreadyDone) {
      const nextHabits = habits.map((h) =>
        h.id === 'journal' ? { ...h, completed: true } : h
      )
      setHabits(nextHabits)
      completeHabit('journal', nextHabits)
    }
    setActiveScreen('home')
  }

  // ─── Coach message refresh ────────────────────────────────────────────────
  function handleRefreshCoach() {
    const messageText = getTeacherMessage(sessionTeacher, 'general')
    setCoachMessage({ coach: sessionTeacher.name, message: messageText })
  }

  // ─── Day complete modal ───────────────────────────────────────────────────
  function handleReflectionSave(text) {
    setReflectionEntries((prev) => [
      { id: Date.now().toString(), text, timestamp: new Date() },
      ...prev,
    ])
    setShowDayComplete(false)
  }

  function handleReflectionSkip() {
    setShowDayComplete(false)
  }

  const handleDismissBubble = useCallback(() => setSpeechBubble(null), [])

  function handleReset() {
    clearDailyState()
    setHabits(INITIAL_HABITS)
    setOrbs(STARTING_ORBS)
    setSpeechBubble(null)
    setShowBurst(false)
    setShowDayComplete(false)
    setFullMagicCelebrated(false)
    const messageText = getTeacherMessage(sessionTeacher, 'general')
    setCoachMessage({ coach: sessionTeacher.name, message: messageText })
  }

  // ─── Onboarding gate ──────────────────────────────────────────────────────
  if (!isOnboarded) {
    return <OnboardingFlow onComplete={(data) => { saveProfile(data); setProfile(data); setIsOnboarded(true) }} />
  }

  const companion = {
    name: COMPANION_NAMES[profile.animal] ?? 'Companion',
    type: profile.animal ?? 'Dragon',
  }
  const traits = profile.traits ?? DEFAULT_TRAITS

  // ─── Maths screen ────────────────────────────────────────────────────────
  if (activeScreen === 'maths') {
    const mathsHabit = habits.find((h) => h.id === 'maths')
    return (
      <>
        <MathsScreen
          isCompleted={mathsHabit?.completed ?? false}
          onComplete={handleMathsComplete}
          onBack={() => setActiveScreen('home')}
        />
        {speechBubble && (
          <SpeechBubble
            key={speechBubble.key}
            bubble={speechBubble}
            onDismiss={handleDismissBubble}
          />
        )}
        {showDayComplete && (
          <DayCompleteModal
            companion={companion}
            onSave={handleReflectionSave}
            onSkip={handleReflectionSkip}
          />
        )}
      </>
    )
  }

  // ─── Reading screen ───────────────────────────────────────────────────────
  if (activeScreen === 'reading') {
    const readingHabit = habits.find((h) => h.id === 'reading')
    return (
      <>
        <ReadingScreen
          entries={readingEntries}
          isCompleted={readingHabit?.completed ?? false}
          onSave={handleReadingSave}
          onBack={() => setActiveScreen('home')}
        />
        {speechBubble && (
          <SpeechBubble
            key={speechBubble.key}
            bubble={speechBubble}
            onDismiss={handleDismissBubble}
          />
        )}
        {showDayComplete && (
          <DayCompleteModal
            companion={companion}
            onSave={handleReflectionSave}
            onSkip={handleReflectionSkip}
          />
        )}
      </>
    )
  }

  // ─── Journal screen ───────────────────────────────────────────────────────
  if (activeScreen === 'journal') {
    const journalHabit = habits.find((h) => h.id === 'journal')
    return (
      <>
        <JournalingScreen
          entries={journalEntries}
          isCompleted={journalHabit?.completed ?? false}
          onSave={handleJournalSave}
          onBack={() => setActiveScreen('home')}
        />
        {speechBubble && (
          <SpeechBubble
            key={speechBubble.key}
            bubble={speechBubble}
            onDismiss={handleDismissBubble}
          />
        )}
        {showDayComplete && (
          <DayCompleteModal
            companion={companion}
            onSave={handleReflectionSave}
            onSkip={handleReflectionSkip}
          />
        )}
      </>
    )
  }

  // ─── Habits tab ──────────────────────────────────────────────────────────
  if (activeScreen === 'habits') {
    return (
      <>
        <HabitsScreen
          habits={habits}
          onToggle={handleToggleHabit}
          onNavigate={setActiveScreen}
        />
        {speechBubble && (
          <SpeechBubble key={speechBubble.key} bubble={speechBubble} onDismiss={handleDismissBubble} />
        )}
        {showDayComplete && (
          <DayCompleteModal companion={companion} onSave={handleReflectionSave} onSkip={handleReflectionSkip} />
        )}
      </>
    )
  }

  // ─── Companion tab ────────────────────────────────────────────────────────
  if (activeScreen === 'companion') {
    return (
      <>
        <CompanionScreen
          companion={companion}
          traits={traits}
          orbs={orbs}
          magicState={magicState}
          onNavigate={setActiveScreen}
        />
        {speechBubble && (
          <SpeechBubble key={speechBubble.key} bubble={speechBubble} onDismiss={handleDismissBubble} />
        )}
        {showDayComplete && (
          <DayCompleteModal companion={companion} onSave={handleReflectionSave} onSkip={handleReflectionSkip} />
        )}
      </>
    )
  }

  // ─── Progress tab ─────────────────────────────────────────────────────────
  if (activeScreen === 'progress') {
    return (
      <>
        <ProgressScreen
          habits={habits}
          orbs={orbs}
          magicState={magicState}
          journalEntries={journalEntries}
          readingEntries={readingEntries}
          reflectionEntries={reflectionEntries}
          mathsEntries={mathsEntries}
          onNavigate={setActiveScreen}
        />
        {speechBubble && (
          <SpeechBubble key={speechBubble.key} bubble={speechBubble} onDismiss={handleDismissBubble} />
        )}
        {showDayComplete && (
          <DayCompleteModal companion={companion} onSave={handleReflectionSave} onSkip={handleReflectionSkip} />
        )}
      </>
    )
  }

  // ─── Home screen ─────────────────────────────────────────────────────────
  return (
    <div className="screen-enter">
      <AppShell
        header={<Header orbs={orbs} studentName={profile.animal ?? 'Student'} />}
        bottomNav={<BottomNav activeTab={activeScreen} onNavigate={setActiveScreen} />}
      >
        <MagicStateCard magicState={magicState} completedCount={completedCount} />

        <section>
          <p className="text-[10px] font-black tracking-widest text-white/30 uppercase mb-2 px-0.5">
            Daily Habits
          </p>
          <div className="grid grid-cols-3 gap-2">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggle={handleToggleHabit}
              />
            ))}
          </div>
        </section>

        <CompanionHero
          companion={companion}
          traits={traits}
          orbs={orbs}
          magicState={magicState}
          isBursting={showBurst}
        />

        {coachMessage && (
          <CoachMessageCard
            message={coachMessage.message}
            coach={coachMessage.coach}
            teacher={sessionTeacher}
            onRefresh={handleRefreshCoach}
          />
        )}

        <ActionStepsPanel habits={habits} />
        <DailyResetButton onReset={handleReset} />

        {/* Dev debug panel */}
        <details className="rounded-xl border border-white/[0.05] overflow-hidden">
          <summary className="px-4 py-2.5 text-white/15 text-[10px] font-bold tracking-widest
                              uppercase cursor-pointer hover:text-white/30 transition-colors
                              list-none flex items-center gap-2">
            <span>⚙</span> Dev Tools
          </summary>
          <div className="px-4 pb-4 pt-1 space-y-1.5 border-t border-white/[0.05]">
            {[
              ['Teacher', sessionTeacher.name],
              ['Magic', magicState],
              ['Orbs', orbs],
              ['Completed', `${completedCount}/3`],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-[11px]">
                <span className="text-white/25">{k}</span>
                <span className="text-white/45 font-mono">{v}</span>
              </div>
            ))}
          </div>
        </details>
      </AppShell>

      {speechBubble && (
        <SpeechBubble
          key={speechBubble.key}
          bubble={speechBubble}
          onDismiss={handleDismissBubble}
        />
      )}

      {showDayComplete && (
        <DayCompleteModal
          companion={companion}
          onSave={handleReflectionSave}
          onSkip={handleReflectionSkip}
        />
      )}
    </div>
  )
}
