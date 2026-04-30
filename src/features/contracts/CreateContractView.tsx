import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Card } from '../../components/ui/UIAtoms'
import { createDraftContract, generateContractDraft } from '../../lib/services/contracts'
import type { PaymentFrequency } from '../../lib/services/contracts'

type CreateContractViewProps = {
  backTo: string
  afterSubmitTo: string
}

const JURISDICTIONS = [
  'United Kingdom', 'Germany', 'Canada', 'Singapore',
  'Brazil', 'Palestine', 'Egypt', 'United States', 'France', 'UAE',
] as const

const CURRENCIES = ['USD', 'EUR', 'GBP', 'EGP', 'ILS'] as const

export function CreateContractView({ backTo, afterSubmitTo }: CreateContractViewProps) {
  const navigate = useNavigate()

  const [workerEmail, setWorkerEmail] = useState('')
  const [jurisdiction, setJurisdiction] = useState<string>('United Kingdom')
  const [jobRole, setJobRole] = useState('')
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState<string>('USD')
  const [paymentFrequency, setPaymentFrequency] = useState<PaymentFrequency>('monthly')
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [generatedMarkdown, setGeneratedMarkdown] = useState<string | null>(null)

  const isFormValid =
    workerEmail.trim() !== '' &&
    jobRole.trim() !== '' &&
    title.trim() !== '' &&
    amount.trim() !== '' &&
    parseFloat(amount) > 0

  const previewRole = jobRole.trim() || '[Role Title]'
  const previewWorker = workerEmail.trim() || '[worker@email.com]'
  const previewAmount = amount.trim() || '0.00'

  const handleGenerate = async () => {
    if (!isFormValid) {
      setError('Please fill in all required fields.')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const rateMinor = Math.round(parseFloat(amount) * 100)
      const contract = await createDraftContract({
        title: title.trim(),
        jobRole: jobRole.trim(),
        jurisdiction,
        currency,
        rateMinor,
        paymentFrequency,
        workerInviteEmail: workerEmail.trim(),
      })
      const result = await generateContractDraft(contract.id)
      setGeneratedMarkdown(`Contract draft v${result.version_no} generated.\nHash: ${result.body_hash.slice(0, 16)}...`)
      setActiveTab('preview')
      setTimeout(() => navigate(afterSubmitTo), 1800)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to create contract')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveDraft = async () => {
    if (!title || !jobRole || !workerEmail) {
      setError('Title, job role, and worker email are required to save a draft.')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const rateMinor = amount ? Math.round(parseFloat(amount) * 100) : 0
      await createDraftContract({
        title: title.trim(),
        jobRole: jobRole.trim(),
        jurisdiction,
        currency,
        rateMinor,
        paymentFrequency,
        workerInviteEmail: workerEmail.trim(),
      })
      navigate(afterSubmitTo)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save draft')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl overflow-x-hidden px-4 pb-6 animate-in fade-in duration-500 sm:px-6 lg:px-8 lg:pb-8">
      {/* Header */}
      <header className="mb-6 flex max-w-full flex-col gap-4 md:mb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Link to={backTo} className="mb-3 flex items-center gap-2 text-slate-400 transition-colors hover:text-primary dark:hover:text-primary-fixed-dim">
            <i className="material-icons text-sm">arrow_back</i>
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Back to Contracts</span>
          </Link>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Create New Contract</h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
            Define engagement terms for international compliance.
          </p>
        </div>

        <div className="flex w-full min-w-0 shrink-0 rounded-xl bg-slate-100 p-1 dark:bg-slate-800 lg:hidden">
          {(['form', 'preview'] as const).map((t) => (
            <button key={t} type="button" onClick={() => setActiveTab(t)}
              className={`min-w-0 flex-1 rounded-lg px-3 py-2.5 text-xs font-black transition-all ${activeTab === t ? 'bg-white text-primary shadow-sm dark:bg-slate-700 dark:text-white' : 'text-slate-500'}`}>
              {t === 'form' ? 'EDIT TERMS' : 'PREVIEW'}
            </button>
          ))}
        </div>
      </header>

      <div className="grid min-w-0 grid-cols-12 gap-6 md:gap-8">
        {/* Left: form */}
        <div className={`col-span-12 min-w-0 lg:col-span-7 ${activeTab === 'preview' ? 'hidden lg:block' : 'block'}`}>
          <Card className="max-w-full border-none p-5 shadow-xl shadow-slate-200/50 dark:bg-slate-900 dark:shadow-none sm:p-6 md:p-8">
            <div className="space-y-8">

              {/* Section 1: Contract Identity */}
              <section className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-fixed dark:bg-on-primary-fixed/30 text-[10px] font-black text-primary dark:text-primary-fixed-dim">01</span>
                  <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">Contract Identity</h2>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black uppercase text-slate-500 ml-1">Contract Title</label>
                  <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Senior Backend Engineer — Q3 2026"
                    className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:border-primary outline-none transition-all" />
                </div>
              </section>

              {/* Section 2: Contractor Details */}
              <section className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-fixed dark:bg-on-primary-fixed/30 text-[10px] font-black text-primary dark:text-primary-fixed-dim">02</span>
                  <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">Contractor Details</h2>
                </div>
                <div className="grid gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black uppercase text-slate-500 ml-1">
                      Worker Email Address
                      <span className="ml-1 text-primary-container font-medium normal-case">(invite will be sent)</span>
                    </label>
                    <div className="relative group">
                      <span className="material-symbols-outlined absolute top-1/2 left-4 -translate-y-1/2 text-[20px] text-slate-400 group-focus-within:text-primary-container transition-colors">mail</span>
                      <input type="email" value={workerEmail} onChange={(e) => setWorkerEmail(e.target.value)}
                        placeholder="worker@example.com"
                        className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 py-3 pr-4 pl-12 text-sm font-bold text-slate-900 dark:text-white focus:border-primary outline-none transition-all" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black uppercase text-slate-500 ml-1">Jurisdiction</label>
                      <select value={jurisdiction} onChange={(e) => setJurisdiction(e.target.value)}
                        className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:border-primary outline-none appearance-none">
                        {JURISDICTIONS.map((j) => <option key={j} value={j} className="dark:bg-slate-900">{j}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black uppercase text-slate-500 ml-1">Job Title</label>
                      <input type="text" value={jobRole} onChange={(e) => setJobRole(e.target.value)}
                        placeholder="e.g. Senior Developer"
                        className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:border-primary outline-none transition-all" />
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 3: Compensation */}
              <section className="space-y-4 pt-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-fixed dark:bg-on-primary-fixed/30 text-[10px] font-black text-primary dark:text-primary-fixed-dim">03</span>
                  <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">Payment Terms</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black uppercase text-slate-500 ml-1">Currency</label>
                    <select value={currency} onChange={(e) => setCurrency(e.target.value)}
                      className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:border-primary outline-none appearance-none">
                      {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black uppercase text-slate-500 ml-1">Rate Amount</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-sm">{currency}</span>
                      <input type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 pl-14 pr-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:border-primary outline-none" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black uppercase text-slate-500 ml-1">Frequency</label>
                    <div className="flex min-w-0 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800 h-[46px]">
                      {(['monthly', 'milestone', 'one_time'] as const).map((f) => (
                        <button key={f} type="button" onClick={() => setPaymentFrequency(f)}
                          className={`min-w-0 flex-1 rounded-lg text-[9px] font-black transition-all ${paymentFrequency === f ? 'bg-white text-primary shadow-sm dark:bg-slate-700 dark:text-white' : 'text-slate-400'}`}>
                          {f === 'one_time' ? 'ONCE' : f.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {error && (
                <p className="text-xs font-bold text-red-500 dark:text-red-400 text-center pt-1">{error}</p>
              )}
              {generatedMarkdown && (
                <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 text-center pt-1">{generatedMarkdown}</p>
              )}

              {/* Actions */}
              <div className="pt-6 flex flex-col sm:flex-row gap-3">
                <Button variant="primary" size="lg"
                  className={`flex-1 order-1 sm:order-2 font-black transition-all ${(!isFormValid || loading) ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}`}
                  onClick={handleGenerate} disabled={!isFormValid || loading}>
                  {loading ? 'Generating...' : 'Generate Contract with AI'}
                </Button>
                <Button variant="secondary" size="lg"
                  className="flex-1 order-2 sm:order-1 font-black dark:bg-slate-800 dark:text-white dark:border-slate-700"
                  onClick={handleSaveDraft} disabled={loading}>
                  Save Draft
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Right: preview */}
        <div className={`col-span-12 min-w-0 lg:col-span-5 ${activeTab === 'form' ? 'hidden lg:block' : 'block'}`}>
          <div className="mx-auto w-full max-w-lg lg:sticky lg:top-24 lg:max-w-none">
            <div className="flex min-h-[min(580px,70vh)] w-full flex-col rounded-sm border-t-8 border-primary bg-white p-6 shadow-2xl sm:p-8 dark:bg-white">
              <div className="mb-8 flex items-start justify-between gap-3">
                <div className="font-black italic tracking-tighter text-primary">GLOBALWORK.</div>
                <div className="text-right font-mono text-[8px] uppercase text-slate-400">Ref: GW-{Date.now().toString(36).toUpperCase().slice(-6)}</div>
              </div>
              <h2 className="mb-6 text-center font-serif text-lg font-bold uppercase tracking-tight text-slate-800">
                {title || 'Service Agreement'}
              </h2>
              <div className="space-y-6 text-[11px] leading-relaxed text-slate-600 break-words">
                <p>
                  This agreement is entered into by <strong>GlobalWork Corp</strong> and{' '}
                  <span className="bg-yellow-50 px-1 border-b border-yellow-200 mx-1 font-bold text-slate-900">{previewWorker}</span>
                  under the laws of <span className="font-bold text-slate-900">{jurisdiction}</span>.
                </p>
                <div>
                  <h4 className="font-black text-slate-900 mb-1">1. POSITION &amp; DUTIES</h4>
                  <p>Contractor is engaged as <span className="underline font-bold text-slate-900">{previewRole}</span>.</p>
                </div>
                <div>
                  <h4 className="font-black text-slate-900 mb-1">2. COMPENSATION</h4>
                  <p>A rate of <span className="font-bold text-slate-900">{currency} {previewAmount}</span> payable on a <span className="italic">{paymentFrequency}</span> basis.</p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-8">
                  <div className="border-t border-slate-200 pt-2 text-[8px] font-bold uppercase text-slate-400">Employer Signature</div>
                  <div className="border-t border-slate-200 pt-2 text-[8px] font-bold uppercase text-slate-400">Contractor Signature</div>
                </div>
              </div>
              <div className="mt-auto flex flex-col gap-2 border-t border-slate-50 pt-6 text-[8px] text-slate-400 opacity-50">
                Generated via GlobalWork AI Engine
              </div>
            </div>
            <div className="mt-4 flex w-full items-center gap-4 rounded-2xl bg-emerald-900 p-4 text-white dark:bg-emerald-950">
              <div className="bg-white/20 p-2 rounded-lg">
                <i className="material-icons text-emerald-300">verified_user</i>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest">Compliance Active</p>
                <p className="text-[10px] text-emerald-100 opacity-80">IP protection for {jurisdiction}. Contract hashed on generation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
