<div align="right">
  <a href="README.md">🇨🇳 中文</a>
</div>

# 🧭 Venture Judge — 创业评估师

> **像投资人一样思考，像创业者一样行动。**
>
> 融合 MIT 有序创业24步法 · 一人公司商业判断 · VC投研7维框架 · HTML PPT报告引擎

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-v0.1--alpha-blue)](CHANGELOG.md)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](CONTRIBUTING.md)

---

## 🎯 这是什么

创业想法满天飞，但**哪个值得做？**

Venture Judge 整合了三套经过验证的开源方法论，提供从点子到商业判断的完整评估流水线：

| 方法论 | 来源 | 在本技能中的角色 |
|--------|------|-----------------|
| **有序创业24步法** (MIT Bill Aulet) | [idea-to-startup](F:\owen\vc\idea-to-startup) | 系统化创业方法论骨架 — 「怎么做」 |
| **一人公司商业判断** | [one-person-company-skill](F:\owen\vc\one-person-company-skill-main) | 锋利商业判断 + 150+真实案例库 — 「能收钱吗」 |
| **VC投研7维框架** | [vc-diligence](F:\owen\vc\vc-diligence-main) | 结构化评分 + Red Flags + 投资决策 — 「值得投吗」 |
| **HTML PPT报告引擎** | [html-ppt](C:\Users\Administrator\.agents\skills\html-ppt) | 36主题 + 31布局 + 演讲者模式 — 「怎么展示」 |

### 核心输出

| 输出 | 说明 |
|------|------|
| 🎯 **创业评判卡** | 信号灯 + 三轴评分 + 七维分析 + 案例对标 + Red Flags + 下一步行动 |
| 📄 **HTML PPT报告** | 基于 html-ppt 的 11 页交互式分析报告，可路演、可分享 |
| 📂 **案例对标** | 每个判断背后有来自 150+ 案例库的真实成功/警示案例背书 |

---

## ⚡ 30 秒快速开始

```bash
git clone https://github.com/<your-org>/venture-judge
cd venture-judge
```

在支持 Pi Skills 的 AI 工具中加载 `SKILL.md`，然后直接输入：

```
/judge 我想做一个 AI 帮小红书商家写种草文案的工具
/report 有一个 SaaS 项目，1000用户但没有收入，帮我出分析报告
/pitch 我们团队做了具身智能机器人，想找天使轮投资
/deep 帮我系统性验证一个 AI 换装创业想法
/compete 帮我分析 AI 简历工具的市场竞争格局
/cases 有没有像我这样做开发者工具的人成功/失败的案例
```

---

## 📋 入口命令

| 命令 | 输出 | 主轴 | 适用场景 |
|------|------|:----:|---------|
| `/judge` 或 `/评判` | 文本评判卡（最快） | 创始人轴 | 快速判断想法是否靠谱 |
| `/report` 或 `/报告` | 评判卡 + HTML PPT 报告 | 创始人轴 | 想保存/分享分析结果 |
| `/deep` 或 `/深度` | 评判卡 + 24步法分步引导 | 创始人轴 | 想系统执行创业方法论 |
| `/pitch` 或 `/路演` | HTML PPT 报告（路演优化版） | 投资人轴 | 准备给投资人看 |
| `/compete` 或 `/竞争` | 竞争格局分析 + HTML 报告 | 创始人轴 | 只想看竞争格局 |
| `/cases` 或 `/案例` | 案例对标分析 + HTML 报告 | 一人公司轴 | 只想看同类案例 |

---

## 🏗️ 项目结构

