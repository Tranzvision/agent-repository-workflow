# 让 Reviewer 冷恢复发现跳过无效记录

Status: completed

## What to build

Reviewer 冷恢复发现遍历候选记录时, 跳过 `readReviewerSessionRecord` 返回错误码 `recovery-invalid` 的候选, 继续检查目录中其余候选. 非法 JSON 和以 `recovery-invalid` 报告的模式错误适用同一处理. 恰好一条有效记录的 `runId` 匹配时, 将该记录交给现有绑定校验和恢复流程. 零条或多条匹配时返回 `recovery-identity-mismatch`. 候选读取的其他错误继续向调用方报告, 包括 `recovery-io-failed` 和身份字段校验报告的 `invalid-input`.

通过 Reviewer 运行时的 `inspect` 接口先编写失败的回归测试, 再修复发现循环. 预计净增 4 行非测试代码. 预计改动共 80 行, 其中代码约 6 行, 测试约 40 行, issue 和文档正文约 34 行.

预期验证包括定向回归测试和回调耗时测量, 然后运行完整 Source Checkout 验证和 Commit Audit, 再提交.

## Acceptance criteria

- [x] 定向测试先复现候选读取报告 `recovery-invalid` 时发现中断, 再确认修复后跳过该候选并恢复通过绑定校验的唯一匹配运行.
- [x] 定向测试确认零条或多条匹配均返回 `recovery-identity-mismatch`, 候选读取失败仍返回 `recovery-io-failed`.
- [x] 新增测试回调实测低于 100 毫秒.

## Blocked by

- None - can start immediately

## Validation

- `node --test --test-isolation=none --test-name-pattern='cold recovery' tests/reviewer-runtime/reviewer-runtime.test.mjs` 在修复前因非法 JSON 中断而失败, 修复后两项通过. 唯一匹配, 零匹配和多匹配用例回调为 10.25 毫秒, 候选读取失败用例为 1.68 毫秒.
- `pnpm typecheck` 通过, `pnpm test` 的 1135 项测试全部通过.
- `node scripts/check-workflow-distribution.mjs`, `node scripts/project-claude-skills.mjs --check`, `node scripts/generate-install-arw.mjs --check` 和两个改动的 ESM 文件的 `node --check` 均通过.

- `arw text check`, `arw terms check --include .scratch/0178-reviewer-cold-recovery/`, `git diff --cached --check` 和 `git diff --check` 通过.

```text
code: +3 lines (files: 1)
  lib/reviewer-runtime/reviewer-runtime.mjs +3
documents: +195 characters (files: 2)
  docs/CHANGELOG.md +145
  docs/CHANGELOG.zh-CN.md +50
tests: +52 lines (files: 1)
  tests/reviewer-runtime/reviewer-runtime.test.mjs +52
next ADR number: 0041
```

- Commit Audit 的 Code Standards 与要求符合审核均完成, 原线程对 issue 文字复审后均报告 `No problems.`.

## Comments

- 预计改动 80 行, 其中代码约 6 行, 测试约 40 行, issue 和文档正文约 34 行. 实际改动共 117 行, 其中代码 9 行, 测试 52 行, issue 和文档正文 56 行. 就绪例外的机器记录另占 13 行. 非测试代码净增 3 行, 在预计的 4 行内.

- 来源为 0176 和 11 月 27 日审查台账第 1131 项. 同批第 1132 和 1133 项此前未复现, 已排除. 0166 属于测试耗时测量, 本轮保留原记录.
- Main 本轮授权修复 Reviewer 冷恢复记录选择, 可修改 Reviewer 运行时代码, 测试和中英文变更日志. 此改动只改变候选记录选择, 按 Reviewer 能力测试规则免于能力对比和裁决.
- Main 本轮预先裁定, 若提交审核发现 issue 文字自相矛盾或与实现矛盾, 可改正措辞并刷新例外记录, 由原 Reviewer 线程只复审该文字.
- Main 本轮预先裁定, 若验收依赖提交本身, 先提交已审核实现, 再用一次非实施提交勾选并记录真实提交号, 免于额外审核.
- Main 本轮预先裁定, 若 Reviewer 线程无法恢复, 在此记录并启动新线程, 对完整候选重跑两个审查轴.
- Main 本轮预先裁定, 未复现的发现以此处记录结束.
- 要求符合审核指出身份字段的模式错误可以报告 `invalid-input`. 按 Main 的本轮裁定在实施范围和验收标准中明确本 issue 以读取错误码判定是否跳过候选. 对身份字段校验错误重新归类会扩大本轮授权的行为范围, 已排除.
