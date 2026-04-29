import { useState, useMemo } from 'react'
import { Button, Card } from '../../components/ui/UIAtoms'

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
      className={`flex cursor-pointer items-center justify-between rounded-xl sm:rounded-2xl border-2 p-3 sm:p-4 transition-all duration-200 ${
        active 
          ? 'border-primary bg-primary-fixed/50 dark:bg-primary-container/10 scale-[1.01] sm:scale-[1.02]' 
          : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-slate-200 dark:hover:border-slate-700'
      }`}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <div className={`flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg sm:rounded-xl ${
            active ? 'bg-primary text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
          }`}
        >
          <i className="material-icons text-xl sm:text-2xl">{icon}</i>
        </div>
        <div>
          <p className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">{label}</p>
          <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400">{subtext}</p>
        </div>
      </div>
      <div className={`flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border-2 transition-colors ${
          active ? 'border-primary bg-primary' : 'border-slate-200 dark:border-slate-700'
        }`}
      >
        {active && <i className="material-icons text-white text-[10px] sm:text-sm">check</i>}
      </div>
    </div>
  )
}

function SummaryRow({ label, value, color = 'text-slate-900 dark:text-white' }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex justify-between text-xs sm:text-sm py-1">
      <span className="text-slate-500 dark:text-slate-400 font-medium">{label}</span>
      <span className={`font-bold ${color}`}>{value}</span>
    </div>
  )
}

