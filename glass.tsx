export function Glass({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return <div className={`glass rounded-[28px] p-4 md:p-5 ${className}`}>{children}</div>
}

export function Metric({ label, value, sub }: { label: string, value: string, sub: string }) {
  return (
    <div className="soft rounded-3xl p-4">
      <p className="text-sm text-zinc-300">{label}</p>
      <p className="text-2xl font-black mt-1">{value}</p>
      <p className="text-sm text-zinc-400 mt-1">{sub}</p>
    </div>
  )
}
