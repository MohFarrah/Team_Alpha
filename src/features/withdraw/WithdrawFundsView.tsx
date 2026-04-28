import { useState, useMemo } from 'react'
import { Button, Card } from '../../components/ui/UIAtoms'

interface WithdrawProps {
  isDarkMode?: boolean;
}

// --- المكونات الفرعية (Sub-Components) ---
function MethodItem({
  icon,
  label,
  subtext,
  active,
  onClick,
}: {
  icon: string
  label: string
  subtext: string
  active?: boolean
  onClick: () => void
}) {
  return (
    <div
      onClick={onClick}
      className={`flex cursor-pointer items-center justify-between rounded-2xl border-2 p-4 transition-all duration-200 ${
        active 
          ? 'border-[#2E3192] bg-indigo-50/50 dark:bg-indigo-500/10 scale-[1.02]' 
          : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-slate-200 dark:hover:border-slate-700'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            active ? 'bg-[#2E3192] text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
          }`}
        >
          <i className="material-icons text-2xl">{icon}</i>
        </div>
        <div>
          <p className="font-bold text-slate-900 dark:text-white leading-tight">{label}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{subtext}</p>
        </div>
      </div>
      <div className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors ${
          active ? 'border-[#2E3192] bg-[#2E3192]' : 'border-slate-200 dark:border-slate-700'
        }`}
      >
        {active && <i className="material-icons text-white text-sm">check</i>}
      </div>
    </div>
  )
}

function SummaryRow({ label, value, color = 'text-slate-900 dark:text-white' }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex justify-between text-sm py-1">
      <span className="text-slate-500 dark:text-slate-400 font-medium">{label}</span>
      <span className={`font-bold ${color}`}>{value}</span>
    </div>
  )
}

// --- المكون الرئيسي ---
export function WithdrawFundsView({ isDarkMode }: WithdrawProps) {
  // الحالات (States)
  const [amount, setAmount] = useState('2500.00')
  const [selectedMethod, setSelectedMethod] = useState<'bank' | 'wise'>('bank')
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const availableBalance = 12450.00
  const rate = 48.50

  // العمليات الحسابية
  const receivedAmount = useMemo(() => {
    const num = parseFloat(amount.replace(/,/g, ''))
    return isNaN(num) ? '0.00' : (num * rate).toLocaleString(undefined, { minimumFractionDigits: 2 })
  }, [amount])

  const [isProcessing, setIsProcessing] = useState(false);
const [isSuccess, setIsSuccess] = useState(false);

const handleConfirmWithdrawal = () => {
  setIsProcessing(true);
  
  // محاكاة الاتصال بالـ API لمدة ثانيتين
  setTimeout(() => {
    setIsProcessing(false);
    setIsSuccess(true);
  }, 2000);
};

  const handleWithdrawMax = () => setAmount(availableBalance.toFixed(2))

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10 px-2 sm:px-0">
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-1">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Withdraw Funds</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium italic">Move your balance to your preferred account instantly.</p>
        </div>
        <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 px-4 py-2 rounded-xl self-start md:self-auto">
          <p className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Available to withdraw</p>
          <p className="text-xl font-black text-emerald-700 dark:text-emerald-300">${availableBalance.toLocaleString()}</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Input & Methods */}
        <div className="lg:col-span-7 space-y-8">
          
          <Card className="p-1 md:p-2 bg-white dark:bg-[#161B22] border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
            <div className="space-y-6 p-4">
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest ml-1">Amount in USD</label>
                <div className="relative mt-2">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-400 dark:text-slate-600">$</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full rounded-2xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B0E14] py-6 pl-12 pr-16 text-3xl font-black outline-none focus:border-[#2E3192] dark:focus:border-indigo-500 text-slate-900 dark:text-white transition-all"
                  />
                  <button 
                    onClick={handleWithdrawMax}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-lg text-xs font-black text-[#2E3192] dark:text-indigo-400 shadow-sm border border-slate-100 dark:border-slate-700 hover:scale-105 transition-transform"
                  >
                    MAX
                  </button>
                </div>
              </div>

              {/* Conversion Display */}
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-0 justify-between rounded-2xl bg-slate-900 dark:bg-indigo-950/40 border border-slate-800 p-5 text-white overflow-hidden relative group transition-all">
                <div className="flex items-center gap-4 z-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-slate-900 shadow-lg shadow-amber-400/20">
                    <i className="material-icons font-bold">payments</i>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400">Sending</p>
                    <p className="text-xl font-black">${parseFloat(amount || '0').toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-800 border border-slate-700 z-10 sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                   <i className="material-icons text-slate-400 group-hover:text-indigo-400 transition-colors">sync_alt</i>
                </div>

                <div className="text-center sm:text-right z-10">
                  <p className="text-[10px] font-black uppercase text-slate-400">Receiving Approx.</p>
                  <p className="text-xl font-black text-indigo-400 uppercase tracking-tight">{receivedAmount} EGP</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Methods List */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest px-1 flex items-center gap-2">
              <i className="material-icons text-lg text-[#2E3192] dark:text-indigo-400">account_balance_wallet</i> Withdrawal Destination
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <MethodItem 
                icon="account_balance" 
                label="Bank Account" 
                subtext="CIB Egypt •••• 8821" 
                active={selectedMethod === 'bank'}
                onClick={() => setSelectedMethod('bank')}
              />
              <MethodItem 
                icon="account_balance_wallet" 
                label="Wise Transfer" 
                subtext="alex@globalwork.io" 
                active={selectedMethod === 'wise'}
                onClick={() => setSelectedMethod('wise')}
              />
            </div>
            
            {/* الزر الفعال لإضافة وسيلة دفع */}
            <Button 
              variant="outline" 
              onClick={() => setIsModalOpen(true)}
              className="w-full border-2 border-dashed border-slate-200 dark:border-slate-800 py-8 dark:text-slate-400 dark:hover:bg-slate-800/30 hover:border-[#2E3192] transition-all group"
            >
              <div className="flex flex-col items-center gap-1">
                <i className="material-icons text-2xl group-hover:scale-110 transition-transform">add_circle</i>
                <span className="text-xs font-black uppercase">Link New Payout Method</span>
              </div>
            </Button>
          </div>
        </div>

        {/* Right Side: Summary Card */}
        <div className="lg:col-span-5 space-y-6">
          <Card title="Order Summary" className="bg-white dark:bg-[#161B22] border-slate-100 dark:border-slate-800 shadow-xl dark:shadow-none">
            <div className="space-y-4">
              <SummaryRow label="Requested Amount" value={`$${amount}`} />
              <SummaryRow label="Exchange Rate" value={`1 USD = ${rate} EGP`} />
              <SummaryRow label="Platform Fee" value="FREE" color="text-emerald-500 font-black" />
              <SummaryRow label="Processing Time" value="Instant" />
              
              <div className="pt-4 mt-2 border-t-2 border-dashed border-slate-100 dark:border-slate-800">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-tighter">Total to Receive</p>
                    <p className="text-3xl font-black text-[#2E3192] dark:text-indigo-400 leading-none mt-1">{receivedAmount}</p>
                  </div>
                  <p className="text-lg font-black text-slate-400 mb-1">EGP</p>
                </div>
              </div>
            </div>
          </Card>

          {/* زر التأكيد */}
<Button 
  size="lg" 
  disabled={isProcessing}
  onClick={handleConfirmWithdrawal}
  className="w-full py-8 text-xl font-black uppercase tracking-[0.2em] shadow-2xl shadow-indigo-500/20 dark:shadow-none bg-[#2E3192] dark:bg-indigo-600 hover:bg-indigo-800 dark:hover:bg-indigo-500 hover:-translate-y-1 transition-all active:scale-95 text-white disabled:opacity-70 disabled:cursor-not-allowed"
>
  {isProcessing ? (
    <div className="flex items-center gap-3">
      <div className="h-5 w-5 border-4 border-white/30 border-t-white rounded-full animate-spin" />
      Processing...
    </div>
  ) : (
    "Confirm Withdrawal"
  )}
</Button>

{/* --- نافذة النجاح (Success Modal) --- */}
{isSuccess && (
  <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-500" />
    
    <Card className="relative w-full max-w-sm bg-white dark:bg-[#161B22] border-none shadow-2xl p-8 text-center animate-in zoom-in-95 duration-300">
      <div className="mb-6 flex justify-center">
        <div className="h-20 w-20 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center animate-bounce">
          <i className="material-icons text-4xl">check_circle</i>
        </div>
      </div>
      
      <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-2">Success!</h2>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
        Your withdrawal request of <span className="font-bold text-slate-900 dark:text-white">${amount}</span> has been initiated and is being processed.
      </p>
      
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 mb-8 text-left space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-slate-400">Reference:</span>
          <span className="text-slate-900 dark:text-white font-mono">#GW-99281</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-400">Estimated Arrival:</span>
          <span className="text-slate-900 dark:text-white">Instant</span>
        </div>
      </div>

      <Button 
        className="w-full bg-[#2E3192] text-white py-4 font-bold rounded-xl"
        onClick={() => setIsSuccess(false)}
      >
        Back to Dashboard
      </Button>
    </Card>
  </div>
)}

          <div className="flex items-center gap-3 justify-center text-slate-400 dark:text-slate-600">
            <i className="material-icons text-sm">verified_user</i>
            <span className="text-[10px] font-bold uppercase tracking-widest">End-to-End Encrypted Transaction</span>
          </div>
        </div>
      </div>

      {/* --- Modal إضافة وسيلة دفع جديدة --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          ></div>
          
          {/* Modal Content */}
          <Card className="relative w-full max-w-md bg-white dark:bg-[#161B22] border-none shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Add Payout Method</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                  <i className="material-icons">close</i>
                </button>
              </div>

              <div className="space-y-4">
                <button className="w-full flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all text-left group">
                  <div className="h-12 w-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#2E3192] dark:text-indigo-400 group-hover:bg-[#2E3192] group-hover:text-white transition-all">
                    <i className="material-icons text-2xl">account_balance</i>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Local Bank Transfer</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 italic">Global Swift & IBAN support</p>
                  </div>
                </button>

                <button className="w-full flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950/20 transition-all text-left group">
                  <div className="h-12 w-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all">
                    <i className="material-icons text-2xl">currency_bitcoin</i>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Crypto Wallet</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 italic">USDT, USDC, or BTC</p>
                  </div>
                </button>
              </div>
<Button 
  className={`
    w-full mt-8 font-black uppercase tracking-widest text-sm py-4 transition-all
    /* حالة اللايت مود: لون أزرق واضح */
    bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-100
    /* حالة الدارك مود: لون متناسق وداكن */
    dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:shadow-none
  `}
  onClick={() => setIsModalOpen(false)}
>
  Close Window
</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}