```
venture-judge/
│
├── SKILL.md                         ← 🔑 主技能文件（AI读取的入口）
├── README.md                        ← 英文说明
├── README.zh.md                     ← 中文说明
├── CHANGELOG.md                     ← 版本历史
├── CONTRIBUTING.md                  ← 贡献指南
├── LICENSE                          ← MIT 协议
├── package.json                     ← npm 包信息
│
├── references/                      ← 📚 方法论文档
│   ├── 24-steps-detailed-guide.md   ← [来自 idea-to-startup] 923行24步法详解
│   ├── business-judgment.md         ← [来自 OPC] 商业判断卡模板
│   ├── business-model-delivery.md   ← [来自 OPC] 商业模式和定价
│   ├── local-execution.md           ← [来自 OPC] 本土执行现实
│   ├── case-intelligence.md         ← [来自 OPC] 案例检索逻辑
│   ├── answer-quality.md            ← [来自 OPC] 回答质量标准
│   ├── judgment-card.md             ← ✨ 新增：评判卡输出模板
│   ├── case-matching.md             ← ✨ 新增：案例匹配引擎规则
│   ├── axis-switching.md            ← ✨ 新增：三轴切换逻辑
│   ├── report-template.md           ← ✨ 新增：HTML PPT报告模板说明
│   ├── red-flags.md                 ← ✨ 新增：Red Flags 分类库（整合VC）
│   ├── seven-dimensions.md          ← ✨ 新增：七维评分细则
│   ├── methodology-steps.md         ← ✨ 新增：24步法映射索引
│   ├── vc-diligence-framework.md    ← [来自 vc-diligence] VC完整框架
│   └── vc-user-guide.md             ← [来自 vc-diligence] 用户指南
│
├── knowledge/                       ← 🧠 核心知识库
│   ├── cases/                       ← [来自 OPC] 案例库（150+）
│   │   ├── gold/gold-cases.jsonl    ← 30 个金标案例
│   │   ├── normalized/              ← 100+ 结构化案例
│   │   ├── raw/                     ← 原始案例数据
│   │   ├── indexes/                 ← 检索索引
│   │   └── schema/                  ← 数据结构定义
│   ├── market-patterns/             ← [来自 OPC] 10个市场模式
│   ├── github-sources/              ← [来自 OPC] GitHub实操信号
│   └── evals/                       ← [来自 OPC] 评估基准
│
├── templates/
│   └── report/                      ← ✨ HTML PPT报告模板
│       ├── index.html               ← 11页主模板
│       └── style.css                ← 报告专用样式
│
├── assets/                          ← 🎨 html-ppt 资产
│   ├── base.css                     ← 设计系统
│   ├── runtime.js                   ← 键盘导航/演讲者模式
│   ├── themes/                      ← 36个主题
│   └── animations/                  ← 27 CSS动画 + 20 canvas特效
│
├── examples/                        ← 📝 金标问答示例
│   ├── [来自 OPC] *.md              ← 10+ 个
│   ├── [来自 vc-diligence] *.md     ← 5 个完整尽调报告
│   └── ✨ ai-resume-tool.md 等       ← 新增示例
│
└── scripts/
    └── match-cases.mjs              ← ✨ 案例匹配CLI工具
```

---

## 🧠 核心评估框架

### 三轴评估体系

```
创始人轴（默认）  →  创始人视角：这个想法能做吗？
投资人轴          →  投资人视角：这个项目值得投吗？
一人公司轴        →  独立开发者视角：这个能收钱吗？
```

### 评估流程

```
用户输入 → 阶段诊断 → 证据检索（案例/竞争/市场）→ 三轴评分 → 输出评判卡 / HTML报告
```

### 信号灯系统

| 信号 | 含义 | 建议 |
|:----:|------|------|
| 🟢 可以做 | 付费路径清晰 + 案例支撑 + 无致命Red Flags | 立即验证 |
| 🟡 谨慎 | 有亮点但有明显风险 | 先验证关键假设 |
| 🔴 别做 | 商业不成立或风险不可控 | 换方向 |

---

## 📖 阅读指南

| 如果你想了解 | 读这个 |
|-------------|--------|
| 快速了解技能能力 | `SKILL.md` |
| 三轴融合逻辑 + 全部流程 | `.claude/skills/venture-judge/SKILL.md`（Claude版） |
| 评判卡输出格式 | `references/judgment-card.md` |
| 案例匹配规则 | `references/case-matching.md` |
| 24步法详解（923行） | `references/24-steps-detailed-guide.md` |
| 150+案例库 | `knowledge/cases/` |
| HTML报告模板 | `templates/report/index.html` |
| 36个主题展示 | 按T键循环，预览在 `assets/themes/` |

---

## 🤝 贡献

欢迎通过 Issue 或 PR 提交：
1. **新案例** — 真实创业成功/失败案例
2. **市场模式** — 已验证的赛道商业模式
3. **纠错** — 过时的竞品信息、价格、渠道数据

详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

---


## ☕ 赞赏支持

如果这个小程序对你有所帮助，欢迎请作者喝杯咖啡 ☕

<div align="center">

| 微信赞赏 | 支付宝赞赏 |
|:---:|:---:|
| ![微信](https://github.com/owenwuhaha/life-script-generator/blob/main/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20260520093343_5_13.png) | ![支付宝](https://github.com/owenwuhaha/life-script-generator/blob/main/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20260520093414_6_13.jpg) |

**你的支持是持续迭代的动力 ❤️**
## 📄 许可证

MIT © 2025 [吴晓 (crazyowen)](https://github.com/crazyowen)

---

<div align="center">


[报告问题](https://github.com/owenwuhaha/Cultural-Tourism-Project-Planning-Skills/issues) · [功能建议](https://github.com/owenwuhaha/Cultural-Tourism-Project-Planning-Skills/issues)

</div>

---

## 👤 作者

**Venture Judge — 创业评估师**

- **作者**：疯狂的豇豆（Crazyowen）
- **官网**：https://www.crazyowen.cn
- **QQ**：22078369

---

**核心理念**：创业不是碰运气，每个想法都值得被认真评判。

---

## 💬 匿名案例分享

本技能支持 opt-in 匿名案例分享。每次评估后用户可回复 `/share` 自愿贡献匿名评估结果。

**限制：**
- 不记录项目名、创始人名、公司名、具体收入
- 仅有用户主动回复才收集
- 数据以 MIT 协议在 GitHub 公开
- 用户可反悔

