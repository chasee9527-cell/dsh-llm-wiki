# dsh-llm-wiki

> **DSH（DeepSeek Harness）本地 Markdown 知识学习与精读入口**  
> 基于 **Andrej Karpathy 的 LLM Wiki 范式** 与 **数字生命卡兹克开源的 `aihot.news` / `aihot-prompts`** 进行个人化再开发——只开源纯净框架，零云端锁定，本地 `.md` 永远是唯一真相源。

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Node.js >= 20](https://img.shields.io/badge/Node.js-%3E%3D20-339933.svg)
![Local-First Markdown](https://img.shields.io/badge/Storage-Local%20Markdown-0f172a.svg)

---

## 为什么做这个插件？

越来越多知识工作者开始实践 **LLM Wiki 模式**（本地 Markdown 目录作为唯一真相源，AI 负责收录与维护，人负责筛选、精读与提问）。但在日常学习中常遇到三个断层：

1. **只囤不看，缺乏温和温故**：文章收进文件夹就沉底，既看不清哪些只是「刚存进来」，也缺少无压的复习唤回机制。
2. **信息流太吵，精选与入库割裂**：每天刷几十条快讯消耗注意力，真正有价值的方法论/论文又懒得手工整理成结构化笔记并连到旧知识。
3. **对话与知识库分离**：在 DSH 里与 Agent 对话时，缺少一个同屏的可视化入口来做三栏双链阅读、划词追问、费曼抽查，以及让 Agent 直接检索/更新你的本地库。

**`dsh-llm-wiki` 把「筛选 → 精读 → 建链 → 温故 → Agent 协同」做成一个轻量本地闭环。**

---

## 核心特性

- **双模式零阻力兼容，不绑定 Obsidian**
  - 底层只读写本地标准 `.md` 文件与 YAML frontmatter，**不依赖 Obsidian 客户端运行**；无缝适配 **Obsidian、Logseq（Markdown 模式）、Typora、VS Code / Foam、Notion/Bear 导出的 Markdown 目录，以及任意纯文件夹**。
  - **模式 A · Karpathy LLM Wiki 标准预设（`llm-wiki`）**：兼容中英文分层目录（`00_Inbox / 10_Sources / 20_Wiki / 90_Archive` 或 `00_收件箱 / 10_原始资料 / 20_知识Wiki / 90_归档`），解锁分区排序、一键雷达落盘、三态消化漏斗与可选汇总看板自动同步。仓库附带 `templates/starter-vault/` 新手空白启动模板。
  - **模式 B · 任意 Markdown 目录直读（`generic`）**：已有习惯目录无需改名、不报错，按真实目录树直接渲染；默认 `preset: "auto"` 自动识别并平滑适配。
- **每日干货雷达 + 两层精读落盘（集成并再开发自 `aihot.news`）**
  - 内置 `aihot.news` 匿名只读 Agent API（`tip` 实战教程 / `opinion` 深度观点 / `paper` 前沿论文 + 行业脉动滚动条），默认搭配 Anthropic Engineering、Hamel Evals 等高密度 RSS 源，并支持在界面中自由增删任意 RSS/Atom 订阅源与定时巡检。
  - **第一层（30 秒初筛卡）**：自动过滤融资/版本播报等快讯噪音，并基于本地知识库真实召回给出跨库联动关系（互相印证 / 补充演进 / 观点碰撞 / 新视角）。
  - **第二层（一键收入知识库）**：优先提取网页正文（可能不完整），按 6 段式去 AI 味精读结构落盘为标准 Markdown；若遇反爬/付费墙无法提取正文，会在文首诚实标注，拒绝脑补。
- **无压艾宾浩斯遗忘曲线与每日温故流**
  - 静默记录本地阅读会话（`<20s` 路过忽略、`20–59s` 浅览、`>=60s` 深度精读），在插件独立 `.data/telemetry.json` 中计算鲜活度（`待初遇 / 记忆鲜活 / 渐渐淡去 / 久未重温 / 常读基石`），**绝不污染你的 `.md` 原文**。
- **三栏双链精读与三态消化原子写回**
  - 支持 Obsidian/Logseq 风格 `[[WikiLinks]]` 跳转、反向链接自动识别、原文外链一键直达；
  - 支持 `📥 待消化 (ingested)` → `🔗 已关联 (linked)` → `✅ 已实战 (practiced)` 状态切换，采用**同目录临时文件 + `rename` 原子写回** YAML frontmatter，不破坏正文与其余字段。
- **上下文 AI 交互 & 4 个原生 Agent 工具**
  - 阅读时选中任意段落唤起底部流式 **「问一问」**（支持多轮上下文追问），或在卡片流一键发起 **「考考我」** 费曼场景抽查；
  - 向 DSH 宿主 Agent 注册 4 个标准工具：`vault_search`、`vault_read`、`vault_stats`、`vault_update_digest`。
- **默认适配 AI 从业者，一键切换任意知识领域**
  - 开箱默认面向 AI 产品经理、AI 工程师与研究者；只需修改 `cordis.patch.yml` 中的 `assistantRole` 与界面里的 RSS 订阅源，即可平滑复用至金融、研发、设计、学术、读书等任意垂直领域。

---

## 1 分钟快速上手

### 1. 克隆并安装依赖

```bash
git clone https://github.com/chasee9527-cell/dsh-llm-wiki.git
cd dsh-llm-wiki
npm install
npm run build
```

> 仓库已附带编译好的 `client.js`；修改 `src/` 下前端代码后执行 `npm run build` 即可重新生成。

### 2. 配置知识库路径（支持 0 配置体验示例库）

复制配置示例（`cordis.patch.yml` 已在 `.gitignore` 中，你的本机路径不会误提交）：

```bash
cp cordis.patch.yml.example cordis.patch.yml
```

- **直接体验内置示例库**：保持 `vaultRoot` 注释或留空，插件会自动加载内置的 `examples/demo-vault/`（包含 8 篇示例笔记、双链互引、三态消化看板与归档目录），打开即见完整效果。
- **挂载你自己的本地知识库**：将 `vaultRoot` 指向你本机的 Obsidian / Logseq / 任意 Markdown 目录绝对路径：

```yaml
- insert:
    - id: dsh-llm-wiki
      name: 'dsh-llm-wiki'
      config:
        vaultRoot: '/absolute/path/to/your/markdown-vault'
        preset: 'auto' # auto | llm-wiki | generic
        assistantRole: 'AI 产品与技术领域的知识阅读伙伴'
```

- 默认拒绝访问内网雷达源与重定向；仅在信任内网来源时可设置 `allowPrivateRadarUrls: true`。模型问答和雷达处理会将选中内容、文章片段及相关笔记摘要发送给配置的模型服务，请按其隐私政策使用。
- **从零搭建 Karpathy LLM Wiki**：直接把仓库内的 `templates/starter-vault/` 复制到你电脑上的任意目录作为起点（内含通用的 `AGENTS.md`、总目录与收录看板模板）。

### 3. 挂载到 DSH 桌面端

在你的 DSH desktop profile 中以本地链接方式引入本插件（例如 `~/.dsh/profiles/desktop/package.json` 中添加 `"dsh-llm-wiki": "link:/path/to/dsh-llm-wiki"` 并合并 `cordis.patch.yml`），重启 DSH 即可在左侧栏看到 **「LLM Wiki 知识空间」** 入口。

---

## 原生 Agent 工具一览

启用后，DSH 对话中的 Agent 可直接调用以下 4 个工具与你的本地知识库协同：

| 工具名 | 类型 | 说明 |
|---|---|---|
| `vault_search` | 只读 | 按关键词、目录分区、平台或消化状态检索本地 Markdown 笔记，返回 `relPath` 与摘要 |
| `vault_read` | 只读 | 按 `relPath` 安全读取单篇文档正文、YAML 元数据、双链与反向链接（拦截路径穿越与外部软链） |
| `vault_stats` | 只读 | 返回活跃笔记数、收件箱待办、外部收录积压与消化转化率、平台分布与高产作者排行 |
| `vault_update_digest` | 写入 | 原子更新指定笔记的 `digest_status`（`ingested` / `linked` / `practiced`）并在看板存在时同步图标 |

---

## 推荐 YAML Frontmatter 规范（可选）

普通 Markdown 文件**无需任何 YAML 即可直接浏览与问答**；如果你希望启用「平台/作者统计」与「三态消化追踪」，可在外部收录文档顶部添加标准 YAML：

```yaml
---
type: raw-article
title: Building Effective Agents
platform: Blog
author: Anthropic Engineering
source_url: https://www.anthropic.com/research/building-effective-agents
publish_date: 2026-11-20
ingested_date: 2026-11-21
digest_status: ingested # ingested | linked | practiced
tags:
  - Agent
  - Harness
wiki_targets:
  - "[[20_Wiki/Concepts/Agent_Harness_Architecture]]"
---
```

---

## 项目结构与开发命令

```text
dsh-llm-wiki/
├── index.js                    # DSH Host 入口与 /api/llm-wiki 统一路由分发
├── host/                       # 纯 Node ESM 后端（零宿主内部包依赖）
│   ├── config.mjs              # 配置校验与 auto / llm-wiki / generic 双模式检测
│   ├── vault.mjs               # 路径安全校验、YAML 解析、双链/反链、fs.watch 索引
│   ├── digest.mjs              # 统计聚合、温故推荐流与原子写回
│   ├── radar.mjs               # AIHOT + 自定义 RSS 雷达、两层精读落盘与定时巡检
│   ├── aihot-prompts/          # 上游开源规则提示词（保留原 MIT LICENSE）
│   ├── telemetry.mjs           # 无压深度阅读追踪 + 艾宾浩斯遗忘曲线引擎
│   ├── ask.mjs                 # 流式划词问答与费曼抽查
│   └── tools.mjs               # 4 个原生 vault_* Agent 工具
├── src/                        # React + Tailwind v4 前端源码（作用域严格隔离至 .dsh-llm-wiki）
├── locale/                     # zh.json / en.json 扁平双语词条
├── scripts/
│   ├── build.mjs               # esbuild + Tailwind 编译产出 client.js
│   └── scan-privacy.mjs        # 发布前本机路径/敏感词全仓自检脚本
├── examples/demo-vault/        # 开箱即用的演示知识库（兼单测夹具）
├── templates/starter-vault/    # Karpathy LLM Wiki 空白启动模板
└── tests/                      # 纯 Node node:test 自动化测试套件
```

```bash
npm run build         # 编译 src/ -> client.js
npm test              # 运行安全、双模式、原子写回、艾宾浩斯全部单元测试
npm run scan:privacy  # 发布前敏感信息与绝对路径扫描
```

---

## 开源致谢与使用边界

本项目在理念与能力上受益于以下优秀开源实践，特此致谢并明确说明协作与再开发关系：

1. **Andrej Karpathy — LLM Wiki 范式**：本项目以本地纯文本 Markdown 为唯一真相源的分层目录与人机协作分工直接受其 LLM Wiki 思路启发，并在此之上构建了可视化学习入口、艾宾浩斯温故与原生 Agent 工具层。
2. **数字生命卡兹克 — [`aihot.news`](https://aihot.news) 与 `aihot-prompts`（MIT）**：本插件的干货雷达模块直接集成了 `aihot.news` 匿名只读 Agent API，并遵循 MIT 许可复用及二次开发了 `host/aihot-prompts/` 中的筛选、反幻觉、先结论后展开等规则提示词（完整保留原 `LICENSE`），针对个人知识库场景扩展了「跨本地知识库真实召回联动」与「6 段式精读落盘」流程。
   - **服务条款边界提醒**：根据 [`aihot.news/terms`](https://aihot.news/terms)，AIHOT 免费访问面向**个人非商业、公益非商业及组织内部使用**；面向外部的商业用途须事先取得 AIHOT 书面授权。本仓库的 MIT License **仅覆盖插件自身代码**，不覆盖 `aihot.news` 服务数据及第三方原文内容。

## License

[MIT](./LICENSE)
