import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Sun,
  Moon,
  CheckCircle,
  Warning,
  ShieldWarning,
  Lightning,
  Globe,
  Users,
  SealCheck,
  Lock,
  Scan,
  ArrowRight,
} from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const FRAMEWORKS = ["React", "Next.js", "Vue", "Nuxt", "Remix", "SvelteKit", "Angular", "Astro", "+5 more"];

const STATS = [
  { value: "14,209", label: "sites scanned" },
  { value: "3.4", label: "avg issues found" },
  { value: "~45s", label: "avg scan time" },
  { value: "12", label: "frameworks supported" },
];

const HOW_IT_WORKS = [
  { num: "01", icon: Globe, title: "Paste your URL", desc: "We detect your framework automatically. No install, no config, no signup." },
  { num: "02", icon: ShieldWarning, title: "We scan like an attacker", desc: "We analyze your JS to find secrets, broken checks, and risky patterns attackers target." },
  { num: "03", icon: Lightning, title: "See what's leaking", desc: "Plain-English findings — what it is, who can exploit it, how to fix it." },
];

const SCAN_LINES = [
  { ok: true,  text: "Loading JS bundles",     detail: "3 files" },
  { ok: true,  text: "Parsing API endpoints",  detail: "12 routes" },
  { ok: true,  text: "Checking auth patterns", detail: "done" },
  { ok: false, text: "Scanning for secrets",   detail: "2 found" },
];

const FINDINGS = [
  {
    severity: "Critical",
    title: "Any user can read anyone's orders",
    desc: "No ownership check on /api/orders/:id — change the ID and you get someone else's data.",
    file: "pages/api/orders/[id].js",
    links: ["How to exploit", "How to fix", "See the line"],
  },
  {
    severity: "Critical",
    title: "Stripe live key in your bundle",
    desc: "sk_live_* found in vendor.chunk.js — visible to anyone who opens DevTools.",
    file: "vendor.chunk.js:1",
    snippet: "sk_live_4xK2mNp8…",
    links: ["Rotate key", "How to fix", "See the line"],
  },
];

const SCAN_TARGETS = [
  { icon: SealCheck, label: "Your site",          desc: "check before you ship" },
  { icon: Users,     label: "Your client's site",  desc: "find issues before they do" },
  { icon: Globe,     label: "Any public site",     desc: "see what's out there" },
];

const FREE_FEATURES = ["1 free scan", "2 findings shown", "Framework detection"];
const PRO_FEATURES  = [
  "Unlimited scans",
  "All findings + how to fix each one",
  "Re-scan on every deploy",
  "Email alert on new issues",
];

