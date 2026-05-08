const K = {
  onboarded:        'mh_onboarded',
  profile:          'mh_profile',
  orbs:             'mh_orbs',
  daily:            'mh_daily_',      // + YYYY-MM-DD
  journalEntries:   'mh_journal',
  readingEntries:   'mh_reading',
  reflectionEntries:'mh_reflections',
  mathsEntries:     'mh_maths',
}

function today() {
  return new Date().toISOString().slice(0, 10) // YYYY-MM-DD
}

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw !== null ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
}

// ─── Profile ──────────────────────────────────────────────────────────────────
export function loadProfile() {
  return {
    isOnboarded: read(K.onboarded, false),
    profile:     read(K.profile, null),
  }
}

export function saveProfile(profile) {
  write(K.profile, profile)
  write(K.onboarded, true)
}

// ─── Orbs ─────────────────────────────────────────────────────────────────────
export function loadOrbs(fallback) {
  return read(K.orbs, fallback)
}

export function saveOrbs(orbs) {
  write(K.orbs, orbs)
}

// ─── Daily habits (auto-resets each calendar day) ─────────────────────────────
export function loadDailyState(initialHabits) {
  const stored = read(K.daily + today(), null)
  if (stored) {
    return {
      habits:              stored.habits              ?? initialHabits,
      fullMagicCelebrated: stored.fullMagicCelebrated ?? false,
    }
  }
  return { habits: initialHabits, fullMagicCelebrated: false }
}

export function saveDailyState(habits, fullMagicCelebrated) {
  write(K.daily + today(), { habits, fullMagicCelebrated })
}

// ─── Entries (accumulate over time) ───────────────────────────────────────────
export function loadEntries() {
  return {
    journalEntries:    read(K.journalEntries,    []),
    readingEntries:    read(K.readingEntries,    []),
    reflectionEntries: read(K.reflectionEntries, []),
    mathsEntries:      read(K.mathsEntries,      []),
  }
}

export function saveJournalEntries(entries)    { write(K.journalEntries,    entries) }
export function saveReadingEntries(entries)    { write(K.readingEntries,    entries) }
export function saveReflectionEntries(entries) { write(K.reflectionEntries, entries) }
export function saveMathsEntries(entries)      { write(K.mathsEntries,      entries) }

// ─── All daily states (for calendar) ─────────────────────────────────────────
export function loadAllDailyStates() {
  const result = {}
  try {
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith(K.daily)) {
        const date = key.slice(K.daily.length)
        const data = read(key, null)
        if (data) result[date] = data
      }
    })
  } catch {}
  return result
}

// ─── Dev reset (clears today's session only, keeps history + profile) ─────────
export function clearDailyState() {
  try { localStorage.removeItem(K.daily + today()) } catch {}
}

// ─── Full wipe (for hard reset) ───────────────────────────────────────────────
export function clearAll() {
  try {
    Object.values(K).forEach((k) => {
      // K.daily is a prefix — scan all keys
      if (k === K.daily) {
        Object.keys(localStorage)
          .filter((lk) => lk.startsWith(k))
          .forEach((lk) => localStorage.removeItem(lk))
      } else {
        localStorage.removeItem(k)
      }
    })
  } catch {}
}
