# LLM Wiki 个人知识库协作协议（AGENTS.md）

> 本协议基于 Andrej Karpathy 的 LLM Wiki 范式设计，可同时被 DSH、Antigravity、Codex、Claude Code 等本地 Agent 读取。
> **核心分工**：AI 负责收录、整理、建链与体检；人负责丢材料、筛选、精读与提问。

## 目录结构

| 目录 | 定位 | 维护方式 |
|---|---|---|
| `00_Inbox/` | 临时灵感、摘录与未分类想法 | 人随手丢，AI 收录后清空 |
| `10_Sources/` | 原始外部资料（文章、论文、播客、文档） | **只增不改**，保留出处与 YAML 元数据 |
| `20_Wiki/` | 长期复用的结构化概念、方法与项目笔记 | AI 随新资料持续编译更新，使用 `[[双链]]` 互引 |
| `90_Archive/` | 已结束阶段或过时资料 | 只读参考，不计入活跃统计 |

## 推荐 YAML Frontmatter（外部收录）

```yaml
---
type: raw-article
title: 文章标题
platform: Blog        # 如 Blog / GitHub / Newsletter / X / 微信公众号
author: 作者名
source_url: https://example.com/article
publish_date: 2026-11-28
ingested_date: 2026-11-28
digest_status: ingested  # ingested -> linked -> practiced
tags:
  - Agent
  - Eval
wiki_targets:
  - "[[20_Wiki/Concepts/Example]]"
---
```

## 三个固定动作

1. **收录（Ingest）**：外部材料带日期前缀存入 `10_Sources/Articles/`，提炼可长期复用的方法论，同步更新关联的 `20_Wiki/` 页面与 `10_Sources/00_Digest_Board.md`。
2. **提问并写回（Query & Compound）**：围绕库内真实笔记讨论方案或复盘，形成的新结论及时写回 `20_Wiki/`。
3. **体检（Lint）**：定期检查 `00_Inbox/` 积压、概念矛盾与失效双链。
