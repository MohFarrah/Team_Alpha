import type { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const HERO_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD-HKL1J2Z1xSa6KbiqwoheNZDKWyo9xJOYt7UaJsMQGfvFlurb7odPOKMYmcd_Bqa4A5QUx-I-EoHFkvpqvQ9Ic0m3iV71wlI6qQs5M0KYFq-db0cpPG-cRNVCTLByfA1QUMTKB3mhxEXKLfDEK-5F4OQs_wQrjVowgCOJ1jBuN1OPnKiOvRUmymh54KbZKJIKu2LUXWft7IAHCtoTdRzHktVBuWcV8xoMueCYvJtm8C7O2X3sGPLNVjrS7x-02rWHwNZw7RBqkVY'

const BENTO_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB61XtXGzsijv0aC3P9zVqXYam4HTI4rxzoQwQClhgseKF-_Y4nL2DKEln8pxsZ9AVV2ilAu9LoegNicRH9DwppDMDDOMdD3jRp_4fDO6GU6srJ0CfPwMTeEWy5GleG0OHV2GziyTrvcqag_jkIW6i5u9eG62WwpPxDDehQmiKQjq0CQlhdb5NSVUNfpipP_wBDuNWwJymXo86MlvJFIpA9Ag5IOZWbvOEtIrhR9-205iprAtr0qFoiq_tiw6Mjoq7LN-JUllDVls8'

const TESTIMONIAL_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCVTF_m4p3ISEhDfbln5ksyBXQ3o8CHfg0hZ0tve56_BjGKNWxt40bYOxNT53P0YF-URRkkjGsN4ZOuxMFjunR6qC-a-tY4Uq9xgMy_A0SffLI7Yd-RA4yK3Kx-9jlEAsQn-7jqubvqBBWNhComKWdNEVqtBXuKW1rViO6Y8Djgc1x-jrgM6VI0IFEow-GRw8Kbs1srm2sKQrzYfSxoelI7ElPDlEAftsdbNNq3gA-zCC9lco4fKEa9tSbvS-jZkV8Xye8H-q-PpzQ'

function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="text-body-md flex items-center gap-3">
      <span className="material-symbols-outlined text-[18px] text-green-500">check_circle</span>
      <span>{children}</span>
    </li>
  )
}

