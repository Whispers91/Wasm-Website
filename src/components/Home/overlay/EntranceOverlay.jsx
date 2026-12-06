
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  CodeXml,
  ShieldCheck,
  GitCompareArrows,
} from 'lucide-react'

export default function EntranceOverlay() {
  const [isOpen, setIsOpen] = useState(
    () => sessionStorage.getItem('ledger-intro-seen') !== 'true'
  )

  const enterWebsite = () => {
    sessionStorage.setItem('ledger-intro-seen', 'true')
    setIsOpen(false)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-y-auto bg-[#080D18] px-6 py-12"
        >
          {/* Background grid */}
          <div className="pointer-events-none absolute inset-0 opacity-30">
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:28px_28px]" />
          </div>

          <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-full max-w-5xl -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.13),transparent_70%)]" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-2"
          >
            {/* Left: Introduction */}
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-lg border border-primary-light/30 bg-primary/10 text-primary-light">
                  <CodeXml size={24} strokeWidth={1.8} />
                </span>

                <span className="text-xl font-semibold tracking-[0.2em] text-text">
                  LEDGER
                </span>
              </div>

              <div className="mt-12 flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary-light" />
                <span className="font-mono-code text-[11px] tracking-[0.18em] text-primary-light">
                  WEBASSEMBLY CAPABILITY INTELLIGENCE
                </span>
              </div>

              <h1 className="mt-6 max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-text sm:text-5xl lg:text-[54px]">
                Every capability change.
                <span className="block text-primary-light">
                  Accounted for.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-text-muted">
                Understand what your WebAssembly components can access.
                Compare releases, identify new capabilities, and enforce
                security policies before changes reach production.
              </p>

              <button
                type="button"
                onClick={enterWebsite}
                className="group mt-10 inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition-all duration-200 hover:bg-blue-600 hover:shadow-blue-900/30 active:translate-y-0.5"
              >
                Enter Ledger
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>

              <p className="mt-5 font-mono-code text-[10px] tracking-wide text-text-subtle">
                DETECT. COMPARE. GOVERN.
              </p>
            </div>

            {/* Right: Capability comparison preview */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-full rounded-xl border border-border bg-[#0D1524]/90 p-5 shadow-2xl shadow-black/30"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-text">
                  <GitCompareArrows
                    size={17}
                    className="text-primary-light"
                  />
                  Release comparison
                </div>

                <span className="font-mono-code text-[10px] text-text-subtle">
                  LEDGER / DIFF
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border bg-[#111C2E] p-3">
                  <span className="font-mono-code text-[10px] text-text-subtle">
                    BASELINE
                  </span>
                  <p className="mt-2 text-sm font-semibold text-text">
                    v0.4.1
                  </p>
                  <p className="mt-1 font-mono-code text-[10px] text-text-subtle">
                    Approved release
                  </p>
                </div>

                <div className="rounded-lg border border-primary/30 bg-primary/[0.06] p-3">
                  <span className="font-mono-code text-[10px] text-primary-light">
                    NEW RELEASE
                  </span>
                  <p className="mt-2 text-sm font-semibold text-text">
                    v0.4.2
                  </p>
                  <p className="mt-1 font-mono-code text-[10px] text-text-subtle">
                    Updated component
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-code text-[11px] text-text-muted">
                    DECLARED CAPABILITIES
                  </span>
                  <span className="font-mono-code text-[10px] text-text-subtle">
                    IMPORT DIFF
                  </span>
                </div>

                <div className="space-y-2 rounded-lg border border-border bg-[#080D18] p-4 font-mono-code text-xs">
                  <div className="flex items-center gap-3 text-text-muted">
                    <span className="text-text-subtle">=</span>
                    wasi:io/poll
                  </div>

                  <div className="flex items-center gap-3 text-text-muted">
                    <span className="text-text-subtle">=</span>
                    wasi:filesystem/types
                  </div>

                  <div className="my-3 border-t border-border" />

                  <motion.div
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8, duration: 0.4 }}
                    className="flex items-center gap-3 text-emerald-400"
                  >
                    <span>+</span>
                    wasi:http
                  </motion.div>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-lg border border-amber-400/20 bg-amber-400/[0.05] p-3">
                <ShieldCheck
                  size={17}
                  className="mt-0.5 shrink-0 text-amber-400"
                />

                <div>
                  <p className="text-xs font-semibold text-amber-300">
                    Policy evaluation required
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-text-muted">
                    A newly declared capability was detected and must be
                    evaluated against the configured policy.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="font-mono-code text-[10px] text-text-subtle">
                  CAPABILITY ANALYSIS
                </span>
                <span className="font-mono-code text-[10px] text-primary-light">
                  READY
                </span>
              </div>
            </motion.div>
          </motion.div>

          <span className="absolute bottom-6 left-0 right-0 text-center font-mono-code text-[10px] tracking-wider text-text-subtle">
            WEBASSEMBLY COMPONENT SECURITY
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