// --- المكون الرئيسي ---
export function WithdrawFundsView() {
  // الحالات (States)
  const [amount, setAmount] = useState('2500.00')
  const [selectedMethod, setSelectedMethod] = useState<string>('bank')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [paymentMethods, setPaymentMethods] = useState([
    { id: 'bank', name: 'Bank Account', details: 'CIB Egypt •••• 8821', icon: 'account_balance' },
    { id: 'wise', name: 'Wise Transfer', details: 'alex@globalwork.io', icon: 'account_balance_wallet' }
  ])
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  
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
    
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  const handleWithdrawMax = () => setAmount(availableBalance.toFixed(2))

  // دالة لإضافة وسيلة دفع جديدة
  const addPaymentMethod = (type: 'bank' | 'crypto' | 'paypal' | 'wise' | 'card' | 'mobile' | 'cash') => {
    let newMethod;
    
    switch(type) {
      case 'bank':
        newMethod = {
          id: `bank_${Date.now()}`,
          name: 'International Bank Transfer',
          details: 'SWIFT / IBAN transfer worldwide',
          icon: 'account_balance'
        };
        break;
      case 'crypto':
        newMethod = {
          id: `crypto_${Date.now()}`,
          name: 'USDT (Tether)',
          details: 'TRC-20 / ERC-20 network',
          icon: 'currency_bitcoin'
        };
        break;
      case 'paypal':
        newMethod = {
          id: `paypal_${Date.now()}`,
          name: 'PayPal',
          details: 'Instant transfers to your PayPal account',
          icon: 'payment'
        };
        break;
      case 'wise':
        newMethod = {
          id: `wise_${Date.now()}`,
          name: 'Wise / Payoneer',
          details: 'Multi-currency digital wallet',
          icon: 'account_balance_wallet'
        };
        break;
      case 'card':
        newMethod = {
          id: `card_${Date.now()}`,
          name: 'Credit / Debit Card',
          details: 'Visa, Mastercard, Amex',
          icon: 'credit_card'
        };
        break;
      case 'mobile':
        newMethod = {
          id: `mobile_${Date.now()}`,
          name: 'Apple Pay / Google Pay',
          details: 'Mobile wallet, instant checkout',
          icon: 'phone_iphone'
        };
        break;
      case 'cash':
        newMethod = {
          id: `cash_${Date.now()}`,
          name: 'Cash / Check',
          details: 'Physical payout (USD, EUR, GBP)',
          icon: 'attach_money'
        };
        break;
      default:
        return;
    }
    
    setPaymentMethods([...paymentMethods, newMethod]);
    setToastMessage(`${newMethod.name} added successfully!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-4 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-6 sm:pb-10 px-3 sm:px-4 md:px-6">
      
      {/* Header Section - Responsive */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="space-y-0.5 sm:space-y-1">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
            Withdraw Funds
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
            Move your balance to your preferred account instantly.
          </p>
        </div>
        <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl self-start sm:self-auto">
          <p className="text-[8px] sm:text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
            Available to withdraw
          </p>
          <p className="text-base sm:text-xl font-black text-emerald-700 dark:text-emerald-300">
            ${availableBalance.toLocaleString()}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
        
        {/* Left Side: Input & Methods */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-8">
          
          {/* Amount Input Card */}
          <Card className="p-0 sm:p-1 bg-white dark:bg-[#161B22] border-slate-100 dark:border-slate-800 shadow-lg sm:shadow-xl shadow-slate-200/50 dark:shadow-none">
            <div className="space-y-4 sm:space-y-6 p-3 sm:p-4">
              <div>
                <label className="text-[8px] sm:text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest ml-1">
                  Amount in USD
                </label>
                <div className="relative mt-1 sm:mt-2">
                  <span className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 text-xl sm:text-2xl font-black text-slate-400 dark:text-slate-600">
                    $
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full rounded-xl sm:rounded-2xl border-2 border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B0E14] py-4 sm:py-6 pl-8 sm:pl-12 pr-14 sm:pr-16 text-2xl sm:text-3xl font-black outline-none focus:border-primary dark:focus:border-primary-container text-slate-900 dark:text-white transition-all"
                  />
                  <button 
                    onClick={handleWithdrawMax}
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white dark:bg-slate-800 px-2 sm:px-3 py-0.5 sm:py-1.5 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-black text-primary dark:text-primary-fixed-dim shadow-sm border border-slate-100 dark:border-slate-700 hover:scale-105 transition-transform"
                  >
                    MAX
                  </button>
                </div>
              </div>

              {/* Conversion Display */}
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 justify-between rounded-xl sm:rounded-2xl bg-slate-900 dark:bg-on-primary-fixed/40 border border-slate-800 p-3 sm:p-5 text-white">
                <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto justify-between sm:justify-start">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-amber-400 text-slate-900 shadow-lg shadow-amber-400/20">
                    <i className="material-icons text-lg sm:text-2xl">payments</i>
                  </div>
                  <div className="text-right sm:text-left">
                    <p className="text-[8px] sm:text-[10px] font-black uppercase text-slate-400">Sending</p>
                    <p className="text-base sm:text-xl font-black">${parseFloat(amount || '0').toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="h-8 w-8 sm:h-10 sm:w-10 flex items-center justify-center rounded-full bg-slate-800 border border-slate-700">
                  <i className="material-icons text-slate-400 text-sm sm:text-base">sync_alt</i>
                </div>

                <div className="text-center sm:text-right w-full sm:w-auto">
                  <p className="text-[8px] sm:text-[10px] font-black uppercase text-slate-400">Receiving Approx.</p>
                  <p className="text-base sm:text-xl font-black text-primary-fixed-dim uppercase tracking-tight">{receivedAmount} EGP</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Methods List - عرض وسائل الدفع المتاحة */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                <i className="material-icons text-base sm:text-lg text-primary dark:text-primary-fixed-dim">account_balance_wallet</i> 
                Withdrawal Destination
              </h3>
              <span className="text-[9px] sm:text-[10px] text-slate-400">
                {paymentMethods.length} methods
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {paymentMethods.map((method) => (
                <MethodItem 
                  key={method.id}
                  icon={method.icon} 
                  label={method.name} 
                  subtext={method.details} 
                  active={selectedMethod === method.id}
                  onClick={() => setSelectedMethod(method.id)}
                />
              ))}
              
              {/* Add Payment Method Button - بطاقة منفصلة وجذابة */}
              <div 
                onClick={() => setIsModalOpen(true)}
                className="group cursor-pointer rounded-xl sm:rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300 overflow-hidden"
              >
                <div className="flex flex-col items-center justify-center gap-2 p-4 sm:p-6 bg-gradient-to-br from-slate-50/30 to-white dark:from-slate-800/20 dark:to-slate-900/30 hover:bg-primary-fixed/5 transition-all duration-300">
                  {/* أيقونة دائرية متحركة */}
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-primary transition-all duration-300 flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:shadow-primary/20">
                      <i className="material-icons text-2xl sm:text-3xl text-slate-500 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                        add
                      </i>
                    </div>
                  </div>
                  
                  {/* النصوص */}
                  <div className="text-center">
                    <p className="font-bold text-sm sm:text-base text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">
                      Add Payment Method
                    </p>
                    <p className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                      Bank • Crypto • PayPal • Cards
                    </p>
                  </div>
                  
                  {/* خط سفلي متحرك */}
                  <div className="w-0 h-0.5 bg-primary rounded-full group-hover:w-12 transition-all duration-300 mt-1" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Summary Card */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6">
          <Card title="Order Summary" className="bg-white dark:bg-[#161B22] border-slate-100 dark:border-slate-800 shadow-lg sm:shadow-xl dark:shadow-none">
            <div className="space-y-3 sm:space-y-4 p-3 sm:p-4">
              <SummaryRow label="Requested Amount" value={`$${amount}`} />
              <SummaryRow label="Exchange Rate" value={`1 USD = ${rate} EGP`} />
              <SummaryRow label="Platform Fee" value="FREE" color="text-emerald-500 font-black" />
              <SummaryRow label="Processing Time" value="Instant" />
              
              <div className="pt-3 sm:pt-4 mt-2 border-t-2 border-dashed border-slate-100 dark:border-slate-800">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[8px] sm:text-[10px] font-black uppercase text-slate-400 tracking-tighter">
                      Total to Receive
                    </p>
                    <p className="text-2xl sm:text-3xl font-black text-primary dark:text-primary-fixed-dim leading-none mt-1">
                      {receivedAmount}
                    </p>
                  </div>
                  <p className="text-sm sm:text-lg font-black text-slate-400 mb-1">EGP</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Confirm Button */}
          <button 
            disabled={isProcessing}
            onClick={handleConfirmWithdrawal}
            className={`w-full py-4 sm:py-8 text-sm sm:text-xl font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] rounded-xl sm:rounded-2xl shadow-lg transition-all active:scale-95 text-white disabled:opacity-70 disabled:cursor-not-allowed ${
              isProcessing 
                ? 'bg-slate-400 dark:bg-slate-600' 
                : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 hover:-translate-y-0.5'
            }`}
          >
            {isProcessing ? (
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <div className="h-4 w-4 sm:h-5 sm:w-5 border-2 sm:border-4 border-white/30 border-t-white rounded-full animate-spin" />
                <span className="text-xs sm:text-base">Processing...</span>
              </div>
            ) : (
              "Confirm Withdrawal"
            )}
          </button>

          <div className="flex items-center justify-center gap-1.5 sm:gap-3 text-slate-400 dark:text-slate-600">
            <i className="material-icons text-xs sm:text-sm">verified_user</i>
            <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest">
              End-to-End Encrypted Transaction
            </span>
          </div>
        </div>
      </div>

      {/* --- Success Modal --- */}
      {isSuccess && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-500" />
          
          <Card className="relative w-full max-w-sm bg-white dark:bg-[#161B22] border-none shadow-2xl p-6 sm:p-8 text-center animate-in zoom-in-95 duration-300">
            <div className="mb-4 sm:mb-6 flex justify-center">
              <div className="h-16 w-16 sm:h-20 sm:w-20 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center animate-bounce">
                <i className="material-icons text-3xl sm:text-4xl">check_circle</i>
              </div>
            </div>
            
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-2">
              Success!
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mb-4 sm:mb-6">
              Your withdrawal request of <span className="font-bold text-slate-900 dark:text-white">${amount}</span> has been initiated and is being processed.
            </p>
            
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 sm:p-4 mb-6 sm:mb-8 text-left space-y-2">
              <div className="flex justify-between text-[10px] sm:text-xs">
                <span className="text-slate-400">Reference:</span>
                <span className="text-slate-900 dark:text-white font-mono">#GW-99281</span>
              </div>
              <div className="flex justify-between text-[10px] sm:text-xs">
                <span className="text-slate-400">Estimated Arrival:</span>
                <span className="text-slate-900 dark:text-white">Instant</span>
              </div>
            </div>

            <button 
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 sm:py-4 font-bold rounded-xl active:scale-95 transition-transform"
              onClick={() => setIsSuccess(false)}
            >
              Back to Dashboard
            </button>
          </Card>
        </div>
      )}

      {/* --- Toast Message --- */}
      {toastMessage && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-[120] animate-in slide-in-from-bottom-5 duration-300">
          <div className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-lg text-center">
            {toastMessage}
          </div>
        </div>
      )}

      {/* --- Modal for Adding Payment Method --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          />
          
          <Card className="relative w-full max-w-md bg-white dark:bg-[#161B22] border-none shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
            <div className="p-5 sm:p-6">
              <div className="flex justify-between items-center mb-3 sm:mb-4">
                <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                  Add Payout Method
                </h2>
                <button 
                  onClick={() => setIsModalOpen(false)} 
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
                >
                  <i className="material-icons text-xl sm:text-2xl">close</i>
                </button>
              </div>
              
              <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 mb-4 sm:mb-6">
                Choose how you want to receive your funds
              </p>

              <div className="space-y-2 sm:space-y-3">
                {[
                  { type: 'bank', icon: 'account_balance', color: 'blue', title: 'International Bank Transfer', desc: 'SWIFT / IBAN transfer worldwide' },
                  { type: 'wise', icon: 'account_balance_wallet', color: 'emerald', title: 'Wise / Payoneer', desc: 'Multi-currency digital wallet' },
                  { type: 'paypal', icon: 'payment', color: 'blue', title: 'PayPal', desc: 'Instant transfers to your PayPal account' },
                  { type: 'crypto', icon: 'currency_bitcoin', color: 'amber', title: 'USDT (Tether)', desc: 'TRC-20 / ERC-20 network' },
                  { type: 'card', icon: 'credit_card', color: 'purple', title: 'Credit / Debit Card', desc: 'Visa, Mastercard, Amex' },
                  { type: 'mobile', icon: 'phone_iphone', color: 'slate', title: 'Apple Pay / Google Pay', desc: 'Mobile wallet, instant checkout' },
                  { type: 'cash', icon: 'attach_money', color: 'green', title: 'Cash / Check', desc: 'Physical payout (USD, EUR, GBP)' }
                ].map((option) => (
                  <button 
                    key={option.type}
                    onClick={() => {
                      addPaymentMethod(option.type as any);
                      setIsModalOpen(false);
                    }}
                    className="w-full flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all text-left group bg-white dark:bg-slate-900 active:scale-98"
                  >
                    <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-${option.color}-50 dark:bg-${option.color}-950/30 flex items-center justify-center text-${option.color}-600 dark:text-${option.color}-400 group-hover:bg-${option.color}-600 group-hover:text-white transition-all`}>
                      <i className="material-icons text-xl sm:text-2xl">{option.icon}</i>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">{option.title}</p>
                      <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400">{option.desc}</p>
                    </div>
                    <i className="material-icons text-slate-400 group-hover:translate-x-1 transition-transform text-base sm:text-xl">chevron_right</i>
                  </button>
                ))}
              </div>

              <button 
                className="w-full mt-5 sm:mt-6 py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-all active:scale-95"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}