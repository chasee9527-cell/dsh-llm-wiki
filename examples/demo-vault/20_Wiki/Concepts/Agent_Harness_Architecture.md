---
type: wiki-concept
title: Agent Harness 运行环境架构
last_updated: 2026-11-26
tags:
  - Agent
  - Harness
  - Architecture
---

# Agent Harness 运行环境架构

> Harness 是包裹在 LLM 外层的执行环境、工具护栏、状态持久化与可观测反馈回路；模型决定上限，Harness 决定真实场景的稳定下限。

## 核心构成

- **上下文分层路由**：把长期规范、任务状态与按需读取的原始材料隔离，避免上下文窗口被无关历史塞满。
- **工具接口防呆（ACI）**：参数 Schema 清晰、错误信息自带修复提示、写操作强制权限边界与原子替换。
- **观测 + 评测双环**：记录真实调用轨迹（Trace），再通过 [[20_Wiki/Methods/LLM_Evaluation_Rubrics|LLM 评测 Rubric 设计]] 持续回归。

## 证据来源

- [[10_Sources/Articles/2026-11-20_Anthropic_Building_Effective_Agents|Building Effective Agents]]
- [[20_Wiki/Concepts/LLM_Wiki_Knowledge_Loop|LLM Wiki 知识消化闭环]]
