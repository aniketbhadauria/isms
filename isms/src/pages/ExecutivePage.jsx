/* eslint-disable react/prop-types */

import { SectionTitle } from '../components/ui'

function ExecutivePage() {
  return (
    <>
      <SectionTitle
        title="District, State & National Governance"
        subtitle="National analytics command center for attendance, crisis monitoring, district comparisons, and KPM reporting."
      />

      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              National Overview Dashboard
            </p>
            <h3 className="mt-1 text-2xl font-bold text-slate-900">Executive Command Center</h3>
            <p className="text-sm text-slate-500">Jun 1 - Aug 31, 2026</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <KpiStat label="Schools Reporting" value="7,052" note="4h refresh" />
            <KpiStat label="Attendance Rate" value="94.1%" note="+1.3%" />
            <KpiStat label="Active Alerts" value="34" note="Real-time" />
            <KpiStat label="PDF Queue" value="128" note="<60 sec SLA" />
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-12">
          <aside className="hidden xl:flex xl:col-span-1 xl:flex-col xl:items-center xl:gap-3">
            <div className="rounded-full bg-slate-900 px-3 py-2 text-xs font-bold text-white">N</div>
            {['A', 'C', 'D', 'R', 'P'].map((item) => (
              <div
                key={item}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-500"
              >
                {item}
              </div>
            ))}
            <div className="mt-auto flex h-8 w-8 items-center justify-center rounded-full bg-cyan-700 text-xs font-semibold text-white">
              MY
            </div>
          </aside>

          <div className="space-y-4 xl:col-span-11">
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start justify-between">
                  <h4 className="text-sm font-semibold text-slate-700">District Performance Comparison</h4>
                  <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
                    Sort {'<='} 2 sec
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-[110px_1fr] gap-4">
                  <div className="relative mx-auto h-24 w-24 rounded-full border-10 border-cyan-200 border-t-cyan-600 border-r-emerald-400">
                    <div className="absolute inset-0 flex items-center justify-center text-center">
                      <div>
                        <p className="text-xl font-bold text-slate-900">96%</p>
                        <p className="text-[10px] uppercase text-slate-500">KPI Fit</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <DistrictLine name="Selangor" value="98.6" color="bg-red-500" />
                    <DistrictLine name="Johor" value="95.2" color="bg-orange-500" />
                    <DistrictLine name="Penang" value="92.8" color="bg-lime-500" />
                    <DistrictLine name="Sabah" value="87.4" color="bg-slate-300" />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start justify-between">
                  <h4 className="text-sm font-semibold text-slate-700">Map Preview</h4>
                  <span className="rounded-full bg-cyan-100 px-2 py-1 text-xs font-semibold text-cyan-700">
                    Attendance Intensity
                  </span>
                </div>
                <div className="mt-4 rounded-xl bg-slate-200/70 p-3">
                  <div className="relative h-40 overflow-hidden rounded-lg bg-slate-300">
                    <div className="absolute left-4 top-6 h-24 w-24 rounded-full bg-red-400/70 blur-xl"></div>
                    <div className="absolute left-14 top-8 h-20 w-28 rounded-full bg-yellow-300/80 blur-xl"></div>
                    <div className="absolute left-24 top-10 h-20 w-24 rounded-full bg-lime-400/80 blur-xl"></div>
                    <div className="absolute inset-y-0 right-0 w-2/5 bg-slate-400/80"></div>
                    <div className="absolute bottom-3 left-6 rounded-2xl bg-slate-900 px-4 py-2">
                      <p className="text-2xl font-bold text-emerald-400">$3.2M</p>
                      <p className="text-xs text-slate-200">Western Corridor Utilization</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start justify-between">
                  <h4 className="text-sm font-semibold text-slate-700">Crisis Monitoring Centre</h4>
                  <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700">
                    Real-time Priority
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  <AlertRow label="Bullying Incidents" value="12" severity="High" />
                  <AlertRow label="Discipline Cases" value="27" severity="Medium" />
                  <AlertRow label="Flood-Affected Schools" value="8" severity="High" />
                  <AlertRow label="Infectious Disease Flags" value="5" severity="Critical" />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start justify-between">
                  <h4 className="text-sm font-semibold text-slate-700">KPM Reporting Engine</h4>
                  <span className="rounded-full bg-violet-100 px-2 py-1 text-xs font-semibold text-violet-700">
                    PDF {'<='} 60 sec
                  </span>
                </div>
                <div className="mt-4">
                  <div className="mb-3 h-28 rounded-xl bg-linear-to-r from-cyan-100 via-orange-100 to-red-200 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                      New Request Trend
                    </p>
                    <div className="mt-4 flex items-end gap-3">
                      <div className="h-6 w-14 rounded-full bg-cyan-500/70"></div>
                      <div className="h-8 w-16 rounded-full bg-orange-500/70"></div>
                      <div className="h-10 w-20 rounded-full bg-red-500/70"></div>
                    </div>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    <Tag text="PDF Export" tone="bg-red-100 text-red-700" />
                    <Tag text="Excel Export" tone="bg-slate-200 text-slate-700" />
                    <Tag text="Executive Summary" tone="bg-cyan-100 text-cyan-700" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function KpiStat({ label, value, note }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
      <p className="text-lg font-bold text-slate-900 md:text-2xl">{value}</p>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="text-xs text-slate-400">{note}</p>
    </div>
  )
}

function DistrictLine({ name, value, color }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`}></span>
      <span className="w-24 text-slate-600">{name}</span>
      <div className="h-1 flex-1 rounded bg-slate-200">
        <div className="h-1 rounded bg-slate-500" style={{ width: `${Math.min(value, 100)}%` }}></div>
      </div>
      <span className="w-12 text-right font-semibold text-slate-800">{value}%</span>
    </div>
  )
}

function AlertRow({ label, value, severity }) {
  let tone = 'bg-amber-100 text-amber-700'
  if (severity === 'Critical') tone = 'bg-red-200 text-red-800'
  if (severity === 'High') tone = 'bg-orange-200 text-orange-800'

  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2">
      <div>
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        <p className="text-xs text-slate-500">Auto-synced from district feeds</p>
      </div>
      <div className="text-right">
        <p className="text-lg font-bold text-slate-900">{value}</p>
        <span className={`rounded-full px-2 py-1 text-xs font-semibold ${tone}`}>{severity}</span>
      </div>
    </div>
  )
}

function Tag({ text, tone }) {
  return (
    <div className={`rounded-full px-3 py-2 text-center text-xs font-semibold ${tone}`}>{text}</div>
  )
}

export default ExecutivePage