export default function Home() {
  const [url, setUrl]   = useState("");
  const [dark, setDark] = useState(false);

  useEffect(() => { setDark(document.documentElement.classList.contains("dark")); }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch (_) {}
  }

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Alert Banner */}
      <div className="bg-destructive text-white text-sm font-semibold text-center py-3 px-4 tracking-wide flex items-center justify-center gap-2.5">
        <Warning weight="fill" className="size-4 shrink-0" />
        Attackers can read your frontend right now
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <nav className="flex items-center justify-between max-w-6xl mx-auto px-8 h-16">
          <span
            className="glitch text-3xl font-black tracking-tight select-none"
            data-text="leakli"
          >
            leakli
          </span>

          <div className="hidden sm:flex items-center gap-8">
            <a href="#how-it-works" className="text-base text-muted-foreground hover:text-foreground transition-colors">How it works</a>
            <a href="#pricing"      className="text-base text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon-sm" onClick={toggleTheme} aria-label="Toggle theme">
              {dark ? <Sun weight="regular" /> : <Moon weight="regular" />}
            </Button>
            <Button variant="outline" size="default" className="text-base">Sign in</Button>
            <Button variant="outline" size="default" className="text-base">Sign up</Button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="dot-grid border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-[1fr_380px] gap-12 items-center">

            {/* Left: copy */}
            <div>
              <Badge variant="outline" className="mb-6 gap-1.5 text-muted-foreground text-xs">
                <span className="size-1.5 rounded-full bg-destructive animate-pulse" />
                Free scan · No signup required
              </Badge>

              <h1 className="text-5xl sm:text-6xl font-bold tracking-tight leading-[1.08] mb-5">
                Your site is
                <br />probably leaking
                <br />
                <span className="text-destructive">secrets</span>{" "}
                <span className="text-[var(--accent-green-dark)]">right now</span>
              </h1>

              <p className="text-sm text-muted-foreground mb-8 leading-relaxed max-w-sm">
                Paste your URL. We scan your JS and find exposed keys,
                broken auth, and data leaks — in 45 seconds.
              </p>

              <div className="flex items-stretch max-w-sm border border-border bg-card mb-3">
                <Input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://your-app.com"
                  className="border-0 h-9 focus-visible:ring-0 focus-visible:border-0 bg-transparent"
                />
                <Separator orientation="vertical" className="h-5 self-center" />
                <Button variant="ghost" size="sm" className="shrink-0 px-3 h-9 gap-1 text-xs font-semibold">
                  Scan <ArrowRight weight="bold" className="size-3" />
                </Button>
              </div>

              <p className="text-xs text-muted-foreground mb-7">Free · No account needed · results in ~45s</p>

              <div className="flex flex-wrap gap-1.5">
                {FRAMEWORKS.map((fw) => (
                  <Badge key={fw} variant="outline" className="text-muted-foreground font-normal text-xs">
                    {fw}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Right: scan preview card */}
            <div className="hidden lg:block">
              <Card className="ring-1 ring-foreground/10 text-xs">
                <CardHeader className="border-b px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Scan weight="regular" className="size-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground font-mono">acme-app.vercel.app</span>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-destructive font-medium">
                      <span className="size-1.5 rounded-full bg-destructive animate-pulse" />
                      scanning
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="px-4 py-3 flex flex-col gap-2.5">
                  {SCAN_LINES.map((line, i) => (
                    <div key={i} className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        {line.ok
                          ? <CheckCircle weight="fill" className="size-3.5 text-[var(--accent-green-dark)] shrink-0" />
                          : <Warning     weight="fill" className="size-3.5 text-destructive shrink-0" />
                        }
                        <span className={cn("text-xs font-mono", !line.ok && "text-destructive font-semibold")}>
                          {line.text}
                        </span>
                      </div>
                      <span className={cn("text-xs font-mono shrink-0", line.ok ? "text-muted-foreground" : "text-destructive font-bold")}>
                        {line.detail}
                      </span>
                    </div>
                  ))}
                </CardContent>
                <Separator />
                <CardContent className="px-4 py-3">
                  <p className="text-xs text-muted-foreground mb-2 font-mono">Findings</p>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start gap-2 p-2 bg-destructive/5 border border-destructive/20">
                      <Badge variant="destructive" className="shrink-0 text-xs">Critical</Badge>
                      <span className="text-xs font-mono text-foreground leading-relaxed">Stripe live key in vendor.js</span>
                    </div>
                    <div className="flex items-start gap-2 p-2 bg-destructive/5 border border-destructive/20">
                      <Badge variant="destructive" className="shrink-0 text-xs">Critical</Badge>
                      <span className="text-xs font-mono text-foreground leading-relaxed">Missing auth on /api/orders/:id</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-muted/40 border border-border opacity-50 select-none">
                      <Badge variant="secondary" className="shrink-0 text-xs text-muted-foreground">Med</Badge>
                      <span className="text-xs font-mono blur-sm text-foreground">████████████████</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="px-4 py-3 flex items-center justify-between border-t">
                  <span className="text-xs text-muted-foreground font-mono">3 issues · 45s</span>
                  <Button variant="outline" size="xs" className="gap-1">
                    Full report <ArrowUpRight weight="bold" className="size-3" />
                  </Button>
                </CardFooter>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="border-y border-border">
        <div className="max-w-6xl mx-auto px-6 flex items-center divide-x divide-border">
          {STATS.map((s) => (
            <div key={s.label} className="flex-1 flex items-center gap-2.5 px-6 py-3">
              <p className="text-sm font-bold tracking-tight tabular-nums">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-16">
        <SectionLabel>How it works</SectionLabel>
        <div className="mt-8 grid sm:grid-cols-3 gap-0 border border-border divide-y sm:divide-y-0 sm:divide-x divide-border">
          {HOW_IT_WORKS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="p-6 flex flex-col gap-4 bg-background">
                <div className="flex items-start justify-between">
                  <div className="size-8 border border-border flex items-center justify-center shrink-0">
                    <Icon weight="regular" className="size-4 text-muted-foreground" />
                  </div>
                  <span className="text-2xl font-bold text-muted-foreground/20 font-mono">{step.num}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">{step.title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Separator />

      {/* Sample Report */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-start justify-between mb-8">
          <SectionLabel>Sample report</SectionLabel>
          <span className="text-xs text-muted-foreground">Real SaaS — redacted for privacy</span>
        </div>

        <Card>
          <CardHeader className="border-b px-4 py-3 flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Globe weight="regular" className="size-3.5 text-muted-foreground" />
              <span className="text-xs font-mono text-muted-foreground">acme-app.vercel.app</span>
            </div>
            <Badge variant="destructive">3 issues found</Badge>
          </CardHeader>

          <CardContent className="p-0">
            {FINDINGS.map((f, i) => (
              <div key={i} className={cn("px-4 py-4 flex items-start gap-3", i > 0 && "border-t border-border")}>
                <Badge variant="destructive" className="shrink-0 mt-0.5">{f.severity}</Badge>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold mb-1">{f.title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-2">{f.desc}</p>
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <code className="text-xs bg-muted px-2 py-0.5 text-muted-foreground font-mono">{f.file}</code>
                    {f.snippet && <code className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 font-mono border border-destructive/20">{f.snippet}</code>}
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    {f.links.map((l) => (
                      <button key={l} className="text-xs text-destructive hover:opacity-70 transition-opacity">{l} →</button>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* blurred finding */}
            <div className="px-4 py-4 border-t border-border flex items-center gap-3">
              <Badge variant="secondary" className="shrink-0 text-muted-foreground">Med</Badge>
              <div className="flex-1 flex flex-col gap-1.5">
                <div className="h-2.5 w-52 bg-muted" />
                <div className="h-2 w-36 bg-muted/60" />
              </div>
            </div>
          </CardContent>

          <CardFooter className="px-4 py-3 border-t bg-muted/20 flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              1 more issue hidden — unlock the full report with every finding and fix instructions
            </p>
            <Button variant="outline" size="sm" className="shrink-0 gap-1.5 whitespace-nowrap">
              Unlock full report <ArrowUpRight weight="bold" className="size-3" />
            </Button>
          </CardFooter>
        </Card>

        <p className="text-xs text-muted-foreground text-center mt-3">
          Real example from a public SaaS — redacted for privacy.
        </p>
      </section>

      <Separator />

      {/* Try it on any site */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <SectionLabel>Try it on any site</SectionLabel>

        <Card className="mt-8">
          <CardHeader className="border-b px-5 py-4">
            <CardTitle>Not just your own site</CardTitle>
            <CardDescription>Scan any public frontend — no install needed.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {SCAN_TARGETS.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-center justify-between px-5 py-3.5 group hover:bg-muted/40 transition-colors cursor-pointer",
                    i > 0 && "border-t border-border"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="size-7 border border-border flex items-center justify-center bg-muted/30 group-hover:bg-background transition-colors">
                      <Icon weight="regular" className="size-3.5 text-muted-foreground" />
                    </div>
                    <div>
                      <span className="text-sm font-medium block leading-tight">{item.label}</span>
                      <span className="text-xs text-muted-foreground">{item.desc}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="xs" className="gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Scan <ArrowUpRight weight="bold" className="size-3" />
                  </Button>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-16">
        <SectionLabel>Pricing</SectionLabel>

        <div className="mt-8 grid sm:grid-cols-2 gap-px bg-border border border-border max-w-2xl">
          {/* Free */}
          <div className="bg-background p-6 flex flex-col">
            <p className="text-xs text-muted-foreground font-medium mb-4">Free</p>
            <p className="text-4xl font-bold mb-1">$0</p>
            <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
              See if you're vulnerable before spending a cent.
            </p>
            <Separator className="mb-5" />
            <p className="text-xs text-muted-foreground mb-4 font-medium">Most users find at least 1 issue.</p>
            <div className="flex flex-col gap-2.5 flex-1">
              {FREE_FEATURES.map((f) => <PricingFeature key={f} text={f} />)}
            </div>
            <Button variant="outline" size="sm" className="mt-6 w-full">
              Get started free
            </Button>
          </div>

          {/* Pro */}
          <div className="bg-background p-6 flex flex-col relative border-l-2 border-l-[var(--accent-green-dark)]">
            <div className="absolute top-4 right-4">
              <Badge
                variant="outline"
                className="text-[var(--accent-green-dark)] border-[var(--accent-green-border)] bg-[var(--accent-green-bg)] text-xs"
              >
                Most popular
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground font-medium mb-4">Pro</p>
            <div className="flex items-end gap-1 mb-1">
              <p className="text-4xl font-bold">$19</p>
              <p className="text-sm text-muted-foreground mb-1">/mo</p>
            </div>
            <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
              Full report + fix guide + re-scan on every deploy.
            </p>
            <Separator className="mb-5" />
            <div className="flex flex-col gap-2.5 flex-1">
              {PRO_FEATURES.map((f) => <PricingFeature key={f} text={f} pro />)}
            </div>
            <Button size="sm" className="mt-6 w-full gap-1.5">
              Get started <ArrowUpRight weight="bold" className="size-3" />
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border bg-foreground text-background">
        <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-xl font-bold mb-1">Ready to find your leaks?</p>
            <p className="text-sm opacity-60">Free scan. No account. Results in 45 seconds.</p>
          </div>
          <div className="flex items-stretch border border-background/20 bg-background/10 shrink-0">
            <input
              type="text"
              placeholder="https://your-app.com"
              className="bg-transparent px-4 py-2.5 text-xs text-background placeholder:text-background/40 outline-none min-w-48 font-mono"
            />
            <button className="bg-background text-foreground px-4 py-2.5 text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-1.5 shrink-0">
              Find my leaks <ArrowUpRight weight="bold" className="size-3" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Lock weight="fill" className="size-3 text-muted-foreground" />
            <span className="text-xs font-medium">leakli.dev</span>
          </div>
          <span className="text-xs text-muted-foreground">No security jargon. Just fixes.</span>
        </div>
      </footer>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
      {children}
    </p>
  );
}

function PricingFeature({ text, pro }) {
  return (
    <div className="flex items-center gap-2">
      <CheckCircle
        weight="fill"
        className={cn("size-3.5 shrink-0", pro ? "text-[var(--accent-green-dark)]" : "text-muted-foreground")}
      />
      <span className="text-xs text-muted-foreground">{text}</span>
    </div>
  );
}
