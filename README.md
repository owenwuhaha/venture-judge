<div align="right">
  <a href="README.en.md">🇺🇸 English</a>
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

创业想法满天飞，但哪个值得做？哪个只是自我感动？

**Venture Judge** 整合了三套经过验证的开源方法论，提供从创业点子到商业判断的完整评估流水线：

| 方法论 | 来源 | 在本技能中的角色 |
|--------|------|-----------------|
| **有序创业24步法** (MIT Bill Aulet) | 同一项目下的 idea-to-startup | 系统化创业方法论骨架 — 「怎么做」 |
| **一人公司商业判断** | 同一项目下的 one-person-company-skill | 锋利商业判断 + 150+真实案例库 — 「能收钱吗」 |
| **VC投研7维框架** | 同一项目下的 vc-diligence | 结构化评分 + Red Flags + 投资决策 — 「值得投吗」 |
| **HTML PPT报告引擎** | html-ppt skill | 36主题 + 31布局 + 演讲者模式 — 「怎么展示」 |

### 三轴评估

```
创始人轴（默认）   投资人轴          一人公司轴
  ────可行吗───    ────值得投吗───    ────能收钱吗───
```

### 核心输出

- **🎯 创业评判卡** — 信号灯 + 三轴评分 + 七维分析 + 案例对标 + Red Flags + 下一步行动
- **📂 案例对标** — 每个判断背后有来自 150+ 案例库的真实成功/警示案例背书
- **📄 HTML PPT报告** — 一键生成可交互、可路演的 11 页 HTML 演示报告

---

## ⚡ 30 秒快速开始

```bash
git clone https://github.com/<your-org>/venture-judge
cd venture-judge
```

在 AI 工具中加载 `SKILL.md` 作为技能，然后输入：

```
/judge 我想做一个 AI 帮小红书商家写种草文案的工具
/report 有一个 SaaS 项目有 1000 用户但没有收入，帮我出分析报告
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
| `/share` | （评判卡内部回复）匿名分享评估结果 | — | 自愿投稿公开案例库 |

#### `/share` 流程说明

每个评判卡末尾会提示你可以回复 `/share` 将本次评估结果（匿名化后）加入公开案例库。

- **回复才收** — 不回复就什么都不做
- **强制匿名** — 不记录项目名、人名、公司名
- **MIT 公开** — 数据将以 MIT 协议在 GitHub 公开

---

## 🏗️ 项目结构

```
venture-judge/
│
├── SKILL.md                         ← 🔑 主技能文件（AI读取入口）
├── README.md / README.zh.md         ← 中英文说明
├── CHANGELOG.md                     ← 版本历史
├── CONTRIBUTING.md                  ← 贡献指南
├── LICENSE                          ← MIT 协��
├── package.json                     ← npm 包信息
│
├── references/                      ← 📚 方法论文档
│   ├── 24-steps-detailed-guide.md   ← [整合自 idea-to-startup] 24步法详解（923行）
│   ├── business-judgment.md         ← [整合自 OPC] 商业判断卡模板
│   ├── business-model-delivery.md   ← [整合自 OPC] 商业模式和定价
│   ├── local-execution.md           ← [整合自 OPC] 本土执行现实
│   ├── case-intelligence.md         ← [整合自 OPC] 案例检索逻辑
│   ├── answer-quality.md            ← [整合自 OPC] 回答质量标准
│   ├── judgment-card.md             ← ✨ 新增：评判卡输出模板
│   ├── case-matching.md             ← ✨ 新增：案例匹配引擎规则
│   ├── axis-switching.md            ← ✨ 新增：三轴切换逻辑
│   ├── report-template.md           ← ✨ 新增：HTML PPT报告模板说明
│   ├── red-flags.md                 ← ✨ 新增：Red Flags 分类库
│   ├── seven-dimensions.md          ← ✨ 新增：七维评分细则
│   ├── methodology-steps.md         ← ✨ 新增：24步法映射索引
│   ├── vc-diligence-framework.md    ← [整合自 vc-diligence] VC完整框架
│   └── vc-user-guide.md             ← [整合自 vc-diligence] 用户指南
│
├── knowledge/                       ← 🧠 核心知识库
│   ├── cases/                       ← [整合自 OPC] 案例库（150+）
│   │   ├── gold/gold-cases.jsonl    ← 30 个金标案例
│   │   ├── normalized/              ← 100+ 结构化案例
│   │   ├── raw/                     ← 原始案例信号
│   │   ├── indexes/                 ← 检索索引
│   │   └── schema/                  ← 数据 schema
│   ├── market-patterns/             ← [整合自 OPC] 10 个市场模式
│   ├── github-sources/              ← [整合自 OPC] GitHub实操信号
│   └── evals/                       ← [整合自 OPC] 评估基准
│
├── templates/
│   └── report/                      ← ✨ HTML PPT 报告模板
│       ├── index.html               ← 11页主模板
│       └── style.css                ← 报告样式
│
├── assets/                          ← 🎨 html-ppt 资产
│   ├── base.css / runtime.js        ← 设计系统 + 键盘交互
│   ├── themes/                      ← 36 个主题
│   └── animations/                  ← 27 CSS动画 + 20 canvas特效
│
├── examples/                        ← 📝 示例输出
│   ├── [来自 OPC] *.md              ← 10+ 个金标问答
│   ├─�� [来自 vc-diligence] *.md     ← 5 个完整尽调报告
│   └── ✨ ai-resume-tool.md 等       ← 新增示例
│
└── scripts/
    └── match-cases.mjs              ← ✨ 案例匹配CLI工具