export function PublicLandingPage() {
  const navigate = useNavigate()

  const goSignIn = () => navigate('/desktop/auth')
  const goRegister = () => navigate('/desktop/register')

  return (
    <div className="overflow-x-hidden bg-background font-body-md text-on-background antialiased">
      <header className="fixed top-0 right-0 left-0 z-50 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-8 backdrop-blur-md">
        <div className="flex items-center gap-8">
          <span className="text-xl font-black tracking-tight text-indigo-900">GlobalWork</span>
          <nav className="hidden items-center gap-6 md:flex">
            <a
              className="font-label-md text-label-md font-bold text-indigo-700"
              href="#platform"
            >
              Platform
            </a>
            <a className="font-label-md text-label-md text-slate-500 transition-colors hover:text-slate-900" href="#platform">
              Solutions
            </a>
            <a className="font-label-md text-label-md text-slate-500 transition-colors hover:text-slate-900" href="#compliance">
              Compliance
            </a>
            <a className="font-label-md text-label-md text-slate-500 transition-colors hover:text-slate-900" href="#pricing">
              Pricing
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={goSignIn}
            className="font-label-md text-label-md rounded-lg px-4 py-2 text-slate-900 transition-colors hover:bg-slate-50"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={goRegister}
            className="font-label-md text-label-md rounded-lg bg-primary px-5 py-2.5 text-on-primary shadow-sm transition-transform active:scale-95"
          >
            Get Started
          </button>
        </div>
      </header>

      <main className="pt-16">
        <section className="relative flex min-h-[921px] items-center justify-center overflow-hidden px-6 pt-20 pb-32">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-[-10%] left-[-10%] h-[50%] w-[50%] rounded-full bg-primary-fixed-dim/20 blur-[120px]" />
            <div className="absolute right-[-10%] bottom-[-10%] h-[40%] w-[40%] rounded-full bg-tertiary-fixed-dim/20 blur-[100px]" />
          </div>
          <div className="relative z-10 mx-auto grid w-full max-w-container-max grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div className="space-y-8 text-center lg:text-left">
              <h1 className="font-display text-display text-on-background leading-none tracking-tighter lg:text-[64px]">
                Hire globally, <br />
                <span className="text-primary">pay instantly</span>
              </h1>
              <p className="font-body-lg text-body-lg text-secondary mx-auto max-w-xl lg:mx-0">
                Save time on managing contract and escrow-based payments.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <button
                  type="button"
                  onClick={goRegister}
                  className="font-h3 text-h3 w-full rounded-xl bg-primary px-8 py-4 text-on-primary shadow-lg transition-all hover:shadow-primary/20 active:scale-[0.98] sm:w-auto"
                >
                  Get Started
                </button>
              </div>
              <div className="flex items-center justify-center gap-6 pt-4 opacity-60 grayscale lg:justify-start">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-slate-400">
                  Company&apos;s who use GlobalWork protect their capital and talent with
                  institutional-grade security.
                </span>
              </div>
            </div>
            <div className="group relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 opacity-20 blur transition duration-1000 group-hover:opacity-30 group-hover:duration-200" />
              <div className="glass-card relative rounded-2xl p-4 shadow-2xl">
                <img
                  className="h-auto w-full rounded-xl border border-slate-200/50 shadow-inner"
                  alt="GlobalWork dashboard preview"
                  src={HERO_IMG}
                />
                <div className="absolute -bottom-6 -left-6 max-w-[200px] rounded-xl border border-slate-100 bg-white p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_circle
                      </span>
                    </div>
                    <div>
                      <p className="text-label-sm font-label-sm text-slate-400">Payment Status</p>
                      <p className="text-label-md font-label-md text-on-background">Released Instantly</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="platform" className="border-y border-slate-100 bg-white py-24">
          <div className="mx-auto max-w-container-max px-6">
            <div className="mb-16 space-y-4 text-center">
              <h2 className="font-display text-display text-on-background">Global Operations, Local Confidence</h2>
              <p className="font-body-lg text-body-lg text-secondary mx-auto max-w-2xl">
                We handle the complexity of local labor laws and international banking so you can focus on
                building your team.
              </p>
            </div>
            <div className="bento-grid">
              <div className="glass-card col-span-12 flex min-h-[400px] flex-col justify-between rounded-2xl p-8 lg:col-span-8">
                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50 text-primary">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      security
                    </span>
                  </div>
                  <h3 className="font-h2 text-h2 mb-4">Smart Escrow Infrastructure</h3>
                  <p className="font-body-md text-body-md text-secondary max-w-md">
                    Payments are secured in our institutional-grade escrow accounts. Funds are only released
                    when milestones are verified, ensuring complete safety for both parties.
                  </p>
                </div>
                <div className="mt-8 h-48 overflow-hidden rounded-xl border border-slate-200">
                  <img className="h-full w-full object-cover" alt="" src={BENTO_IMG} />
                </div>
              </div>
              <div className="col-span-12 flex flex-col justify-between rounded-2xl bg-slate-900 p-8 text-white lg:col-span-4">
                <div className="space-y-6">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-white">
                    <span className="material-symbols-outlined">payments</span>
                  </div>
                  <h3 className="font-h2 text-h2">150+ Countries</h3>
                  <p className="font-body-md text-body-md text-slate-400">
                    Pay teams in 150+ countries. They receive local currency via direct bank transfer at
                    mid-market exchange rates without hidden fees.
                  </p>
                </div>
                <div className="-space-x-4 mt-8 flex">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-900 bg-indigo-500 text-xs font-bold text-white">
                    USD
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-900 bg-emerald-500 text-xs font-bold text-white">
                    EUR
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-900 bg-amber-500 text-xs font-bold text-white">
                    GBP
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-900 bg-slate-700 text-xs font-bold text-white">
                    +147
                  </div>
                </div>
              </div>
              <div className="glass-card col-span-12 rounded-2xl p-8 lg:col-span-4">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <span className="material-symbols-outlined">gavel</span>
                </div>
                <h3 className="font-h2 text-h2 mb-4">Legal Compliance</h3>
                <p className="font-body-md text-body-md text-secondary">
                  Automated tax collection, IP protection agreements, and localized employment contracts
                  tailored to 120+ jurisdictions.
                </p>
              </div>
              <div className="glass-card col-span-12 flex items-center gap-8 rounded-2xl p-8 lg:col-span-8">
                <div className="flex-1">
                  <h3 className="font-h2 text-h2 mb-4">Automated Invoicing</h3>
                  <p className="font-body-md text-body-md text-secondary">
                    Stop chasing papers. Generate tax-compliant invoices automatically for every transaction,
                    integrated directly with Xero and QuickBooks.
                  </p>
                </div>
                <div className="hidden w-1/3 sm:block">
                  <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="mb-3 h-4 w-2/3 rounded bg-slate-100" />
                    <div className="mb-2 h-3 w-full rounded bg-slate-50" />
                    <div className="mb-4 h-3 w-1/2 rounded bg-slate-50" />
                    <div className="flex items-center justify-between">
                      <div className="h-6 w-16 rounded bg-green-100" />
                      <div className="h-4 w-12 rounded bg-indigo-100" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-background py-24">
          <div className="mx-auto max-w-container-max px-6">
            <div className="mb-20 text-center">
              <h2 className="font-display text-display text-on-background mb-4">How it works</h2>
              <p className="font-body-lg text-body-lg text-secondary">Get started in minutes, not weeks.</p>
            </div>
            <div className="relative grid grid-cols-1 gap-12 md:grid-cols-3">
              <div className="relative flex flex-col items-center space-y-6 text-center">
                <div className="font-display z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-2xl text-on-primary shadow-xl">
                  1
                </div>
                <h3 className="font-h2 text-h2">Create a Contract</h3>
                <p className="font-body-md text-body-md text-secondary">
                  Use our localized templates to generate a compliant contract for any country in seconds.
                </p>
              </div>
              <div className="relative flex flex-col items-center space-y-6 text-center">
                <div className="font-display z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-2xl text-on-primary shadow-xl">
                  2
                </div>
                <h3 className="font-h2 text-h2">Fund Escrow</h3>
                <p className="font-body-md text-body-md text-secondary">
                  Secure project funds in our safe escrow account. Your worker sees the deposit and begins
                  with confidence.
                </p>
              </div>
              <div className="relative flex flex-col items-center space-y-6 text-center">
                <div className="font-display z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-2xl text-on-primary shadow-xl">
                  3
                </div>
                <h3 className="font-h2 text-h2">Approve & Release</h3>
                <p className="font-body-md text-body-md text-secondary">
                  Once milestones are met, approve the work. Funds are released instantly to the worker&apos;s
                  local bank account.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="compliance" className="bg-white py-24">
          <div className="mx-auto max-w-container-max px-6">
            <div className="rounded-3xl border border-slate-100 bg-slate-50 p-12 lg:p-16">
              <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
                <div>
                  <h2 className="font-display text-display text-on-background mb-6">
                    Institutional Compliance & Safety
                  </h2>
                  <p className="font-body-lg text-body-lg text-secondary mb-8">
                    We maintain the highest standards of security and regulatory compliance to ensure your
                    data and capital are always protected.
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">verified_user</span>
                      <span className="font-bold text-on-background">SOC2 Type II</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">lock</span>
                      <span className="font-bold text-on-background">GDPR Compliant</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">account_balance</span>
                      <span className="font-bold text-on-background">FinCEN Regulated</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">fact_check</span>
                      <span className="font-bold text-on-background">AML/KYC Verified</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col items-center justify-center space-y-2 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-primary">
                      <span className="material-symbols-outlined">shield</span>
                    </div>
                    <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                      ISO 27001
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-2 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
                      <span className="material-symbols-outlined">privacy_tip</span>
                    </div>
                    <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                      PCI DSS
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-2 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <span className="material-symbols-outlined">policy</span>
                    </div>
                    <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">CCPA</span>
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-2 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                      <span className="material-symbols-outlined">gpp_good</span>
                    </div>
                    <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">SOC3</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-background py-24">
          <div className="mx-auto max-w-container-max px-6">
            <div className="mb-16 text-center">
              <h2 className="font-display text-display text-on-background mb-4">Transparent Pricing</h2>
              <p className="font-body-lg text-body-lg text-secondary">
                Simple, predictable pricing for teams of all sizes.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8">
                <div className="mb-8">
                  <h3 className="font-h3 text-h3 mb-2">Starter</h3>
                  <p className="font-body-md mb-6 text-slate-500">For small teams and startups.</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-on-background">$49</span>
                    <span className="font-label-md text-slate-500">/mo</span>
                  </div>
                </div>
                <ul className="mb-10 flex-grow space-y-4">
                  <CheckItem>Up to 5 contractors</CheckItem>
                  <CheckItem>Standard Escrow</CheckItem>
                  <CheckItem>Global Compliance</CheckItem>
                </ul>
                <button
                  type="button"
                  onClick={goRegister}
                  className="w-full rounded-xl border border-primary py-3 font-bold text-primary transition-colors hover:bg-primary/5"
                >
                  Get Started
                </button>
              </div>
              <div className="relative z-10 flex scale-105 transform flex-col rounded-2xl border-2 border-primary bg-white p-8 shadow-xl">
                <div className="font-label-sm text-label-sm absolute top-0 right-8 -translate-y-1/2 rounded-full bg-primary px-4 py-1 text-on-primary">
                  Most Popular
                </div>
                <div className="mb-8">
                  <h3 className="font-h3 text-h3 mb-2">Professional</h3>
                  <p className="font-body-md mb-6 text-slate-500">For growing companies hiring globally.</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-on-background">$99</span>
                    <span className="font-label-md text-slate-500">/mo</span>
                  </div>
                </div>
                <ul className="mb-10 flex-grow space-y-4">
                  <CheckItem>Unlimited contractors</CheckItem>
                  <CheckItem>Priority Escrow Release</CheckItem>
                  <CheckItem>Automated Invoicing</CheckItem>
                  <CheckItem>Accounting Integrations</CheckItem>
                </ul>
                <button
                  type="button"
                  onClick={goRegister}
                  className="w-full rounded-xl bg-primary py-3 font-bold text-on-primary shadow-lg transition-all hover:shadow-primary/20"
                >
                  Start 14-day Trial
                </button>
              </div>
              <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8">
                <div className="mb-8">
                  <h3 className="font-h3 text-h3 mb-2">Enterprise</h3>
                  <p className="font-body-md mb-6 text-slate-500">For large scale global operations.</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-on-background">Custom</span>
                  </div>
                </div>
                <ul className="mb-10 flex-grow space-y-4">
                  <CheckItem>Dedicated Account Manager</CheckItem>
                  <CheckItem>Custom Legal Review</CheckItem>
                  <CheckItem>Advanced API Access</CheckItem>
                  <CheckItem>SSO & Advanced Security</CheckItem>
                </ul>
                <button
                  type="button"
                  className="w-full rounded-xl border border-slate-900 py-3 font-bold text-on-background transition-colors hover:bg-slate-50"
                >
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-background py-20">
          <div className="mx-auto max-w-container-max px-6">
            <div className="relative flex flex-col items-center gap-12 overflow-hidden rounded-3xl bg-primary-container p-12 lg:flex-row lg:p-20">
              <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
              <div className="relative z-10 flex-1 space-y-6 text-center lg:text-left">
                <h2 className="font-display text-display text-white">
                  Scale your global team with confidence.
                </h2>
                <p className="font-body-lg text-body-lg text-on-primary-container">
                  Join 5,000+ companies scaling their global workforce with GlobalWork.
                </p>
                <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
                  <button
                    type="button"
                    onClick={goRegister}
                    className="font-h3 text-h3 rounded-xl bg-white px-8 py-4 text-primary shadow-lg transition-colors hover:bg-slate-50"
                  >
                    Start Today
                  </button>
                  <button
                    type="button"
                    className="font-h3 text-h3 rounded-xl border border-white/30 bg-transparent px-8 py-4 text-white transition-colors hover:bg-white/10"
                  >
                    Book a Demo
                  </button>
                </div>
              </div>
              <div className="relative z-10 w-full lg:w-1/3">
                <div className="rounded-2xl border border-white/20 bg-white/10 p-6 text-white backdrop-blur-md">
                  <p className="font-body-lg text-body-lg mb-6 italic">
                    &ldquo;GlobalWork reduced our onboarding time from 3 weeks to 48 hours. The escrow payments
                    changed the game for our freelance engineering team.&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 overflow-hidden rounded-full bg-slate-300">
                      <img className="h-full w-full object-cover" alt="" src={TESTIMONIAL_IMG} />
                    </div>
                    <div>
                      <p className="font-label-md text-label-md">Sarah Jenkins</p>
                      <p className="text-xs opacity-70">CTO at TechFlow Systems</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="mx-auto max-w-container-max px-6 text-center">
            <h2 className="font-display mb-6 text-[48px] leading-tight text-on-background">Ready to scale?</h2>
            <p className="font-body-lg text-body-lg text-secondary mx-auto mb-10 max-w-2xl">
              Start hiring and paying your global team in minutes. No hidden fees, no compliance headaches.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                type="button"
                onClick={goRegister}
                className="font-h3 text-h3 w-full rounded-xl bg-primary px-10 py-5 text-on-primary shadow-xl transition-all hover:shadow-primary/20 active:scale-95 sm:w-auto"
              >
                Create Your Free Account
              </button>
              <button
                type="button"
                className="font-h3 text-h3 w-full rounded-xl border border-slate-200 bg-white px-10 py-5 text-on-background transition-all hover:bg-slate-50 active:scale-95 sm:w-auto"
              >
                Talk to an Expert
              </button>
            </div>
            <p className="text-label-sm mt-8 text-slate-400">No credit card required. Cancel anytime.</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-8 pt-20 pb-10">
        <div className="mx-auto max-w-container-max">
          <div className="mb-16 grid grid-cols-2 gap-12 md:grid-cols-4 lg:grid-cols-5">
            <div className="col-span-2 lg:col-span-2">
              <span className="mb-6 block text-2xl font-black tracking-tight text-indigo-900">GlobalWork</span>
              <p className="text-secondary mb-8 max-w-xs">
                Institutional-grade financial infrastructure for the distributed workforce. Compliant. Secure.
                Instant.
              </p>
              <div className="flex gap-4">
                <span className="material-symbols-outlined cursor-pointer text-slate-400 transition-colors hover:text-primary">
                  public
                </span>
                <span className="material-symbols-outlined cursor-pointer text-slate-400 transition-colors hover:text-primary">
                  alternate_email
                </span>
                <span className="material-symbols-outlined cursor-pointer text-slate-400 transition-colors hover:text-primary">
                  grid_view
                </span>
              </div>
            </div>
            <div>
              <h4 className="font-label-md text-label-md mb-6 text-on-background">Product</h4>
              <ul className="space-y-4">
                <li>
                  <Link to="/desktop/dashboard/employer" className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary">
                    Hire
                  </Link>
                </li>
                <li>
                  <Link to="/desktop/contracts/create" className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary">
                    Contracting
                  </Link>
                </li>
                <li>
                  <Link to="/desktop/payments/escrow" className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary">
                    Escrow Payments
                  </Link>
                </li>
                <li>
                  <a className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary" href="#pricing">
                    Payroll
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-label-md text-label-md mb-6 text-on-background">Company</h4>
              <ul className="space-y-4">
                <li>
                  <a className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary" href="#">
                    About Us
                  </a>
                </li>
                <li>
                  <a className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary" href="#">
                    Careers
                  </a>
                </li>
                <li>
                  <a className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary" href="#">
                    Press
                  </a>
                </li>
                <li>
                  <a className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary" href="#">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-label-md text-label-md mb-6 text-on-background">Legal</h4>
              <ul className="space-y-4">
                <li>
                  <a className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary" href="#">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary" href="#">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary" href="#compliance">
                    Compliance
                  </a>
                </li>
                <li>
                  <a className="font-body-md text-body-md text-slate-500 transition-colors hover:text-primary" href="#compliance">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 md:flex-row">
            <p className="font-label-sm text-label-sm text-slate-400">
              © 2026 GlobalWork Technologies Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <select
                className="focus:ring-0 border-none bg-transparent text-label-sm font-label-sm text-slate-500"
                aria-label="Language"
                defaultValue="en"
              >
                <option value="en">English (US)</option>
                <option value="ar">Arabic</option>
              </select>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
