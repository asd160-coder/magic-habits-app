import { Home, CheckSquare, Sparkles, BarChart2 } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home',      label: 'Home',      icon: Home },
  { id: 'habits',    label: 'Habits',    icon: CheckSquare },
  { id: 'companion', label: 'Companion', icon: Sparkles },
  { id: 'progress',  label: 'Progress',  icon: BarChart2 },
]

export default function BottomNav({ activeTab = 'home', onNavigate }) {
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-20
                 bg-[#0d0d1a]/95 backdrop-blur-md border-t border-white/[0.08]
                 px-2 pb-safe"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-around py-1.5">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = id === activeTab
          return (
            <button
              key={id}
              onClick={() => onNavigate?.(id)}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center gap-0.5 min-w-[44px] min-h-[44px]
                          justify-center px-3 py-2 rounded-xl transition-all duration-150
                          ${isActive ? 'text-violet-400' : 'text-white/25 hover:text-white/50'}`}
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 1.5}
              />
              <span className={`text-[10px] font-bold tracking-wide
                ${isActive ? 'text-violet-400' : 'text-white/25'}`}>
                {label}
              </span>
              {isActive && (
                <div className="w-1 h-1 rounded-full bg-violet-400" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
