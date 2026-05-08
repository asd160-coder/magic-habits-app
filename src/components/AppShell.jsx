import StarField from './StarField'

export default function AppShell({ header, children, bottomNav }) {
  return (
    <div className="h-[100dvh] bg-[#0d0d1a] flex flex-col max-w-md mx-auto relative">
      <StarField />
      {header}
      <main className="flex-1 overflow-y-auto overflow-x-hidden px-4 pt-2 pb-32 space-y-3">
        {children}
      </main>
      {bottomNav}
    </div>
  )
}
