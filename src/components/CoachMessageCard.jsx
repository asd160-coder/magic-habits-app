import { Quote } from 'lucide-react'
import TeacherCoachCard from './teacher/TeacherCoachCard'

export default function CoachMessageCard({ message, coach, teacher, onRefresh }) {
  if (teacher) {
    return <TeacherCoachCard teacher={teacher} message={message} onRefresh={onRefresh} />
  }

  // Fallback for any codepath that doesn't yet pass a teacher
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-lg bg-violet-500/20 border border-violet-500/30 flex items-center justify-center">
          <Quote size={13} className="text-violet-400" />
        </div>
        <span className="text-[10px] font-black tracking-widest text-violet-400 uppercase">
          Coach Message
        </span>
      </div>
      <p className="text-white/80 text-sm leading-relaxed italic mb-3">"{message}"</p>
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-full bg-violet-500/30 flex items-center justify-center text-[10px]">★</div>
        <span className="text-white/40 text-xs font-medium">{coach}</span>
      </div>
    </div>
  )
}
