import { useEffect, useMemo, useState } from 'react'
import clsx from 'clsx'
import { motion } from 'framer-motion'
import Particles from 'react-tsparticles'
import { loadSlim } from 'tsparticles-slim'
import type { Engine, ISourceOptions } from 'tsparticles-engine'
import {
  Cpu,
  Link2,
  Moon,
  PlugZap,
  Shield,
  Sun,
  Timer,
  Activity,
  Coins,
  FolderKanban,
  Bot,
} from 'lucide-react'
import {
  connections,
  crons,
  missingTools,
  projects,
  security,
  skills,
  subAgents,
  systemHealth,
  usage,
} from './mock'

type ThemeMode = 'dark' | 'light'

function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>('dark')

  useEffect(() => {
    const saved = (localStorage.getItem('mc_theme') as ThemeMode | null) ?? 'dark'
    setTheme(saved)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('mc_theme', theme)
  }, [theme])

  return { theme, setTheme }
}

function ThemeToggle({ theme, setTheme }: { theme: ThemeMode; setTheme: (t: ThemeMode) => void }) {
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="group inline-flex items-center gap-2 rounded-full border border-border/10 bg-card/35 px-3 py-2 text-sm text-fg backdrop-blur-xl transition hover:border-accent/30 hover:bg-card/50"
    >
      <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full border border-border/10 bg-card/45">
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
        <span
          className="pointer-events-none absolute -inset-3 rounded-full opacity-0 blur-md transition group-hover:opacity-70"
          style={{ background: 'radial-gradient(circle, rgb(var(--accent)/.35), transparent 60%)' }}
        />
      </span>
      <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}

function Dot({ tone }: { tone: 'good' | 'warn' | 'bad' | 'neutral' }) {
  return (
    <span
      className={clsx(
        'h-2 w-2 rounded-full',
        tone === 'good' && 'bg-good',
        tone === 'warn' && 'bg-warn',
        tone === 'bad' && 'bg-bad',
        tone === 'neutral' && 'bg-fg/30'
      )}
    />
  )
}

function SectionCard({
  title,
  icon,
  subtitle,
  children,
  className,
}: {
  title: string
  icon: React.ReactNode
  subtitle?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
      className={clsx(
        'group relative overflow-hidden rounded-3xl border border-border/10 bg-card/25 p-5 backdrop-blur-xl',
        'shadow-[0_0_0_1px_rgb(var(--border)/0.06),0_30px_100px_rgb(0_0_0/0.35)]',
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(800px 240px at 20% 0%, rgb(var(--accent)/.20), transparent 60%), radial-gradient(900px 260px at 80% 10%, rgb(var(--accent2)/.18), transparent 62%)',
        }}
      />
      <header className="relative mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border/10 bg-card/45">
            {icon}
          </span>
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-fg">{title}</h2>
            {subtitle ? <div className="mt-0.5 text-xs text-muted/60">{subtitle}</div> : null}
          </div>
        </div>
        <div className="h-8 w-8 rounded-2xl border border-border/10 bg-card/35 opacity-0 transition group-hover:opacity-100">
          <div
            className="h-full w-full animate-spin-slow rounded-2xl"
            style={{
              background:
                'conic-gradient(from 90deg, rgb(var(--accent)/0.0), rgb(var(--accent)/0.6), rgb(var(--accent2)/0.0))',
              maskImage: 'radial-gradient(circle, transparent 56%, black 58%)',
              WebkitMaskImage: 'radial-gradient(circle, transparent 56%, black 58%)',
            }}
          />
        </div>
      </header>
      <div className="relative">{children}</div>
    </motion.section>
  )
}

