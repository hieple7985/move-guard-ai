# MoveGuard AI - Frontend

Modern, responsive frontend for MoveGuard AI security platform built with Next.js 14, TypeScript, and TailwindCSS.

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Open http://localhost:3000
```

## 📁 Project Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Homepage
│   ├── scan/              # Scan page
│   ├── results/[id]/      # Results page (dynamic)
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── layout/            # Layout components (Header, Footer)
│   ├── scan/              # Scan-related components
│   ├── dashboard/         # Dashboard components
│   └── ui/                # Reusable UI components
├── lib/                   # Utilities and helpers
└── public/                # Static assets
```

## 🎨 Features Implemented

### ✅ Homepage
- Hero section with gradient text
- Feature cards (Instant Results, AI-Powered, Attestation NFTs)
- Stats section (contracts scanned, avg score, etc.)
- CTA section

### ✅ Scan Page
- File upload (drag & drop)
- Code paste textarea
- Contract name input
- Recent scans list
- Loading states

### ✅ Results Page
- Security score display with progress bar
- Vulnerability summary cards (Critical, High, Medium, Low)
- Detailed vulnerability cards with:
  - Severity indicators
  - Code snippets
  - Fix suggestions (expandable)
  - Copy/download actions
- Export PDF, Mint NFT, Re-scan buttons

### ✅ Layout
- Sticky header with navigation
- Dark theme by default
- Responsive design (mobile, tablet, desktop)

## 🎨 Design System

### Colors
```css
Primary:   #6366f1 (Indigo)
Critical:  #dc2626 (Red)
High:      #ea580c (Orange)
Medium:    #eab308 (Yellow)
Low:       #22c55e (Green)
Safe:      #10b981 (Emerald)
Background: #0f172a (Dark blue)
Surface:   #1e293b
Border:    #334155
Text:      #f1f5f9
Text Muted: #94a3b8
```

### Typography
- Font Sans: Inter
- Font Mono: JetBrains Mono

### Icons
- Lucide React (https://lucide.dev/)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Animation**: Framer Motion (planned)
- **Charts**: Recharts (planned for dashboard)
- **Wallet**: Aptos Wallet Adapter (planned)

## 📦 Dependencies

```json
{
  "next": "^14.2.0",
  "react": "^18.3.0",
  "react-dom": "^18.3.0",
  "@aptos-labs/wallet-adapter-react": "^3.0.0",
  "lucide-react": "^0.344.0",
  "framer-motion": "^11.0.0",
  "recharts": "^2.12.0",
  "axios": "^1.6.0",
  "tailwindcss": "^3.4.0",
  "typescript": "^5"
}
```

## 🚧 TODO

### High Priority
- [ ] Connect to backend API
- [ ] Implement real file upload
- [ ] Add Aptos wallet integration
- [ ] Implement NFT minting flow
- [ ] Add loading states and error handling

### Medium Priority
- [ ] Dashboard page with charts
- [ ] Attestation verification page
- [ ] User profile page
- [ ] Search functionality
- [ ] Filters for vulnerabilities

### Low Priority
- [ ] Dark/light theme toggle
- [ ] Mobile menu
- [ ] Animations with Framer Motion
- [ ] Code syntax highlighting (Monaco Editor)
- [ ] Export to PDF functionality

## 🎯 Pages

### 1. Homepage (`/`)
- Hero section
- Features
- Stats
- CTA

### 2. Scan Page (`/scan`)
- File upload
- Code paste
- Recent scans

### 3. Results Page (`/results/[id]`)
- Security score
- Vulnerability cards
- Fix suggestions
- Actions (export, mint, re-scan)

### 4. Dashboard (Planned)
- Overview stats
- Security trend chart
- Recent scans table
- Vulnerability distribution

### 5. Attestation Page (Planned)
- NFT details
- Contract info
- On-chain verification
- Share/embed options

## 🔌 API Integration (Planned)

```typescript
// lib/api.ts
export async function scanContract(code: string, name?: string) {
  const response = await fetch('/api/scan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, name }),
  });
  return response.json();
}

export async function getResults(id: string) {
  const response = await fetch(`/api/results/${id}`);
  return response.json();
}

export async function mintAttestation(resultId: string) {
  // Integrate with Aptos wallet
}
```

## 🎨 Component Examples

### Button Component
```tsx
<button className="px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-semibold transition-colors">
  Scan Contract
</button>
```

### Severity Badge
```tsx
<span className="text-severity-critical">Critical</span>
<span className="text-severity-high">High</span>
<span className="text-severity-medium">Medium</span>
<span className="text-severity-low">Low</span>
```

### Card
```tsx
<div className="bg-surface border border-border rounded-xl p-6">
  {/* Content */}
</div>
```

## 📱 Responsive Design

### Breakpoints
- Mobile: < 640px
- Tablet: 641px - 1024px
- Desktop: > 1025px

### Mobile Optimizations
- Stack elements vertically
- Larger touch targets
- Simplified navigation
- Horizontal scroll for code

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables
```env
NEXT_PUBLIC_API_URL=https://api.moveguard.ai
NEXT_PUBLIC_APTOS_NETWORK=testnet
NEXT_PUBLIC_APTOS_NODE_URL=https://fullnode.testnet.aptoslabs.com/v1
```

## 🐛 Known Issues

- [ ] Lint errors will resolve after `pnpm install`
- [ ] Mock data used for results page
- [ ] Wallet connection not yet implemented

## 📝 Notes

- All pages use mock data currently
- Backend integration pending
- Wallet adapter installed but not configured
- Charts library installed but not used yet

## 🎉 Status

**Current**: ✅ Frontend structure complete with 3 main pages  
**Next**: Backend API integration  
**Progress**: 40% complete (MVP)

---

**Last Updated**: November 24, 2025  
**Developer**: MoveGuard Team
