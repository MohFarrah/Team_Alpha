# 🌍 GlobalWork

### *Bridging the Financial Gap for Remote Talent*

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" />
</p>

---

<p align="center">
  <img src="./public/logo.png" alt="GlobalWork Logo" width="140" />
</p>

---

## 📖 Executive Summary

**GlobalWork** is a specialized Fintech solution developed for **SalamHack 2026**. It serves as a secure financial and legal bridge connecting high-potential remote talent in the MENA region, specifically Palestine, with international markets.

By eliminating banking friction and providing legal frameworks, we empower developers to work globally and get paid locally — **seamlessly, securely, and instantly.**

---

## ⚠️ The Problem: The "Limbo" Effect

Remote workers in restricted or developing markets face three critical barriers:

| # | Barrier | Impact |
|:---:|---------|--------|
| 1 | **Banking Friction** | Cross-border transfers incur up to **15% in hidden fees** and take **30+ days** to clear |
| 2 | **Legal Uncertainty** | No binding contracts → payment defaults & zero legal recourse |
| 3 | **Currency Volatility** | Local fluctuations devalue earnings before withdrawal |

---

## 💡 The Solution: A Financial Bridge

GlobalWork introduces a **"Trusted Mediator"** model that streamlines the hiring and payment lifecycle:


### 🔒 Escrow-as-a-Service
Funds are secured from the employer before the milestone begins — **guaranteed payment for workers.**

### 📜 Smart Contracts
Automated, legally-binding international agreements generated instantly upon hire.

### ⚡ Instant Liquidity
Proprietary payment rails that reduce fund accessibility time from **weeks → minutes.**

---

## 🛠 Technical Powerhouse (Tech Stack)

| Layer | Technology | Purpose |
|:------|:-----------|:--------|
| **Frontend** | React.js + TypeScript | Type-safe, robust UI |
| **Styling** | Tailwind CSS + Framer Motion | Modern, responsive, smooth animations |
| **Backend & Database** | Supabase (PostgreSQL) | Real-time sync, scalable |
| **Authentication** | Supabase Auth | Multi-role login (Employer / Worker) |
| **Security** | Row Level Security (RLS) | Data privacy & transaction integrity |
| **Hosting** | Vercel / Netlify | Fast, global deployment |

---

## 🚀 MVP Features

| # | Feature | Status | Description |
|:---:|---------|:------:|-------------|
| 1 | **Dual-Interface Dashboard** | ✅ | Employer: contract management / Worker: earnings tracking |
| 2 | **Real-time Ledger** | ✅ | Live wallet balances & payment statuses |
| 3 | **Automated Contract Validation** | ✅ | Monthly / Milestone / One-time payment logic |
| 4 | **Seamless Withdrawal System** | ✅ | Direct to local bank / wallet endpoints |
| 5 | **Smart Escrow Management** | ✅ | Secure fund holding & milestone-based release |
| 6 | **Multi-Currency Support** | ✅ | USD, ILS, EGP + real-time FX rates |
| 7 | **Dark / Light Mode** | ✅ | System preference + manual toggle |
| 8 | **Responsive Design** | ✅ | Mobile, tablet, desktop optimized |

---

## 📊 Market Opportunity & Impact

### 📈 Industry Context
The MENA gig economy is projected to reach **$30 Billion by 2025**, growing at **18.9% annually** (McKinsey, Statista).

### 🎯 GlobalWork's Target (Year 1)
- 👥 **Active Users:** 50,000+ remote freelancers & employers
- 💰 **Transaction Volume:** $50 Million
- 📊 **Platform Revenue:** $2.5 Million

### 🌍 Global Impact Goal
- 🚀 Bridge the financial gap for **1 Million+ remote workers** across emerging markets
- 💵 Reduce cross-border payment fees by up to **90%**
- ⏱️ Cut payment settlement time from **30 days to under 1 hour**

## 👥 The Team

| | |
|:---:|:---:|
| <img src="https://avatars.githubusercontent.com/u/153678787?v=4?size=120" width="100" style="border-radius: 50%;" /> | <img src="https://github.com/MohFarrah.png?size=120" width="100" style="border-radius: 50%;" /> |
| **🎨 Yafa Naji** | **💻 Mohammad Farrah** |
| *Computer Engineering* | *Computer Science* |
| *Birzeit University* | *University of Washington* |
| 🔧 Frontend Lead · UI/UX Specialist | 🔧 Full-Stack Developer · Backend Lead |

---

## 💻 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account (free tier works)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/MohFarrah/Team_Alpha.git
cd Team_Alpha

# 2. Install dependencies
npm install

# 3. Create .env file
echo "VITE_SUPABASE_URL=your_supabase_url" > .env
echo "VITE_SUPABASE_ANON_KEY=your_anon_key" >> .env

# 4. Start development server
npm run dev
