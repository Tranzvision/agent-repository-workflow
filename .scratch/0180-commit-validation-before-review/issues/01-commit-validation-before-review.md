# 提交流程第 1 步改为验证先于审核, 第 7 步补验证门槛

Status: completed

## What to build

实施提交流程与 spec 的口径不一致 (来源: 11-28 每日审查台账 L1142, 11-29 独立分析 `ARW/l1142-gate`, 方案 A 由 Main 11-29 选定, 无待决设计).

- `docs/specs/agent-repository-workflow/spec.md` 第 55 行 ("必要实施验证和真实完整的最终候选齐备后, Code Standards 与适用 Commit Audit 可以对同一候选并行"), 第 921 行 ("先取得 ... 就绪与必要验证, 再把完整固定版本交给适用的审核"), `docs/adr/0013` 与 `docs/adr/0023` 都规定验证先于审核; `requirements-reviewer` 对运行结果类验收只核对 issue 的 `## Validation` 是否有记录 (缺失按问题报), `code-standards-reviewer` 以验证事实为输入. 只有 `.agents/skills/commit/implementation-workflow.md` 第 1 步仍写 "可以与审核并行" (首版的限定语 "不依赖其结果的" 在 10-26 合并 ticket 时丢失), 且第 7 步提交门槛没有要求验证有效. 本仓库全套必要验证约 8 秒, 并行最多省活动墙钟的 0.4%, 却让每轮审核在没有验证记录的输入上冻结.
- 守护目标: Reviewer 冻结时 `## Validation` 已有当前有效的验证事实, Skill 与 spec, ADR, Reviewer 角色三处口径一致. 本 issue 只收紧 Skill 一处, 没有删除任何检查或关卡.

只改 `.agents/skills/commit/implementation-workflow.md` 的两处, 其余由生成或同步得到:

1. 第 1 步, 原文 "必要实施验证按 `validation` Skill, 可以与审核并行; 未完成的检查不提供通过事实." 改为 "必要实施验证按 `validation` Skill, 在 `prepare` 前对该候选取得当前有效结果并写入授权 issue 的 `## Validation`, 不与审核并行; 未完成的检查不提供通过事实. 修复改了实现或测试后, 再次 `prepare` 前重跑受影响的验证."
2. 第 7 步, 原文 "提交门槛是两个 Reviewer 正常结束且报告中的问题都已处理 (" 改为 "提交门槛是必要实施验证对最终暂存候选当前有效 (第 1 步; 修复改了实现或测试后已重跑受影响的验证), 两个 Reviewer 正常结束且报告中的问题都已处理 (". 其后括号内容和第 7 步其余句子不变.
3. 运行 `node scripts/sync-workflow-distribution.mjs` 与 `node scripts/project-claude-skills.mjs` 重新生成 `distribution/skills/commit/implementation-workflow.md` 和 `.claude/skills/commit/implementation-workflow.md`, 不手改这两份.
4. `docs/CHANGELOG.md` 与 `docs/CHANGELOG.zh-CN.md` 的 `Unreleased` 各加一条: 提交流程要求必要验证在启动审核前完成, 提交门槛要求验证对最终暂存候选有效.

不在本 issue 内: 不改 `fix-rounds.md` (第 1 步新增的句子覆盖每次 `prepare`), 不改 spec, ADR 和 Reviewer 角色 (它们已是目标口径), 不实现 1.0 设计 (`.scratch/0099-arw-1-0-wayfinder/issues/09-define-reviewer-protocol.md`) 中 "长测试并行, 结果冻结后补写" 的分层做法, 它留给 1.0 Engine 落地; 分发到测试套件很长的仓库时多等的时间未测, 不在此处理.

分类与提交: 候选只含 Skill 与文档 Markdown, 按 `commit` Skill 属非实施提交 (不运行 Commit Audit, 不要求就绪记录). 本改动改变提交关卡语义, 按 `non-implementation-workflow.md` 的例外由 Main Agent 手工启动一个 `requirements-reviewer` (最多一轮). 预计净增约 +660 字符文档 (三份 Skill 副本合计约 +420, 中英文变更日志约 +240), 无代码.

## Acceptance criteria

- [x] `grep -n "可以与审核并行" .agents/skills/commit/implementation-workflow.md .claude/skills/commit/implementation-workflow.md distribution/skills/commit/implementation-workflow.md` 无输出, 三份第 1 步均含 "在 `prepare` 前" 和 "不与审核并行", 第 7 步均以 "提交门槛是必要实施验证对最终暂存候选当前有效" 开头.
- [x] `node scripts/check-workflow-distribution.mjs`, `node scripts/project-claude-skills.mjs --check` 和 `node scripts/generate-install-arw.mjs --check` 退出 `0`.
- [x] 中英文变更日志的 `Unreleased` 各有该条记录.

## Blocked by

- None - can start immediately

## Validation

- `grep -n "可以与审核并行"` 对 `.agents/`, `.claude/`, `distribution/` 三份 `commit/implementation-workflow.md` 无输出; 三份第 1 步含 "在 `prepare` 前" 和 "不与审核并行", 第 7 步以 "提交门槛是必要实施验证对最终暂存候选当前有效" 开头.
- `node scripts/check-workflow-distribution.mjs`, `node scripts/project-claude-skills.mjs --check`, `node scripts/generate-install-arw.mjs --check`, `arw text check`, `arw terms check --include .scratch/0180-commit-validation-before-review/`, `git diff --check` 均退出 0; 三份 Skill 副本由 `sync-workflow-distribution.mjs` 与 `project-claude-skills.mjs` 生成.
- 中英文变更日志 `Unreleased` 各加一条.

```text
code: 0 lines (files: 0)
documents: +641 characters (files: 5)
  .agents/skills/commit/implementation-workflow.md +139
  .claude/skills/commit/implementation-workflow.md +139
  distribution/skills/commit/implementation-workflow.md +139
  docs/CHANGELOG.md +183
  docs/CHANGELOG.zh-CN.md +41
tests: 0 lines (files: 0)
```

## Comments

- 与第 2 步一致: 快速检查 (`arw text check`, `arw terms check`, `git diff --check`) 本就在 `prepare` 前, 本改动把 `pnpm typecheck`, `pnpm test` 和三个投影检查补到同一位置. 第 1 步写入 `## Validation` 的体积摘要块仍由 `prepare` 后的 `warning:` 核对流程补入 (见 Run 第 1 条), 不变.
- 失败率没有数据, 并行省下的时间按 11-14 walltime 报告的口径上限约 0.4%, 全套验证实测约 8 秒; 判断依据详见 `ARW/l1142-gate` 报告 (本机), 未入库.
- 分类偏离: issue 写 "非实施提交", 但 `arw commit-audit verify --non-implementation` 拒绝候选 ("cannot move an issue with a readiness record into completed"), 本 issue 有 not-applicable 就绪记录, 故走实施工作流, 两个 Reviewer 照常启动.
- 体积: 预计 +660 字符, 实际 +641 (见 Validation 摘要).
- ledger: `## What to build` 末段 "分类与提交" 一句称本候选为非实施提交 not-fixed 实施开始后只涉及 issue 措辞与一致性的问题, 不改 subject; 实际分类和审核流程已如实记在上一条 "分类偏离" 与 Validation.
