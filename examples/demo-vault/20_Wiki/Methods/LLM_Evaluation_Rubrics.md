---
type: wiki-method
title: LLM 评测 Rubric 设计
last_updated: 2026-11-25
tags:
  - Eval
  - Rubric
  - Agent
---

# LLM 评测 Rubric 设计

> 好的评测标准不是模糊的"综合打分"，而是把主观好坏拆解为一组互不重叠、可稳定复判的二元事实检查项。

## 实践要点

- **先看真实 Bad Case 再写 Rubric**：不要凭空拍脑袋列维度，先抽 20–30 条真实失败样本聚类。
- **二元判据优先于 1–5 分制**：把"回答准确且简洁"拆成「核心事实无幻觉（Pass/Fail）」和「字数在限制内（Pass/Fail）」。
- **与 Harness 联动**：将高频失败检查项前移成运行时校验或护栏，参考 [[20_Wiki/Concepts/Agent_Harness_Architecture|Agent Harness 运行环境架构]]。

## 关联来源

- [[10_Sources/Articles/2026-11-20_Anthropic_Building_Effective_Agents|Building Effective Agents]]
- [[00_Inbox/2026-11-28_Voice_Note_Eval_Ideas|把评测 Rubric 拆成二元判据的想法]]
