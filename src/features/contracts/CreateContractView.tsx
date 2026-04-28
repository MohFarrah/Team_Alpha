import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Card } from '../../components/ui/UIAtoms'

// 1. تحديث الـ Props لتشمل isDarkMode وتمنع أخطاء TypeScript
type CreateContractViewProps = {
  backTo: string
  afterSubmitTo: string
  isDarkMode?: boolean // مضافة للتوافق مع App.tsx
}

const COUNTRIES = ['United Kingdom', 'Germany', 'Canada', 'Singapore', 'Brazil', 'Palestine'] as const

export function CreateContractView({ backTo, afterSubmitTo }: CreateContractViewProps) {
  const navigate = useNavigate()
  
  // States
  const [workerName, setWorkerName] = useState('')
  const [country, setCountry] = useState<string>('United Kingdom')
  const [role, setRole] = useState('')
  const [amount, setAmount] = useState('')
  const [paymentFrequency, setPaymentFrequency] = useState<'monthly' | 'milestone'>('monthly')
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form')

  // التحقق من اكتمال البيانات لتفعيل الزر
  const isFormValid = workerName.trim() !== '' && role.trim() !== '' && amount.trim() !== ''

  // منطق المعاينة (Preview Logic)
  const previewWorker = workerName.trim() || '[Worker Name]'
  const previewRole = role.trim() || '[Role Title]'
  const previewAmount = amount.trim() || '0.00'

  // دالة المعالجة عند الضغط على Generate
  const handleGenerate = () => {
    if (isFormValid) {
      // هنا يمكنك إضافة منطق حفظ البيانات في الـ Database مستقبلاً
      console.log("Generating Contract for:", workerName);
      navigate(afterSubmitTo);
    } else {
      alert("Please fill in all required fields (Name, Role, and Rate).");
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-2 pb-20 lg:pb-10 animate-in fade-in duration-500">
      
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <Link
            to={backTo}
            className="mb-3 flex items-center gap-2 text-slate-400 transition-colors hover:text-[#2E3192] dark:hover:text-indigo-400"
          >
            <i className="material-icons text-sm">arrow_back</i>
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Back to Contracts</span>
          </Link>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Create New Contract</h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
            Define engagement terms for international compliance.
          </p>
        </div>

        {/* Tabs للموبايل */}
        <div className="flex lg:hidden bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('form')}
            className={`flex-1 px-6 py-2 rounded-lg text-xs font-black transition-all ${activeTab === 'form' ? 'bg-white dark:bg-slate-700 shadow-sm text-[#2E3192] dark:text-white' : 'text-slate-500'}`}
          >
            EDIT TERMS
          </button>
          <button 
            onClick={() => setActiveTab('preview')}
            className={`flex-1 px-6 py-2 rounded-lg text-xs font-black transition-all ${activeTab === 'preview' ? 'bg-white dark:bg-slate-700 shadow-sm text-[#2E3192] dark:text-white' : 'text-slate-500'}`}
          >
            PREVIEW
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Form */}
        <div className={`col-span-12 lg:col-span-7 ${activeTab === 'preview' ? 'hidden lg:block' : 'block'}`}>
          <Card className="shadow-xl shadow-slate-200/50 dark:shadow-none border-none dark:bg-slate-900 p-6 md:p-8">
            <div className="space-y-8">
              
              {/* Section 1: Parties */}
              <section className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-[10px] font-black text-[#2E3192] dark:text-indigo-400">01</span>
                  <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">Contractor Details</h2>
                </div>
                
                <div className="grid gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black uppercase text-slate-500 ml-1">Full Legal Name</label>
                    <input
                      type="text"
                      value={workerName}
                      onChange={(e) => setWorkerName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:border-[#2E3192] dark:focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 outline-none transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black uppercase text-slate-500 ml-1">Country of Residence</label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:border-[#2E3192] dark:focus:border-indigo-500 outline-none appearance-none"
                      >
                        {COUNTRIES.map((c) => <option key={c} value={c} className="dark:bg-slate-900">{c}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black uppercase text-slate-500 ml-1">Job Title</label>
                      <input
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="e.g. Senior Developer"
                        className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:border-[#2E3192] dark:focus:border-indigo-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 2: Compensation */}
              <section className="space-y-4 pt-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-[10px] font-black text-[#2E3192] dark:text-indigo-400">02</span>
                  <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">Payment Terms</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black uppercase text-slate-500 ml-1">Rate Amount</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">₪</span>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 px-8 py-3 text-sm font-bold text-slate-900 dark:text-white focus:border-[#2E3192] dark:focus:border-indigo-500 outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-black uppercase text-slate-500 ml-1">Frequency</label>
                    <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                      <button 
                        type="button"
                        onClick={() => setPaymentFrequency('monthly')}
                        className={`flex-1 py-2 text-[10px] font-black rounded-lg transition-all ${paymentFrequency === 'monthly' ? 'bg-white dark:bg-slate-700 text-[#2E3192] dark:text-white shadow-sm' : 'text-slate-400'}`}
                      >MONTHLY</button>
                      <button 
                        type="button"
                        onClick={() => setPaymentFrequency('milestone')}
                        className={`flex-1 py-2 text-[10px] font-black rounded-lg transition-all ${paymentFrequency === 'milestone' ? 'bg-white dark:bg-slate-700 text-[#2E3192] dark:text-white shadow-sm' : 'text-slate-400'}`}
                      >MILESTONE</button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Actions */}
              <div className="pt-6 flex flex-col sm:flex-row gap-3">
                <Button 
                  variant="primary" 
                  size="lg" 
                  className={`flex-1 order-1 sm:order-2 font-black transition-all ${!isFormValid ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}`} 
                  onClick={handleGenerate}
                  disabled={!isFormValid} // تعطيل الزر برمجياً
                >
                  Generate Contract
                </Button>
                <Button 
                  variant="secondary" 
                  size="lg" 
                  className="flex-1 order-2 sm:order-1 font-black dark:bg-slate-800 dark:text-white dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700" 
                  onClick={() => console.log("Draft Saved")}
                >
                  Save Draft
                </Button>
              </div>

            </div>
          </Card>
        </div>

        {/* Right Column: Preview */}
        <div className={`col-span-12 lg:col-span-5 ${activeTab === 'form' ? 'hidden lg:block' : 'block'}`}>
          <div className="sticky top-24">
            <div className="bg-white border-t-8 border-[#2E3192] shadow-2xl rounded-sm p-8 min-h-[580px] flex flex-col">
              <div className="flex justify-between items-start mb-12">
                <div className="text-[#2E3192] font-black italic tracking-tighter">GLOBALWORK.</div>
                <div className="text-[8px] font-mono text-slate-400 text-right uppercase">
                  Ref: GW-2026-XQ
                </div>
              </div>

              <h2 className="text-center font-serif text-xl font-bold mb-8 text-slate-800 uppercase tracking-tight">Service Agreement</h2>
              
              <div className="text-[11px] leading-relaxed text-slate-600 space-y-6">
                <p>
                  This agreement is entered into by <strong>GlobalWork Corp</strong> and 
                  <span className="bg-yellow-50 px-1 border-b border-yellow-200 mx-1 font-bold text-slate-900">{previewWorker}</span>
                  residing in <span className="font-bold text-slate-900">{country}</span>.
                </p>

                <div>
                  <h4 className="font-black text-slate-900 mb-1">1. POSITION & DUTIES</h4>
                  <p>Contractor is engaged as <span className="underline font-bold text-slate-900">{previewRole}</span>.</p>
                </div>

                <div>
                  <h4 className="font-black text-slate-900 mb-1">2. COMPENSATION</h4>
                  <p>
                    A rate of <span className="font-bold text-slate-900">₪{previewAmount}</span> 
                    payable on a <span className="italic">{paymentFrequency}</span> basis.
                  </p>
                </div>

                <div className="pt-10 grid grid-cols-2 gap-8">
                  <div className="border-t border-slate-200 pt-2 text-[8px] uppercase font-bold text-slate-400">Employer Signature</div>
                  <div className="border-t border-slate-200 pt-2 text-[8px] uppercase font-bold text-slate-400">Contractor Signature</div>
                </div>
              </div>

              <div className="mt-auto pt-8 flex justify-between items-center opacity-50 border-t border-slate-50 text-[8px] text-slate-400">
                <span>Generated via GlobalWork Engine v2.0</span>
                <span>Page 1 of 1</span>
              </div>
            </div>

            {/* Compliance Badge */}
            <div className="mt-4 bg-emerald-900 dark:bg-emerald-950 rounded-2xl p-4 text-white flex items-center gap-4">
               <div className="bg-white/20 p-2 rounded-lg">
                 <i className="material-icons text-emerald-300">verified_user</i>
               </div>
               <div>
                 <p className="text-xs font-black uppercase tracking-widest">Compliance Active</p>
                 <p className="text-[10px] text-emerald-100 opacity-80">Localized IP protection enabled for {country}.</p>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}