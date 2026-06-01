# 安装指南

## 前置条件

- Node.js >= 18
- 支持 Pi Skills 的 AI 工具（如 Claude Desktop、Cursor 等）

## 快速安装

```bash
git clone https://github.com/<your-org>/venture-judge
cd venture-judge
```

无需 `npm install` — 本项目为纯文件技能，无 Node.js 依赖。

## 配置 AI 工具

### Pi Skills / Claude Desktop

将 `SKILL.md` 路径添加到 AI 工具的 skills 配置中：

```json
{
  "skills": {
    "venture-judge": {
      "path": "/path/to/venture-judge/SKILL.md"
    }
  }
}
```

### Cursor / VS Code

在项目中放置 `.claude/skills/venture-judge/SKILL.md` 或直接在根目录放置 `SKILL.md`，AI 将自动读取。

## 验证安装

```bash
node tests/cases-validator.test.mjs     # 案例库验证
node tests/references-validator.test.mjs # 引用一致性
npm test                                 # 全部测试
```

## 快速试用

在 AI 工具中加载 skill 后输入：

```
/judge 我想做一个 AI 帮小红书商家写种草文案的工具
```

如果看到带信号灯和评分的评判卡输出，代表安装成功。

评判卡末尾会提示 `/share` —— 这是 opt-in 匿名投稿功能。回复 `/share` 后可将评估结果（行业+模式+评分+教训）匿名加入公开案例库。不回复则不做任何事。

## 目录说明

```
venture-judge/
├── SKILL.md          ← AI 读取入口（最重要）
├── references/       ← 方法论文档
├── knowledge/        ← 案例库 + 市场模式
├── templates/        ← HTML PPT 报告模板
├── assets/           ← 报告引擎资产
└── scripts/          ← CLI 工具
```

## 故障排查

| 问题 | 解决 |
|------|------|
| AI 提示 skill 未找到 | 确认 `SKILL.md` 路径正确 |
| 案例匹配无结果 | 运行 `node scripts/match-cases.mjs "关键词"` 测试 CLI |
| 测试失败 | 检查是否在项目根目录运行命令 |
