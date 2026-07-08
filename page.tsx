'use client'

import { workouts } from '@/lib/data'
import { Glass } from '@/components/glass'
import { useLocal } from '@/lib/use-local'

export default function TrainingPage() {
  const [logs, setLogs] = useLocal<Record<string, string>>('maxim-training-logs', {})

  return (
    <section className="space-y-4">
      <Glass>
        <h2 className="text-2xl font-black mb-3">Trainingsziel</h2>
        <div className="flex flex-wrap gap-2">
          <span className="pill rounded-full px-3 py-1 font-bold">Brust 2×/Woche</span>
          <span className="pill rounded-full px-3 py-1 font-bold">Schultern 3×/Woche</span>
          <span className="pill rounded-full px-3 py-1 font-bold">Rücken 3×/Woche</span>
          <span className="rounded-full px-3 py-1 font-bold bg-gold/20 text-gold border border-gold/30">Beine auf Erhalt</span>
        </div>
      </Glass>

      {workouts.map((w, index) => (
        <details key={w.day} open={index === 0} className="glass rounded-[28px] p-4">
          <summary className="text-xl font-black">{w.day} – {w.title}</summary>
          <p className="text-mint font-bold mt-3">{w.focus}</p>
          <div className="mt-4 space-y-2">
            {w.items.map(([exercise, sets]) => {
              const key = `${w.day}-${exercise}`
              return (
                <div key={key} className="soft rounded-2xl p-3 grid grid-cols-[1fr_auto] gap-3 items-center">
                  <div>
                    <p className="font-bold">{exercise}</p>
                    <p className="text-sm text-zinc-400">{sets}</p>
                  </div>
                  <input
                    className="w-24 rounded-xl p-2 text-sm"
                    placeholder="kg"
                    value={logs[key] || ''}
                    onChange={(e) => setLogs({...logs, [key]: e.target.value})}
                  />
                </div>
              )
            })}
          </div>
        </details>
      ))}
    </section>
  )
}
