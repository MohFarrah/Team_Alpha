import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

interface PublicLandingPageProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const HERO_IMG = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426'

function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
      <span className="material-symbols-outlined text-[20px] font-bold text-emerald-500 mt-0.5">check_circle</span>
      <span className="text-sm md:text-base font-medium leading-relaxed">{children}</span>
    </li>
  )
}

export function PublicLandingPage({ isDarkMode, toggleDarkMode }: PublicLandingPageProps) {
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const navLinks = [
    { name: 'How it works', href: 'how-it-works' },
    { name: 'Global Hiring', href: 'global-hiring-section' }, 
    { name: 'Compliance', href: 'compliance-card' }, 
    { name: 'Pricing', href: 'pricing-section' },
  ]

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  }

  const faqs = [
    { q: "How do you handle local employment laws?", a: "We partner with local legal experts in every country to ensure all contracts, tax filings, and benefit packages are 100% compliant with local labor laws." },
    { q: "Is my intellectual property protected?", a: "Absolutely. Our automated contracts include ironclad IP assignment clauses tailored to the specific jurisdiction of each hire." },
    { q: "How fast can I onboard a new hire?", a: "With GlobalWork, you can generate a compliant contract and start the onboarding process in under 5 minutes." }
  ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 antialiased scroll-smooth transition-colors duration-300">
      
      {/* Navbar */}
      <header className="fixed top-0 right-0 left-0 z-[100] flex h-16 sm:h-20 w-full items-center justify-between border-b border-slate-200/60 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 px-4 sm:px-8 backdrop-blur-xl md:px-12 lg:px-16">
        <div className="flex items-center gap-4 lg:gap-10">
          <span 
            className="bg-gradient-to-r from-indigo-700 to-indigo-500 dark:from-indigo-400 dark:to-indigo-300 bg-clip-text text-xl sm:text-2xl font-black tracking-tight text-transparent cursor-pointer whitespace-nowrap" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            GlobalWork
          </span>
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button key={link.name} onClick={() => scrollToSection(link.href)} className="text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                {link.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={toggleDarkMode}
            className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-400 hover:ring-2 ring-indigo-500 transition-all"
          >
            <span className="material-symbols-outlined text-[20px] sm:text-[24px]">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
          </button>

          <button onClick={() => navigate('/desktop/register')} className="rounded-full bg-indigo-600 px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg hover:bg-indigo-700 transition-all active:scale-95">Get Started</button>
          
          <button className="lg:hidden flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-slate-100 dark:bg-slate-800" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <span className="material-symbols-outlined dark:text-white">{isMobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="absolute top-[64px] sm:top-[80px] left-0 w-full bg-white dark:bg-slate-900 border-b dark:border-slate-800 p-6 shadow-2xl lg:hidden flex flex-col gap-2 animate-in slide-in-from-top duration-300">
            {navLinks.map((link) => (
              <button key={link.name} onClick={() => scrollToSection(link.href)} className="text-left text-lg font-bold text-slate-700 dark:text-slate-200 py-3 border-b border-slate-50 dark:border-slate-800 last:border-0">{link.name}</button>
            ))}
          </div>
        )}
      </header>

      <main className="overflow-x-hidden pt-16 sm:pt-20">
        {/* Hero Section */}
        <section id="how-it-works" className="px-4 sm:px-8 md:px-12 lg:px-16 py-12 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-50 dark:bg-indigo-900/30 px-4 py-1.5 text-[10px] sm:text-xs font-bold text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-200 dark:ring-indigo-800">
                <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
                Trusted by 500+ Global Companies
              </div>
              <h1 className="mb-6 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1] sm:leading-tight">
  Scale your team <br />
  <span>anywhere.</span>
