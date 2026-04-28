import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

type CreateContractViewProps = {
  backTo: string
  /** After successful generate, navigate here */
  afterSubmitTo: string
}

const COUNTRIES = ['United Kingdom', 'Germany', 'Canada', 'Singapore', 'Brazil'] as const

export function CreateContractView({ backTo, afterSubmitTo }: CreateContractViewProps) {
  const navigate = useNavigate()
  const [workerName, setWorkerName] = useState('')
  const [country, setCountry] = useState<string>('United Kingdom')
  const [role, setRole] = useState('')
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState('USD - US Dollar')
  const [paymentFrequency, setPaymentFrequency] = useState<'monthly' | 'milestone'>('monthly')
  const [provisions, setProvisions] = useState('')

  const previewWorker = workerName.trim() || '[Worker Name]'
  const previewRole = role.trim() || '[Role Title]'
  const previewAmount = amount.trim() || '[Amount]'
  const previewCurrency =
    currency.includes(' - ') ? currency.split(' - ')[0]! : currency || '[Currency]'
  const previewPayType = paymentFrequency === 'monthly' ? 'monthly' : 'milestone'

  return (
    <div className="mx-auto w-full max-w-container-max">
      <header className="mb-8">
        <Link
          to={backTo}
          className="mb-2 flex items-center gap-2 text-slate-500 transition-colors hover:text-slate-800"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          <span className="font-label-sm uppercase tracking-widest">Back to Contracts</span>
        </Link>
        <h1 className="font-h1 text-h1 text-on-surface">Create New Contract</h1>
        <p className="text-body-md mt-1 text-slate-500">
          Define engagement terms for international compliance.
        </p>
      </header>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <h3 className="font-h3 text-on-surface">Contract Details</h3>
              <span className="rounded-full bg-indigo-50 px-3 py-1 font-label-sm text-indigo-700">
                Step 1 of 2
              </span>
            </div>
            <div className="space-y-6 p-6">
              <div className="space-y-1.5">
                <label className="font-label-md text-on-surface" htmlFor="worker-name">
                  Worker Name
                </label>
                <input
                  id="worker-name"
                  type="text"
                  value={workerName}
                  onChange={(e) => setWorkerName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="font-body-md w-full rounded-lg border border-slate-200 px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <p className="text-xs text-slate-400">Full legal name as it appears on their ID.</p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="font-label-md text-on-surface" htmlFor="country">
                    Country
                  </label>
                  <div className="relative">
                    <select
                      id="country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="font-body-md w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pr-10 pl-4 focus:border-primary focus:ring-1 focus:ring-primary"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-slate-400">
                      expand_more
                    </span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="font-label-md text-on-surface" htmlFor="role">
                    Role / Job Title
                  </label>
                  <input
                    id="role"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Senior UX Designer"
                    className="font-body-md w-full rounded-lg border border-slate-200 px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="font-label-md text-on-surface" htmlFor="amount">
                    Payment Amount
                  </label>
                  <div className="relative">
                    <span className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400">$</span>
                    <input
                      id="amount"
                      type="number"
                      min={0}
                      step="0.01"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="font-body-md w-full rounded-lg border border-slate-200 py-2.5 pr-4 pl-8 focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="font-label-md text-on-surface" htmlFor="currency">
                    Currency
                  </label>
                  <div className="relative">
                    <select
                      id="currency"
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="font-body-md w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pr-10 pl-4 focus:border-primary focus:ring-1 focus:ring-primary"
                    >
                      <option>USD - US Dollar</option>
                      <option>EUR - Euro</option>
                      <option>GBP - British Pound</option>
                    </select>
                    <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-slate-400">
                      expand_more
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <span className="font-label-md text-on-surface">Payment Frequency</span>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label
                    className={`relative flex cursor-pointer flex-col rounded-xl border p-4 ${
                      paymentFrequency === 'monthly'
                        ? 'border-primary bg-indigo-50/30'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="pay_type"
                      checked={paymentFrequency === 'monthly'}
                      onChange={() => setPaymentFrequency('monthly')}
                      className="absolute top-4 right-4 text-primary focus:ring-primary"
                    />
                    <span
                      className={`material-symbols-outlined mb-2 ${paymentFrequency === 'monthly' ? 'text-primary' : 'text-slate-400'}`}
                    >
                      calendar_month
                    </span>
                    <span
                      className={`font-label-md ${paymentFrequency === 'monthly' ? 'text-indigo-900' : 'text-slate-900'}`}
                    >
                      Monthly
                    </span>
                    <span className="text-xs text-slate-500">Fixed rate paid every 30 days</span>
                  </label>
                  <label
                    className={`relative flex cursor-pointer flex-col rounded-xl border p-4 ${
                      paymentFrequency === 'milestone'
                        ? 'border-primary bg-indigo-50/30'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="pay_type"
                      checked={paymentFrequency === 'milestone'}
                      onChange={() => setPaymentFrequency('milestone')}
                      className="absolute top-4 right-4 text-primary focus:ring-primary"
                    />
                    <span
                      className={`material-symbols-outlined mb-2 ${paymentFrequency === 'milestone' ? 'text-primary' : 'text-slate-400'}`}
                    >
                      flag
                    </span>
                    <span
                      className={`font-label-md ${paymentFrequency === 'milestone' ? 'text-indigo-900' : 'text-slate-900'}`}
                    >
                      Milestone
                    </span>
                    <span className="text-xs text-slate-500">Paid upon completion of tasks</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-label-md text-on-surface" htmlFor="provisions">
                  Additional Provisions
                </label>
                <textarea
                  id="provisions"
                  rows={3}
                  value={provisions}
                  onChange={(e) => setProvisions(e.target.value)}
                  placeholder="Add specific clauses or equipment requirements..."
                  className="font-body-md w-full rounded-lg border border-slate-200 px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
            <div className="flex flex-col justify-between gap-4 border-t border-slate-100 bg-slate-50 p-6 sm:flex-row sm:items-center">
              <button
                type="button"
                className="font-label-md px-6 py-2.5 text-slate-600 transition-colors hover:text-slate-900"
              >
                Save as Draft
              </button>
              <button
                type="button"
                onClick={() => navigate(afterSubmitTo)}
                className="font-label-md rounded-lg bg-primary px-8 py-2.5 text-on-primary shadow-md transition-all hover:bg-indigo-800 active:scale-95"
              >
                Generate and Send Contract
              </button>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="mb-4 flex items-center justify-between px-2">
              <h3 className="font-label-md uppercase tracking-widest text-slate-500">
                Real-time Preview
              </h3>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="p-1.5 text-slate-400 hover:text-slate-600"
                  aria-label="Zoom"
                >
                  <span className="material-symbols-outlined text-xl">zoom_in</span>
                </button>
                <button
                  type="button"
                  className="p-1.5 text-slate-400 hover:text-slate-600"
                  aria-label="Print"
                >
                  <span className="material-symbols-outlined text-xl">print</span>
                </button>
              </div>
            </div>

            <div className="relative min-h-[700px] overflow-hidden rounded-lg border border-slate-300 bg-white p-12 shadow-xl">
              <div className="mb-12 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-sm bg-slate-200" />
                  <span className="font-black tracking-tight text-slate-300">GlobalWork</span>
                </div>
                <div className="text-right font-mono text-[10px] text-slate-400">
                  REF: GW-2023-9942
                  <br />
                  VER: 1.0.4
                </div>
              </div>

              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="mb-2 font-serif text-2xl font-semibold text-slate-900">
                    Service Agreement
                  </h2>
                  <div className="mx-auto h-0.5 w-16 bg-slate-900" />
                </div>

                <div className="space-y-4 text-[12px] leading-relaxed text-slate-700">
                  <p>
                    This Service Agreement (&quot;Agreement&quot;) is made effective as of{' '}
                    <span className="border-b border-yellow-200 bg-yellow-50 px-1">
                      October 24, 2023
                    </span>
                    , by and between <strong>GlobalWork Corp</strong> (&quot;Company&quot;) and the
                    undersigned worker{' '}
                    <span className="border-b border-yellow-200 bg-yellow-50 px-1">
                      {previewWorker}
                    </span>{' '}
                    (&quot;Contractor&quot;).
                  </p>
                  <div>
                    <p className="mb-1 font-bold text-slate-900">1. SERVICES AND ROLE</p>
                    <p>
                      The Contractor agrees to perform services in the capacity of{' '}
                      <span className="border-b border-yellow-200 bg-yellow-50 px-1">
                        {previewRole}
                      </span>
                      . Contractor shall perform such services in accordance with the standards of the
                      industry and in compliance with all laws in{' '}
                      <span className="border-b border-yellow-200 bg-yellow-50 px-1">{country}</span>.
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 font-bold text-slate-900">2. COMPENSATION</p>
                    <p>
                      In consideration for the services provided, Company shall pay Contractor the sum
                      of{' '}
                      <span className="border-b border-yellow-200 bg-yellow-50 px-1">
                        {previewAmount} {previewCurrency}
                      </span>
                      . This compensation shall be paid on a{' '}
                      <span className="border-b border-yellow-200 bg-yellow-50 px-1">
                        {previewPayType}
                      </span>{' '}
                      basis, subject to the terms of the GlobalWork platform.
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 font-bold text-slate-900">3. CONFIDENTIALITY</p>
                    <p>
                      Contractor agrees that during the term of this Agreement and thereafter,
                      Contractor will not use or disclose to any third party any confidential information
                      concerning the business or affairs of the Company.
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 font-bold text-slate-900">4. INTELLECTUAL PROPERTY</p>
                    <p>
                      All work product created by the Contractor during the term of this engagement shall
                      be considered &quot;work for hire&quot; and shall be the sole property of GlobalWork
                      Corp.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-12 pt-12">
                  <div className="space-y-6">
                    <div className="h-10 border-b border-slate-300" />
                    <p className="text-[10px] text-slate-400 uppercase">For: GlobalWork Corp</p>
                  </div>
                  <div className="space-y-6">
                    <div className="h-10 border-b border-slate-300" />
                    <p className="text-[10px] text-slate-400 uppercase">For: Contractor</p>
                  </div>
                </div>
              </div>

              <div className="absolute right-12 bottom-12 left-12 flex items-center justify-between border-t border-slate-100 pt-8">
                <span className="text-[9px] text-slate-400">Page 1 of 4</span>
                <span className="text-[9px] text-slate-400">
                  Standard Global Compliance Form #882-A
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-4 rounded-xl bg-indigo-900 p-4 text-white">
              <div className="rounded-lg bg-white/10 p-2">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  verified_user
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold">Compliance Shield Active</p>
                <p className="text-xs text-indigo-200">
                  This contract includes local tax withholding and IP protection for {country}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
