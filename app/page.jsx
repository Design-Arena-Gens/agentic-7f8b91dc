"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { clsx } from "clsx";
import AnimatedBackground from "../components/AnimatedBackground";

const badges = ["Fortune 100", "SOC2", "On?prem & VPC", "BYOK"];

function LogoRow() {
  return (
    <div className="container-2xl mt-14 opacity-80">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6 items-center">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-8 rounded bg-white/5 border border-white/10" />
        ))}
      </div>
    </div>
  );
}

function Pill({ children }) {
  return (
    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300">
      {children}
    </span>
  );
}

function Toggle({ value, onChange }) {
  return (
    <div className="glass relative inline-flex p-1 rounded-full">
      {["Unstructured", "Workflow Intelligence"].map((label, idx) => (
        <button
          key={label}
          onClick={() => onChange(idx)}
          className={clsx(
            "relative z-10 px-4 py-1.5 rounded-full text-sm",
            value === idx ? "text-white" : "text-zinc-400"
          )}
        >
          {label}
        </button>
      ))}
      <motion.span
        layout
        className="absolute inset-y-1 w-1/2 rounded-full bg-white/10"
        animate={{ left: value === 0 ? 4 : "50%" }}
        transition={{ type: "spring", stiffness: 500, damping: 40 }}
      />
    </div>
  );
}

function Diagram({ mode }) {
  // mode 0: Unstructured, 1: Workflow
  return (
    <div className="w-full grid md:grid-cols-2 gap-6">
      <div className="glass p-5 rounded-xl">
        <div className="text-xs uppercase tracking-wider text-zinc-400 mb-3">Inputs</div>
        <div className="grid grid-cols-2 gap-3">
          {["Docs", "Tickets", "Code", "Schemas", "Calls", "Images"].map((x) => (
            <div key={x} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-500" />
              <span className="text-sm text-zinc-300">{x}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="glass p-5 rounded-xl">
        <div className="text-xs uppercase tracking-wider text-zinc-400 mb-3">{mode === 0 ? "Raw Silos" : "Workflow Graph"}</div>
        <div className="relative h-40">
          <svg viewBox="0 0 400 160" className="absolute inset-0">
            {mode === 0 ? (
              <>
                {[50, 90, 130].map((y, i) => (
                  <g key={i}>
                    <circle cx={80} cy={y} r={18} className="fill-zinc-700" />
                    <circle cx={200} cy={y} r={18} className="fill-zinc-700" />
                    <circle cx={320} cy={y} r={18} className="fill-zinc-700" />
                  </g>
                ))}
              </>
            ) : (
              <>
                <defs>
                  <linearGradient id="g" x1="0" x2="1">
                    <stop offset="0%" stopColor="#5F96FF" />
                    <stop offset="100%" stopColor="#2F76FF" />
                  </linearGradient>
                </defs>
                {[60, 100].map((y, i) => (
                  <g key={i}>
                    <circle cx={80} cy={y} r={10} className="fill-white/20" />
                    <circle cx={200} cy={y - 20} r={14} className="fill-white/20" />
                    <circle cx={320} cy={y} r={10} className="fill-white/20" />
                    <path d={`M 90 ${y} C 140 ${y - 30}, 160 ${y - 30}, 190 ${y - 20}`} stroke="url(#g)" strokeWidth="2" fill="none" />
                    <path d={`M 210 ${y - 20} C 260 ${y - 10}, 280 ${y - 10}, 310 ${y}`} stroke="url(#g)" strokeWidth="2" fill="none" />
                  </g>
                ))}
              </>
            )}
          </svg>
        </div>
      </div>
      <div className="glass p-5 rounded-xl md:col-span-2">
        <div className="text-xs uppercase tracking-wider text-zinc-400 mb-3">Agentic Stack</div>
        <div className="code overflow-auto">
          <pre className="whitespace-pre leading-6">
{`pipeline:
  ingest:
    - ocr: invoices/*
    - asr: calls/*.wav
  enrich:
    - pii_redact
    - schema_link
  compile:
    - tasks: derive_workflow_graph
  serve:
    - agents: plan, act, review
`}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const [mode, setMode] = useState(1);
  const [email, setEmail] = useState("");

  const headline = useMemo(
    () => (
      <>
        Turn enterprise data into
        <span className="relative inline-block mx-2">
          <span className="absolute -inset-1 blur-2xl bg-brand-500/30 rounded" />
          <span className="relative bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">workflow intelligence</span>
        </span>
        for next?gen AI
      </>
    ),
    []
  );

  return (
    <main className="relative overflow-hidden">
      <AnimatedBackground intensity={mode === 0 ? 0.35 : 0.7} hueShift={mode === 0 ? 210 : 225} />

      <nav className="container-2xl pt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-md bg-gradient-to-br from-brand-400 to-brand-600" />
          <span className="font-semibold tracking-tight">Axion</span>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          {badges.map((b) => (
            <Pill key={b}>{b}</Pill>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a className="text-sm text-zinc-300 hover:text-white" href="#">Docs</a>
          <a className="text-sm text-zinc-300 hover:text-white" href="#">Security</a>
          <a className="text-sm text-zinc-300 hover:text-white" href="#">Contact</a>
        </div>
      </nav>

      <section className="container-2xl pt-20 pb-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3">
            <Toggle value={mode} onChange={setMode} />
            <span className="text-sm text-zinc-400">Make data agent?ready</span>
          </div>
          <h1 className="mt-6 text-4xl sm:text-6xl font-semibold tracking-[-0.02em] leading-tight">
            {headline}
          </h1>
          <p className="mt-5 text-lg text-zinc-300 max-w-2xl">
            Axion compiles your unstructured, proprietary data into a live workflow graph that agents can plan over, act on, and verify?securely across modalities and silos.
          </p>

          <form className="mt-8 flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work email"
              className="w-full sm:w-80 glass rounded-lg px-4 py-3 outline-none text-sm placeholder:text-zinc-500 focus:border-white/20"
            />
            <button className="rounded-lg px-5 py-3 bg-gradient-to-r from-brand-500 to-brand-700 hover:from-brand-400 hover:to-brand-600 text-white text-sm font-medium">
              Book a demo
            </button>
            <button className="rounded-lg px-5 py-3 glass text-white text-sm font-medium">
              See interactive tour
            </button>
          </form>
        </div>

        <div className="mt-10">
          <Diagram mode={mode} />
        </div>

        <div className="mt-10 grid grid-cols-3 gap-4">
          {[{
            kpi: "10x",
            label: "Faster agent planning",
          },{
            kpi: "70%",
            label: "Lower ops overhead",
          },{
            kpi: "99.9%",
            label: "Policy?aligned actions",
          }].map(({kpi,label}) => (
            <div key={label} className="glass rounded-xl p-5">
              <div className="text-2xl font-semibold bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">{kpi}</div>
              <div className="text-sm text-zinc-400 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <LogoRow />

      <footer className="container-2xl py-12 text-sm text-zinc-500">
        ? {new Date().getFullYear()} Axion Intelligence
      </footer>
    </main>
  );
}
