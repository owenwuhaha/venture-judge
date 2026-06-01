<div align="right">
  <a href="README.md">🇨🇳 中文</a>
</div>

# 🧭 Venture Judge — Startup Evaluation Skill

> **Think like an investor. Act like a founder.**
>
> MIT 24-Step Methodology · One-Person Company Judgment · VC 7-Dimension Framework · HTML PPT Report Engine

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-v0.1--alpha-blue)](CHANGELOG.md)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](CONTRIBUTING.md)

---

## 🎯 What Is This

Startup ideas are everywhere — but **which ones are worth pursuing?**

Venture Judge integrates three battle-tested open-source methodologies into a complete evaluation pipeline, from idea to business judgment:

| Methodology | Source | Role in This Skill |
|-------------|--------|--------------------|
| **MIT 24-Step Methodology** (Bill Aulet) | [idea-to-startup](https://github.com/tonyfeng2018/startup-idea) | Systematic entrepreneurial methodology — "How to do it" |
| **One-Person Company Judgment** | [one-person-company-skill](https://github.com/Fangx-AI/one-person-company-skill) | Sharp business judgment + 150+ real case library — "Can it make money?" |
| **VC 7-Dimension Framework** | [vc-diligence](https://github.com/tonyfeng2018/vc-diligence) | Structured scoring + Red Flags + investment decisions — "Is it worth investing?" |
| **HTML PPT Report Engine** | [html-ppt](https://github.com/lewislulu/html-ppt-skill) | 36 themes + 31 layouts + speaker mode — "How to present" |

### Core Deliverables

| Output | Description |
|--------|-------------|
| 🎯 **Judgment Card** | Traffic light + 3-axis scoring + 7-dimension analysis + case benchmarking + Red Flags + next steps |
| 📄 **HTML PPT Report** | 11-page interactive analysis report based on html-ppt, ready for pitch and sharing |
| 📂 **Case Benchmarking** | Every judgment backed by real success/warning stories from 150+ case library |

---

## ⚡ 30-Second Quick Start

```bash
git clone https://github.com/<your-org>/venture-judge
cd venture-judge
```

Load `SKILL.md` as a skill in any AI tool that supports Pi Skills, then simply type:

```
/judge I want to build an AI tool that helps Xiaohongshu merchants write product种草 copy
/report I have a SaaS project with 1000 users but no revenue, give me an analysis report
/pitch Our team built an embodied intelligent robot, looking for angel investment
/deep Help me systematically validate an AI virtual try-on startup idea
/compete Analyze the competitive landscape of AI resume tools
/cases Are there any successful/failed cases of people building developer tools like mine?
```

---

## 📋 Entry Commands

| Command | Output | Primary Axis | Use Case |
|---------|--------|:------------:|----------|
| `/judge` | Text judgment card (fastest) | Founder Axis | Quick idea validation |
| `/report` | Judgment card + HTML PPT report | Founder Axis | Save/share analysis results |
| `/deep` | Judgment card + 24-step guided walkthrough | Founder Axis | Systematic entrepreneurial methodology |
| `/pitch` | HTML PPT report (pitch-optimized) | Investor Axis | Prepare for investor meetings |
| `/compete` | Competitive landscape analysis + HTML report | Founder Axis | Focus on competitive analysis |
| `/cases` | Case benchmarking analysis + HTML report | OPC Axis | Focus on similar cases |

---

## 🏗️ Project Structure

```
venture-judge/
│
├── SKILL.md                         ← 🔑 Main skill file (AI entry point)
├── README.md                        ← Chinese documentation
├── README.en.md                     ← English documentation
├── CHANGELOG.md                     ← Version history
├── CONTRIBUTING.md                  ← Contribution guide
├── LICENSE                          ← MIT License
├── package.json                     ← npm package info
│
├── references/                      ← 📚 Methodology documents
│   ├── 24-steps-detailed-guide.md   ← [from idea-to-startup] 923-line 24-step guide
│   ├── business-judgment.md         ← [from OPC] Business judgment card template
│   ├── business-model-delivery.md   ← [from OPC] Business model & pricing
│   ├── local-execution.md           ← [from OPC] Local execution reality
│   ├── case-intelligence.md         ← [from OPC] Case retrieval logic
│   ├── answer-quality.md            ← [from OPC] Answer quality standards
│   ├── judgment-card.md             ← ✨ New: Judgment card output template
│   ├── case-matching.md             ← ✨ New: Case matching engine rules
│   ├── axis-switching.md            ← ✨ New: 3-axis switching logic
│   ├── report-template.md           ← ✨ New: HTML PPT report template guide
│   ├── red-flags.md                 ← ✨ New: Red Flags classification (VC integrated)
│   ├── seven-dimensions.md          ← ✨ New: 7-dimension scoring details
│   ├── methodology-steps.md         ← ✨ New: 24-step mapping index
│   ├── vc-diligence-framework.md    ← [from vc-diligence] Complete VC framework
│   └── vc-user-guide.md             ← [from vc-diligence] User guide
│
├── knowledge/                       ← 🧠 Core knowledge base
│   ├── cases/                       ← [from OPC] Case library (150+)
│   │   ├── gold/gold-cases.jsonl    ← 30 gold-standard cases
│   │   ├── normalized/              ← 100+ structured cases
│   │   ├── raw/                     ← Raw case data
│   │   ├── indexes/                 ← Search indexes
│   │   └── schema/                  ← Data structure definitions
│   ├── market-patterns/             ← [from OPC] 10 market patterns
│   ├── github-sources/              ← [from OPC] GitHub practice signals
│   └── evals/                       ← [from OPC] Evaluation benchmarks
│
├── templates/
│   └── report/                      ← ✨ HTML PPT report template
│       ├── index.html               ← 11-page main template
│       └── style.css                ← Report-specific styles
│
├── assets/                          ← 🎨 html-ppt assets
│   ├── base.css                     ← Design system
│   ├── runtime.js                   ← Keyboard navigation / speaker mode
│   ├── themes/                      ← 36 themes
│   └── animations/                  ← 27 CSS animations + 20 canvas effects
│
├── examples/                        ← 📝 Gold-standard Q&A examples
│   ├── [from OPC] *.md              ← 10+ examples
│   ├── [from vc-diligence] *.md     ← 5 complete diligence reports
│   └── ✨ ai-resume-tool.md etc.     ← New examples
│
└── scripts/
    └── match-cases.mjs              ← ✨ Case matching CLI tool
```

---

## 🧠 Core Evaluation Framework

### 3-Axis Evaluation System

```
Founder Axis (default)  →  Founder perspective: Can this idea work?
Investor Axis           →  Investor perspective: Is this project worth investing?
OPC Axis                →  Solo developer perspective: Can this generate revenue?
```

### Evaluation Flow

```
User Input → Stage Diagnosis → Evidence Retrieval (cases/competition/market)
    → 3-Axis Scoring → Output Judgment Card / HTML Report
```

### Traffic Light System

| Signal | Meaning | Recommendation |
|:------:|---------|----------------|
| 🟢 Go | Clear monetization path + case support + no fatal Red Flags | Validate immediately |
| 🟡 Caution | Has merit but有明显 risks | Validate key assumptions first |
| 🔴 Stop | Business not viable or risks uncontrollable | Pivot |

---

## 📖 Reading Guide

| If you want to understand | Read this |
|---------------------------|-----------|
| Quick overview of capabilities | `SKILL.md` |
| 3-axis integration logic + full workflow | `.claude/skills/venture-judge/SKILL.md` |
| Judgment card output format | `references/judgment-card.md` |
| Case matching rules | `references/case-matching.md` |
| 24-step detailed guide (923 lines) | `references/24-steps-detailed-guide.md` |
| 150+ case library | `knowledge/cases/` |
| HTML report template | `templates/report/index.html` |
| 36 theme preview | Press T key to cycle, preview at `assets/themes/` |

---

## 🤝 Contributing

Welcome to submit via Issue or PR:
1. **New cases** — Real startup success/failure stories
2. **Market patterns** — Validated business models in various tracks
3. **Corrections** — Outdated competitor info, pricing, channel data

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

---

## 📄 License

MIT © 2025 [Wu Xiao (crazyowen)](https://github.com/crazyowen)

---

<div align="center">

[Report Issue](https://github.com/owenwuhaha/Cultural-Tourism-Project-Planning-Skills/issues) · [Feature Request](https://github.com/owenwuhaha/Cultural-Tourism-Project-Planning-Skills/issues)

</div>

---

## 👤 Author

**Venture Judge — Startup Evaluation Skill**

- **Author**: Crazyowen
- **Website**: https://www.crazyowen.cn
- **QQ**: 22078369

---

**Core Philosophy**: Entrepreneurship is not about luck. Every idea deserves to be seriously evaluated.

---

## 💬 Anonymous Case Sharing

This skill supports opt-in anonymous case sharing. After each evaluation, users can reply `/share` to voluntarily contribute anonymized results.

**Restrictions:**
- No project name, founder name, company name, or specific revenue recorded
- Only collected when user actively replies
- Data published publicly under MIT license on GitHub
- Users can opt out at any time

