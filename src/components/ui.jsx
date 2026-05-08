/* eslint-disable react/prop-types */

export function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-bold text-slate-900 md:text-2xl">{title}</h2>
      <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
    </div>
  )
}

export function CardGrid({ items }) {
  return (
    <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.title}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{item.value}</p>
          <p className="mt-1 text-xs text-slate-600">{item.sub}</p>
        </div>
      ))}
    </div>
  )
}

export function FeaturePanel({ title, badge, features }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold text-slate-900">{title}</h3>
        <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-800">
          {badge}
        </span>
      </div>
      <ul className="space-y-2 text-sm text-slate-700">
        {features.map((feature) => (
          <li key={feature} className="rounded-lg bg-slate-50 px-3 py-2">
            {feature}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function TopPill({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
    </div>
  )
}

export function MiniMetric({ title, value }) {
  return (
    <div className="rounded-xl border border-amber-200 bg-white p-3">
      <p className="text-xs uppercase tracking-wide text-amber-700">{title}</p>
      <p className="mt-1 text-sm font-bold text-amber-900">{value}</p>
    </div>
  )
}