function SpaceParticles() {
  const init = async (engine: Engine) => {
    await loadSlim(engine)
  }

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        number: { value: 160, density: { enable: true, area: 900 } },
        color: { value: ['#ffffff', '#a5f3fc', '#c4b5fd'] },
        shape: { type: 'circle' },
        opacity: {
          value: { min: 0.08, max: 0.55 },
          animation: { enable: true, speed: 0.6, sync: false, startValue: 'random', destroy: 'none' },
        },
        size: { value: { min: 0.6, max: 2.2 } },
        move: {
          enable: true,
          speed: 0.35,
          direction: 'none',
          random: true,
          straight: false,
          outModes: { default: 'out' },
        },
        links: {
          enable: true,
          distance: 150,
          opacity: 0.08,
          color: '#a5b4fc',
          width: 1,
        },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: ['grab', 'bubble'] },
          onClick: { enable: true, mode: ['push'] },
        },
        modes: {
          grab: { distance: 180, links: { opacity: 0.18 } },
          bubble: { distance: 140, size: 2.6, opacity: 0.6, duration: 1.2 },
          push: { quantity: 2 },
        },
      },
    }),
    []
  )

  return <Particles id="tsparticles" init={init} options={options} className="absolute inset-0" />
}

function FloatingOrbits() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-24 top-10 h-64 w-64 rounded-full border border-accent/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute -right-24 top-28 h-80 w-80 rounded-full border border-accent2/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute left-1/3 -bottom-40 h-[520px] w-[520px] rounded-full border border-fg/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        className="absolute left-16 top-44 h-6 w-6 rounded-full bg-accent/70 blur-[1px]"
        animate={{ y: [0, -16, 0], x: [0, 10, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-20 top-24 h-8 w-8 rounded-full bg-accent2/60 blur-[1px]"
        animate={{ y: [0, 18, 0], x: [0, -8, 0] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

function Dashboard() {
  const { theme, setTheme } = useTheme()

  return (
    <div className={clsx('relative min-h-dvh overflow-hidden', 'overlay-cockpit')}>
      <SpaceParticles />
      <FloatingOrbits />
      <div className="pointer-events-none absolute inset-0 stars" />
      <div className="pointer-events-none absolute inset-0 vignette" />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs tracking-[0.35em] text-muted/70">MISSION CONTROL • V6</div>
            <h1 className="mt-2 text-3xl font-semibold">Cockpit HUD</h1>
            <p className="mt-2 max-w-xl text-sm text-muted/70">Pilot-grade readouts, orbiting instruments, neon HUD overlays.</p>
          </div>

          <div className="flex items-center gap-3">
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hidden sm:flex items-center gap-2 rounded-full border border-border/10 bg-card/30 px-3 py-2 text-xs text-muted/70 backdrop-blur-xl"
            >
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-good/50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-good" />
              </span>
              Live telemetry
            </motion.div>
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        </header>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12"
        >
          <div className="lg:col-span-4 space-y-4">
            <SectionCard title="🧠 Skills" subtitle="Liste complète" icon={<Cpu size={16} />}>
              <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                {skills.map((s) => (
                  <motion.div
                    key={s.name}
                    whileHover={{ scale: 1.01 }}
                    className="flex items-center justify-between rounded-2xl border border-border/10 bg-card/30 px-3 py-2 text-sm"
                  >
                    <span className="text-fg">{s.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="hidden sm:inline text-[11px] text-muted/60">{s.version ?? '—'}</span>
                      <Dot tone={s.status === 'ok' ? 'good' : s.status === 'warn' ? 'warn' : 'bad'} />
                      <span className="text-xs text-muted/70">{s.status}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-3 text-xs text-muted/60">{skills.length} total</div>
            </SectionCard>

            <SectionCard title="🔗 Connexions" subtitle="Services et intégrations" icon={<Link2 size={16} />}>
              <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                {connections.map((c) => (
                  <motion.div
                    key={c.name}
                    whileHover={{ scale: 1.01 }}
                    className="rounded-2xl border border-border/10 bg-card/30 px-3 py-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">{c.name}</div>
                        <div className="mt-1 text-xs text-muted/70">{c.note}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Dot tone={c.status === 'connected' ? 'good' : c.status === 'degraded' ? 'warn' : 'bad'} />
                        <span className="text-xs text-muted/70">{c.status}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="🚧 Manques" subtitle="Outils suggérés" icon={<PlugZap size={16} />}>
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                {missingTools.map((m) => (
                  <motion.div
                    key={m.name}
                    whileHover={{ scale: 1.01 }}
                    className="rounded-2xl border border-border/10 bg-card/30 px-3 py-3"
                  >
                    <div className="text-sm font-semibold">{m.name}</div>
                    <div className="mt-1 text-xs text-muted/70">{m.why}</div>
                  </motion.div>
                ))}
              </div>
            </SectionCard>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <SectionCard
              title="🔋 Santé système"
              subtitle={'Uptime ' + systemHealth.uptime + ' • Errors ' + systemHealth.recentErrors}
              icon={<Activity size={16} />}
            >
              <div className="rounded-3xl border border-border/10 bg-card/25 p-4">
                <div className="text-xs text-muted/70">API status</div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {systemHealth.apiStatus.map((a) => (
                    <div
                      key={a.name}
                      className="flex items-center justify-between rounded-2xl border border-border/10 bg-card/20 px-3 py-2 text-sm"
                    >
                      <span className="text-muted/70">{a.name}</span>
                      <span className={clsx('text-xs font-semibold', a.status === 'ok' ? 'text-good' : 'text-warn')}>
                        {a.status.toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-3xl border border-border/10 bg-card/25 p-4">
                  <div className="text-xs text-muted/70">Recent errors</div>
                  <div className="mt-1 text-2xl font-semibold">{systemHealth.recentErrors}</div>
                </div>
                <div className="rounded-3xl border border-border/10 bg-card/25 p-4">
                  <div className="text-xs text-muted/70">Uptime</div>
                  <div className="mt-1 text-2xl font-semibold">{systemHealth.uptime}</div>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="💰 Usage / Coûts" subtitle="Dernières 24h" icon={<Coins size={16} />}>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-3xl border border-border/10 bg-card/25 p-4">
                  <div className="text-xs text-muted/70">Tokens</div>
                  <div className="mt-1 text-2xl font-semibold">{usage.tokens24h.toLocaleString()}</div>
                </div>
                <div className="rounded-3xl border border-border/10 bg-card/25 p-4">
                  <div className="text-xs text-muted/70">Cost</div>
                  <div className="mt-1 text-2xl font-semibold">{'$' + usage.cost24h.toFixed(2)}</div>
                </div>
              </div>
              <div className="mt-3 rounded-3xl border border-border/10 bg-card/20 p-4">
                <div className="text-xs text-muted/70">Top models</div>
                <div className="mt-3 space-y-2">
                  {usage.topModels.map((m) => (
                    <div key={m.name} className="flex items-center justify-between gap-3">
                      <div className="text-sm font-semibold">{m.name}</div>
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-28 overflow-hidden rounded-full bg-fg/10">
                          <div className="h-full rounded-full bg-accent" style={{ width: m.share + '%' }} />
                        </div>
                        <div className="w-10 text-right text-xs text-muted/70">{m.share}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SectionCard>

            <SectionCard title="⏰ Crons" subtitle="Jobs planifiés" icon={<Timer size={16} />}>
              <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                {crons.map((c) => (
                  <motion.div
                    key={c.name}
                    whileHover={{ scale: 1.01 }}
                    className="flex items-start justify-between rounded-2xl border border-border/10 bg-card/30 px-3 py-3"
                  >
                    <div>
                      <div className="text-sm font-semibold">{c.name}</div>
                      <div className="mt-1 text-xs text-muted/70">{c.schedule}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-muted/60">next</div>
                      <div className="text-sm font-medium">{c.next}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </SectionCard>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <SectionCard title="📋 Projets" subtitle="En cours / terminés" icon={<FolderKanban size={16} />}>
              <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                {projects.map((p) => (
                  <motion.div
                    key={p.name}
                    whileHover={{ scale: 1.01 }}
                    className="rounded-2xl border border-border/10 bg-card/30 px-3 py-3"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold">{p.name}</div>
                        <div className="mt-1 text-xs text-muted/70">Updated {p.updated}</div>
                      </div>
                      <Dot tone={p.status === 'done' ? 'good' : p.status === 'blocked' ? 'bad' : 'neutral'} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="🤖 Sub-agents" subtitle="Historique" icon={<Bot size={16} />}>
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                {subAgents.map((a) => (
                  <motion.div
                    key={a.id}
                    whileHover={{ scale: 1.01 }}
                    className="rounded-2xl border border-border/10 bg-card/30 px-3 py-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold">{a.task}</div>
                        <div className="mt-0.5 text-xs text-muted/70">{a.result}</div>
                      </div>
                      <span className="text-xs text-muted/70">{a.when}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="🔒 Sécurité" subtitle="Audit & recommandations" icon={<Shield size={16} />} className="border-bad/20">
              <div className="rounded-2xl border border-border/10 bg-card/20 px-3 py-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted/70">Global security score</div>
                    <div className="mt-1 text-3xl font-semibold">{security.score}</div>
                  </div>
                  <div
                    className={clsx(
                      'rounded-full px-3 py-1 text-xs font-semibold border',
                      security.score >= 85
                        ? 'border-good/30 bg-good/10 text-good'
                        : security.score >= 70
                          ? 'border-warn/35 bg-warn/10 text-warn'
                          : 'border-bad/35 bg-bad/10 text-bad'
                    )}
                  >
                    {security.score >= 85 ? 'STRONG' : security.score >= 70 ? 'WATCH' : 'RISK'}
                  </div>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-fg/10">
                  <div
                    className={clsx(
                      'h-full rounded-full',
                      security.score >= 85 ? 'bg-good' : security.score >= 70 ? 'bg-warn' : 'bg-bad'
                    )}
                    style={{ width: security.score + '%' }}
                  />
                </div>
              </div>

              <div className="mt-3 grid gap-2">
                {security.alerts.map((a) => (
                  <div key={a.title} className="rounded-2xl border border-border/10 bg-card/20 px-3 py-3">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold">{a.title}</div>
                      <div className={clsx('text-xs font-semibold', a.severity === 'high' ? 'text-bad' : 'text-warn')}>
                        {a.severity.toUpperCase()}
                      </div>
                    </div>
                    <div className="mt-1 text-xs text-muted/70">{a.note}</div>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-2xl border border-border/10 bg-card/20 px-3 py-3">
                <div className="text-xs text-muted/70">API keys</div>
                <div className="mt-2 space-y-2">
                  {security.apiKeys.map((k) => (
                    <div key={k.name} className="flex items-start justify-between gap-3 text-sm">
                      <div>
                        <div className="font-semibold">{k.name}</div>
                        <div className="mt-0.5 text-xs text-muted/70">{k.note}</div>
                      </div>
                      <Dot tone={k.status === 'ok' ? 'good' : k.status === 'warn' ? 'warn' : 'bad'} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 rounded-2xl border border-border/10 bg-card/20 px-3 py-3">
                <div className="text-xs text-muted/70">Recent access</div>
                <div className="mt-2 space-y-2">
                  {security.access.map((x) => (
                    <div key={x.when + '-' + x.ip + '-' + x.action} className="flex items-center justify-between text-xs">
                      <span className="text-muted/70">
                        {x.when} • {x.ip}
                      </span>
                      <span className={clsx('font-semibold', x.result === 'success' ? 'text-good' : 'text-bad')}>
                        {x.action}:{x.result}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 rounded-2xl border border-border/10 bg-card/20 px-3 py-3">
                <div className="text-xs text-muted/70">Recommendations</div>
                <ul className="mt-2 space-y-1 text-xs text-muted/70">
                  {security.recommendations.map((r) => (
                    <li key={r}>• {r}</li>
                  ))}
                </ul>
              </div>
            </SectionCard>
          </div>
        </motion.div>

        <footer className="mt-10 text-xs text-muted/60">v6 • Space Mission Control • no login</footer>
      </div>
    </div>
  )
}

function App() {
  return <Dashboard />
}

export default App
