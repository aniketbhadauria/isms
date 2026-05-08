import { NavLink, Outlet } from 'react-router-dom'
import { TopPill } from './ui'

const navItems = [
  { to: '/student', label: 'Student Module' },
  { to: '/teacher', label: 'Teacher Module' },
  { to: '/executive', label: 'Executive Dashboard' },
]

function PortalLayout() {
  return (
    <div className="min-h-screen px-3 py-4 md:px-6 md:py-6">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-3xl border border-slate-200 bg-white p-4 shadow-md lg:sticky lg:top-6 lg:h-fit">
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-700">ISMS 2.0</p>
          <h2 className="mt-2 text-lg font-bold text-slate-900">Portal Navigation</h2>
          <nav className="mt-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-cyan-600 text-white shadow'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="rounded-3xl border border-slate-200 bg-white/90 shadow-xl backdrop-blur">
          <header className="border-b border-slate-200 p-5 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-700">
              Nationwide Digital Education Platform
            </p>
            <h1 className="mt-2 text-2xl font-bold text-slate-900 md:text-4xl">
              Integrated School Management System Portal
            </h1>
            <p className="mt-3 max-w-4xl text-sm text-slate-600 md:text-base">
              Modernizing Malaysia&apos;s K-12 ecosystem with role-based workflows for students,
              teachers, school administrators, district leaders, and national policy makers.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              <TopPill label="Platform" value="Desktop + Mobile Web" />
              <TopPill label="Coverage" value="Years 1-6, Forms 1-5" />
              <TopPill label="Streams" value="Science, Arts, TVET" />
              <TopPill label="Assessments" value="SBA / CA / PAJSK" />
              <TopPill label="Engine" value="AI-powered insights" />
            </div>
          </header>

          <section className="p-5 md:p-8">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 md:p-6">
              <Outlet />
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default PortalLayout
