# HTML PPT 报告模板说明

## 前置条件

HTML PPT 报告需要 `assets/` 目录中的 html-ppt 基础设施：
- `assets/base.css` — 设计系统
- `assets/runtime.js` — 键盘导航
- `assets/themes/` — 36个主题
- `assets/fonts.css` — 字体

## 11页标准结构

| 页码 | 内容 | 布局 |
|:----:|------|:----:|
| 1 | 封面 — 项目名+SLOGAN | cover |
| 2 | 核心结论 — 三轴评分+信号灯 | kpi-grid |
| 3 | 案例对标 — 成功 vs 警示 | comparison |
| 4 | 七维评分 — 评分条+总分 | kpi-grid |
| 5 | 竞争格局 — Feature Matrix | table |
| 6 | 商业判断 — 支持/反对理由 | pros-cons |
| 7 | Red Flags — 致命/高/中 | checklist |
| 8 | 市场数据 — TAM/SAM/SOM | stat-highlight |
| 9 | 方法论锚点 — 24步法建议 | kpi-grid |
| 10 | 下一步行动 — 验证+停损 | process-steps |
| 11 | 总结 | thanks |

## 主题选择

| 场景 | 主题文件 |
|------|---------|
| 投资人/路演 | `pitch-deck-vc.css` |
| 技术/AI/开发者 | `tokyo-night.css` 或 `dracula.css` |
| 一人公司/独立开发 | `catppuccin-latte.css` |
| 研究报告 | `academic-paper.css` |

用户按 **T 键** 可在所有36个主题间切换。

## 动态填充

生成报告时替换以下内容：
- `[项目名称]` — 项目名
- `[一句话SLOGAN]` — 一句话定位
- `YYYY-MM-DD` — 当前日期
- `X.X` / `X/10` — 评分数据
- `[内容]` — 评估内容

## 输出路径

```
reports/<项目名>-YYYY-MM-DD/index.html
```
