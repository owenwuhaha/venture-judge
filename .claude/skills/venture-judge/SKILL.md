---
name: venture-judge
description: 创业评估师 — 像投资人一样思考，像创业者一样行动。融合有序创业24步法、一人公司商业判断、VC投研7维框架、HTML PPT报告引擎。作者：疯狂的豇豆（Crazyowen）
version: 0.1.0
author: 疯狂的豇豆 (Crazyowen)
license: MIT
homepage: https://www.crazyowen.cn
---

# Venture Judge — 创业评估师

本文件是 Pi Skills 兼容入口，完整技能定义在根目录 `SKILL.md`。

## 快捷引���

- **入口命令**：`/judge` `/report` `/deep` `/pitch` `/compete` `/cases` `/share`
- **三轴评估**：创始人轴 / 投资人轴 / 一人公司轴
- **方法论来源**：24步法 + OPC商业判断 + VC七维 + html-ppt报告
- **案例库规模**：237条记录 (gold+normalized+raw)
- **参考文档**：16份方法论文档
- **报告主题**：36个 HTML PPT 主题

## 使用

在 AI 工具中加载本技能后：

```
/judge 我想做一个 AI 帮小红书商家写种草文案的工具
/report 有一个 SaaS 项目 1000 用户但没有收入
/pitch 具身智能机器人项目找天使轮
```

### `/share` 匿名案例投稿

评判卡末尾提示用户回复 `/share` 自愿匿名分享评估结果（行业+模式+评分+教训）。
- 强制排除：项目名/人名/公司名/域名/收入数字
- 仅在用户主动回复后收集
- 数据以 MIT 协议公开

详见 `SKILL.md`（根目录）。