</h1>
              <p className="mb-8 text-base sm:text-lg text-slate-600 dark:text-slate-400 md:text-xl max-w-2xl mx-auto lg:mx-0">Hire, pay, and manage your global workforce in one unified platform. Compliance guaranteed.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button onClick={() => navigate('/desktop/register')} className="rounded-xl bg-slate-900 dark:bg-indigo-600 px-8 py-4 font-bold text-white shadow-xl hover:bg-slate-800 dark:hover:bg-indigo-500 transition-all active:scale-95 text-base">Start Hiring</button>
              </div>
            </div>
            <div className="flex-1 w-full order-1 lg:order-2">
              <div className="relative p-2 bg-gradient-to-tr from-indigo-100 to-white dark:from-slate-800 dark:to-slate-900 rounded-[2.5rem] shadow-2xl">
                <img src={HERO_IMG} className="rounded-[2rem] w-full object-cover shadow-inner" alt="Dashboard Preview" />
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="border-y border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 py-10 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-8 sm:mb-12">Powering the world's best remote teams</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 items-center opacity-40 grayscale dark:invert">
              {['TECHLO', 'VIRTUE', 'GLOBAL-X', 'NEXUS', 'CLOUDLY'].map(brand => (
                <span key={brand} className="text-lg sm:text-2xl font-black text-slate-500 tracking-tighter">{brand}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 sm:py-24 lg:py-32 bg-white dark:bg-slate-950 px-4 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
              <div id="compliance-card" className="col-span-12 lg:col-span-8 bg-slate-50 dark:bg-slate-900/50 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-12 border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
                <div className="relative z-10 lg:w-3/5">
                  <div className="h-12 w-12 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-white">security</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black mb-4 dark:text-white">Ironclad Compliance</h2>
                  <p className="text-slate-600 dark:text-slate-400 mb-8 text-sm sm:text-lg">Localized contracts in 150+ countries that protect your IP and ensure you never fail an audit.</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {['Automated W-8/W-9', 'IP Protection Clauses', 'Local Tax Filings', 'Labor Law Monitoring'].map(item => (
                      <CheckItem key={item}>{item}</CheckItem>
                    ))}
                  </ul>
                </div>
                <div className="absolute right-0 bottom-0 w-1/3 h-full bg-indigo-50 dark:bg-indigo-900/10 hidden lg:block translate-x-10 rotate-3 border-l dark:border-slate-800" />
              </div>

              <div id="global-hiring-section" className="col-span-12 lg:col-span-4 bg-indigo-700 dark:bg-indigo-900 rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-12 text-white shadow-xl relative overflow-hidden flex flex-col justify-between">
                 <div className="relative z-10">
                    <span className="material-symbols-outlined text-4xl sm:text-5xl mb-6 opacity-80">public</span>
                    <h2 className="text-2xl sm:text-3xl font-black mb-4">150+ Countries</h2>
                    <p className="text-indigo-100 mb-8 font-medium text-sm sm:text-base leading-relaxed">Hire talent globally and pay in local currencies without the complexity of setting up local entities.</p>
                 </div>
                 <div className="flex flex-wrap gap-2 relative z-10">
                    {['USD', 'EUR', 'GBP', 'SAR', 'AED', 'JPY'].map(c => (
                      <span key={c} className="bg-white/10 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold border border-white/20">{c}</span>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing-section" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900/30 px-4">
          <div className="mx-auto max-w-7xl">
             <div className="text-center mb-12 sm:mb-20">
                <h2 className="text-3xl sm:text-5xl font-black mb-4 dark:text-white">Simple, Transparent Pricing</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-lg">No setup fees. No hidden costs. Cancel anytime.</p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                {/* Contractor */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:shadow-2xl transition-all">
                   <p className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase mb-4 tracking-widest">Contractor</p>
                   <div className="text-4xl sm:text-5xl font-black mb-6 dark:text-white">$49<span className="text-base text-slate-400 font-medium">/mo</span></div>
                   <ul className="space-y-4 mb-8">
                      <CheckItem>Global Payouts</CheckItem>
                      <CheckItem>Compliance Docs</CheckItem>
                      <CheckItem>Contract Generator</CheckItem>
                   </ul>
                   <button className="w-full py-4 rounded-xl border-2 border-slate-100 dark:border-slate-800 font-bold dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">Get Started</button>
                </div>
                {/* Pro */}
                <div className="bg-slate-900 dark:bg-indigo-600 p-8 rounded-3xl text-white shadow-2xl relative lg:-translate-y-4 lg:scale-105 border border-indigo-500/50">
                   <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 dark:bg-slate-900 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter shadow-lg">Recommended</div>
                   <p className="text-xs font-black text-indigo-400 dark:text-indigo-200 uppercase mb-4 tracking-widest">Full-Time</p>
                   <div className="text-4xl sm:text-5xl font-black mb-6">$599<span className="text-base text-slate-300 font-medium">/mo</span></div>
                   <ul className="space-y-4 mb-8">
                      <CheckItem><span className="text-white">Full EOR Services</span></CheckItem>
                      <CheckItem><span className="text-white">Health Benefits</span></CheckItem>
                      <CheckItem><span className="text-white">Local Tax Filing</span></CheckItem>
                   </ul>
                   <button className="w-full py-4 rounded-xl bg-indigo-600 dark:bg-slate-50 dark:text-indigo-900 font-bold hover:opacity-90 transition-all shadow-xl">Start Free Trial</button>
                </div>
                {/* Enterprise */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:shadow-2xl transition-all">
                   <p className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase mb-4 tracking-widest">Enterprise</p>
                   <div className="text-4xl sm:text-5xl font-black mb-6 dark:text-white">Custom</div>
                   <ul className="space-y-4 mb-8">
                      <CheckItem>Custom Legal Review</CheckItem>
                      <CheckItem>Dedicated Support</CheckItem>
                      <CheckItem>SSO & Security</CheckItem>
                   </ul>
                   <button className="w-full py-4 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Contact Sales</button>
                </div>
             </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 sm:py-24 bg-white dark:bg-slate-950 px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-black text-center mb-12 dark:text-white leading-tight">Got Questions? We’ve Got Answers.</h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <button 
                    className="w-full p-5 sm:p-6 text-left flex justify-between items-center bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  >
                    <span className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base leading-snug">{faq.q}</span>
                    <span className={`material-symbols-outlined transition-transform duration-300 text-slate-400 ${openFaq === idx ? 'rotate-180' : ''}`}>expand_more</span>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openFaq === idx ? 'max-h-60 opacity-100 border-t dark:border-slate-800' : 'max-h-0 opacity-0'}`}>
                    <div className="p-5 sm:p-6 text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-16 px-4 sm:px-8 lg:px-16 transition-colors duration-300">
        <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8">
          <div className="lg:col-span-2">
            <span className="text-2xl font-black text-indigo-900 dark:text-white">GlobalWork</span>
            <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-sm text-sm sm:text-base leading-relaxed">
              Simplifying the world's payroll and compliance so you can focus on building your business. The future of work is global.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-indigo-600 dark:text-indigo-400">Platform</h4>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              <li><button onClick={() => navigate('/desktop/dashboard/employer')} className="hover:text-indigo-600 dark:hover:text-white transition-colors">Hire Employees</button></li>
              <li><button onClick={() => navigate('/desktop/contracts/create')} className="hover:text-indigo-600 dark:hover:text-white transition-colors">Onboard Contractors</button></li>
              <li><button onClick={() => navigate('/desktop/payments/escrow')} className="hover:text-indigo-600 dark:hover:text-white transition-colors">Global Payroll</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-indigo-600 dark:text-indigo-400">Support</h4>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Legal Docs</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">API Reference</a></li>
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-7xl mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-400 dark:text-slate-500 text-center md:text-left">
            © 2026 GlobalWork Inc. Built with React & Tailwind. All rights reserved.
          </p>
          <div className="flex gap-8">
             <span className="material-symbols-outlined text-slate-400 hover:text-indigo-600 dark:hover:text-white cursor-pointer transition-colors text-[20px]">language</span>
             <span className="material-symbols-outlined text-slate-400 hover:text-indigo-600 dark:hover:text-white cursor-pointer transition-colors text-[20px]">share</span>
          </div>
        </div>
      </footer>
    </div>
  )
}