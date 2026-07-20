# Rajesh Jindam — Premium Software Engineering Portfolio

A premium, award-winning developer portfolio and personal brand website designed for recruiters at top-tier product companies (Google, Stripe, Uber, Microsoft). Built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**.

---

## 🌟 Key Features

*   **Interactive CLI Terminal**: A fully functional glassmorphic command line terminal shell in the Hero section. Supports interactive commands like `help`, `about`, `skills`, `projects`, `dsa`, `system`, and `clear`.
*   **DSA Dashboard**: Renders problem-solving consistency (200+ solved) including a custom SVG calendar activity heatmap and topic-wise progress rings.
*   **Project Blueprint Sheets**: Expandable project sheets that reveal system architecture diagrams (SVG flowcharts), engineering solutions, and query performance metrics (P95 latency, explain analyze speed reductions).
*   **Aesthetic Theme Modes**: Void Dark first design with customizable light mode.
*   **Animated Visual Flows**: Custom cursor tracking overlays, dynamic title loops, and celebration confetti success flags.

---

## 📁 Project Structure

```text
src/
├── app/
│   ├── layout.tsx         # Next.js Root Layout with SEO details
│   ├── page.tsx           # Home landing page with state coordination
│   └── globals.css        # Tailwind CSS v4 overrides & glassmorphic tokens
├── components/            # Shipped Modular UI components
│   ├── Terminal.tsx       # Mac-style CLI terminal
│   ├── DSADashboard.tsx   # LeetCode activity calendar & stats
│   ├── ProjectCard.tsx    # Expandable architecture maps & metrics
│   ├── SkillShowcase.tsx  # Skill category mastery lists
│   └── Experience.tsx     # Timelines (Internship, Degrees, Published Research)
```

---

## ⚙️ Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application locally.

### 3. Run Linter checks
```bash
npm run lint
```

### 4. Build Production Bundle
```bash
npm run build
```

---

## 🚀 Deployment

The portfolio is optimized for deployment on the **Vercel Platform**:

1. Push the code to a GitHub repository.
2. Link the repository to your [Vercel Dashboard](https://vercel.com).
3. Vercel automatically detects Next.js configurations and deploys the production bundle.
