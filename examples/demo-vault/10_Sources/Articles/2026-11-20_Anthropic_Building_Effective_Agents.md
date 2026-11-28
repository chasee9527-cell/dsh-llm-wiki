---
type: raw-article
title: Building Effective Agents：从 Workflow 到自主 Agent 的工程取舍
platform: Blog
author: Anthropic Engineering
source_url: https://www.anthropic.com/research/building-effective-agents
publish_date: 2026-11-20
ingested_date: 2026-11-21
digest_status: practiced
tags:
  - Agent
  - Harness
  - Architecture
wiki_targets:
  - "[[20_Wiki/Concepts/Agent_Harness_Architecture]]"
  - "[[20_Wiki/Methods/LLM_Evaluation_Rubrics]]"
---

# Building Effective Agents：从 Workflow 到自主 Agent 的工程取舍

> 最成功的 Agent 系统并不依赖复杂的黑盒框架，而是使用简单、可组合的编排模式与清晰的工具接口。

## 一、核心结论

- **优先最简可行方案**：能用单次模型调用加检索解决的，不强行上多步编排；只有在步骤数不可预知时才引入开放式 Agent 循环。
- **区分 Workflow 与 Agent**：Workflow 是代码预定义控制流，确定性高、成本可控；Agent 是模型动态决定下一步工具调用，灵活性高但必须配套强观测与护栏。
- **ACI（Agent-Computer Interface）决定上限**：给工具写清晰的文档、边界用例与防呆参数校验，收益往往大于继续微调 Prompt。

## 二、与已有知识联动

- 架构拆解已沉淀至 [[20_Wiki/Concepts/Agent_Harness_Architecture|Agent Harness 运行环境架构]]。
- 回归验证方法已落地至 [[20_Wiki/Methods/LLM_Evaluation_Rubrics|LLM 评测 Rubric 设计]]。
