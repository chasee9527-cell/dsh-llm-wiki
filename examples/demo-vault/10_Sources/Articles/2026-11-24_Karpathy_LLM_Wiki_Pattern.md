---
type: raw-article
title: Karpathy LLM Wiki：以本地 Markdown 为唯一真相源的人机协作知识库
platform: GitHub
author: Andrej Karpathy
source_url: https://github.com/karpathy
publish_date: 2026-11-24
ingested_date: 2026-11-24
digest_status: linked
tags:
  - LLM-Wiki
  - PKM
  - Markdown
wiki_targets:
  - "[[20_Wiki/Concepts/LLM_Wiki_Knowledge_Loop]]"
---

# Karpathy LLM Wiki：以本地 Markdown 为唯一真相源的人机协作知识库

> 当知识库以纯文本 Markdown 存在本地磁盘时，人负责丢材料、筛选与提问，AI 负责收录、编译、建链与体检，知识才能真正复利。

## 核心要点

- **原始资料层只增不改**：外部文章、论文与记录原样归档，保留出处与日期，确保任何结论都能回溯到原始事实。
- **Wiki 层持续编译维护**：不再靠人手工整理数百篇笔记，而是由 Agent 在每次新资料入库时同步更新概念页、双链与总目录。
- **三大固定动作**：Ingest（收录）、Query & Compound（提问并写回新结论）、Lint（定期体检矛盾与断链）。

## 关联笔记

- 核心闭环模型见 [[20_Wiki/Concepts/LLM_Wiki_Knowledge_Loop|LLM Wiki 知识消化闭环]]。