```

---

## 🧠 核心评估框架

### 三轴评估体系

```
创始人轴（默认）   投资人轴（/pitch）   一人公司轴（/cases）
  需求/问题  40%    团队/创始人 20-40%   付费意愿   40%
  解决方案   20%    市场/时机  15-30%    获客难度   20%
  商业模式   15%    产品/技术  15-20%    交付成本   20%
  可执行性   15%    Traction   20-30%    防御性    10%
  竞争/壁垒   5%    商业模式  10-25%     停损线    10%
  时机/窗口   3%    竞争/壁垒  10-15%
  风险      2%     财务/资本   5-30%
```

### 评估流程

```
用户输入
  │
  ▼
阶段一：诊断 ── 1句话重述 + 判断阶段（随口/认真/MVP/收入/融资）
  │
  ▼
阶段二：证据检索（并行）
  ├─ 🔍 案例匹配 → 从 knowledge/cases/ 匹配相似案例
  ├─ 🔍 竞争分析 → 引用 market-patterns/
  └─ 🔍 市场信号 → 本土执行（引用 local-execution.md）
  │
  ▼
阶段三：三轴评分（整合 VC 7维 + OPC 判断 + 24步法）
  │
  ▼
阶段四：输出
  ├─ 🎯 文本评判卡（含案例对标）
  └─ 📄 HTML PPT 报告（基于 html-ppt）
```

---

## 🔗 致谢

本项目整合了以下开源项目的工作成果：

- [idea-to-startup](https://github.com/tonyfeng2018/startup-idea) — MIT有序创业24步法
- [one-person-company-skill](https://github.com/Fangx-AI/one-person-company-skill) — 一人公司商业判断
- [vc-diligence](https://github.com/tonyfeng2018/vc-diligence) — VC投研分析框架
- [html-ppt](https://github.com/lewislulu/html-ppt-skill) — HTML PPT 报告引擎

---

## 👤 作者

**Venture Judge — 创业评估师**

- **作者**：疯狂的豇豆（Crazyowen）
- **官网**：https://www.crazyowen.cn
- **QQ**：22078369

---

## 💬 匿名案例分享

本技能支持 opt-in 匿名案例分享。评估后用户可回复 `/share` 自愿匿名投稿。

**限制：**
- 不记录项目名、创始人名、公司名、具体收入
- 仅用户主动回复才收集
- 数据以 MIT 协议公开
- 用户可反悔

---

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
