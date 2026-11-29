# 缺失 codexHome 时拒绝 Codex 运行, 能力运行按所给场景所在根检查答案键

Status: completed

## What to build

两个已在 HEAD `800cb8d` 读码核对属实的发现 (来源: 11-28 每日审查台账 1134 与 1141, 无设计决定).

- `lib/arw-background-agent-host.mjs:157` 的 `assertCodexHome` 在 `caller.codexHome` 不是字符串时直接返回, 账号隔离守卫随之不检查. 本仓库自己的客户端 (`runBackgroundAgentMachine`) 总会带上 `codexHome`, 但 `daemon.mjs:102-107` 不校验这个字段, 旧版本或自写客户端不带它时, 另一个 Codex 账号的运行会在管理器的 `CODEX_HOME` 下启动. 做法: 对非 Claude 设置, `codexHome` 缺失或不是非空字符串时抛错 (沿用现有的账号不符错误风格, 说明需要 `codexHome`); Claude 设置仍直接放行. 先写失败的定向测试 (无 `codexHome` 的 Codex 设置 `spawn_agent` 被拒绝, 带正确 `codexHome` 与 Claude 设置的既有路径不变); 测试夹具里默认不带 `codexHome` 的调用, 只在需要走 Codex 分支的用例补上.
- `lib/reviewer-capability-run.mjs:133` 调用 `inspect({instance: directory})` 时没有传 `fixtures`, `inspect` 于是只对内置的 `tests/fixtures/reviewer-capability` 取答案键指纹. `run` 接受任意带 `expected.json` 的场景目录 (`reviewer-capability-setup.mjs:28`), 放在内置夹具根以外的场景, 其答案键不在检测范围. 做法: 传入 `fixtures: dirname(dirname(resolve(scenario)))` (场景目录的上两级, 与 `inspect` 期望的 `<fixtures>/<role>/<scenario>` 结构一致). 先写失败的定向测试: 把场景复制到内置根以外的临时夹具根, Reviewer 输出含其答案键文本时, `run` 结果带 `answer-key` 标记.

不在本 issue 内: 台账 1135 (答案键排除文本取自终态实例目录) 需要运行前快照, 实际还需先读到答案键才能写入, 且读取答案键文件本身会被路径标记报出, 待决定; 1140 (`homedir()` 与 `resolveInstallation`) 相对 `HOME` 时只会得到 "ARW is not installed" 的 blocked 结果, 无实际影响, 不改.

- 并入的版本号推进 (`release` Skill 第 1 节): `docs/CHANGELOG.md` 的 `Unreleased` 含新能力 (`reviewer-capability` 命令等), 相对上一个稳定版 `0.5.4` 应升 MINOR, 把根 `package.json` 的 `version` 从 `0.5.5` 改为 `0.6.0`, 运行 `node scripts/generate-install-arw.mjs`, 之后源码安装的 `-pre` 身份为 `0.6.0-pre`.

预计净增约 +3 行非测试代码 (版本号一行替换净 0).

## Acceptance criteria

- [x] 非 Claude 设置的 `spawn_agent` 与 `followup_task` 在 `caller.codexHome` 缺失或为空时被拒绝, 带相符 `codexHome` 时照常运行, Claude 设置不受影响; 有先失败后通过的定向测试, 既有测试按需补 `codexHome`.
- [x] `run` 对内置夹具根以外的场景也按该场景所在根检查答案键; 有先失败后通过的定向测试.
- [x] 根 `package.json` 的 `version` 为 `0.6.0`, `node scripts/generate-install-arw.mjs --check` 通过.
- [x] 完整测试与类型检查通过, 新增测试回调不超过 100 毫秒, 中英文变更日志有记录.

## Blocked by

- None - can start immediately

## Validation

- 定向测试 (先对旧代码失败, 后通过): `tests/background-agent/host.test.mjs` 新增 "a Codex run without a caller codexHome is refused while a Claude run needs none" (Codex 设置缺 `codexHome` 被拒绝, Claude 设置不报 codexHome 错误, 既有 "another CODEX_HOME" 用例的相符路径照常), 其余默认 caller 与 `claude-sessions.test.mjs` 的 caller 补 `codexHome`; `tests/reviewer-capability/run.test.mjs` 新增 "run checks the answer key of a scenario outside the built-in fixture root against its own root" (旧代码 `inspect-flags: 1`, 新代码 `2 (answer-key)`). 新增回调耗时: host 约 5 ms, run 约 145 ms (与同文件其他起假管理进程的用例同因, 已在用例旁注明).
- `pnpm typecheck` 通过; `pnpm test` 三次 1137 通过 0 失败, 用时 5.3, 6.4, 6.4 s (本机并行负载下).
- `check-workflow-distribution.mjs`, `project-claude-skills.mjs --check`, `generate-install-arw.mjs --check`, `arw text check`, `arw terms check --include .scratch/0179-codexhome-guard-and-run-fixtures/`, `git diff --check` 均退出 0.
- 版本号: 根 `package.json` 的 `version` 为 `0.6.0` (原 `0.5.5`); `node scripts/generate-install-arw.mjs` 运行后 `scripts/install-arw.mjs` 无变化, `node scripts/generate-install-arw.mjs --check` 通过; 重跑上述全套 (`pnpm test` 1137 通过, 5.1 s) 通过.
- 变更日志: `docs/CHANGELOG.md` 与 `docs/CHANGELOG.zh-CN.md` 的 Unreleased 各加一条.

```text
code: +1 lines (files: 3)
  lib/arw-background-agent-host.mjs +1
  lib/reviewer-capability-run.mjs 0
  package.json 0
documents: +368 characters (files: 2)
  docs/CHANGELOG.md +264
  docs/CHANGELOG.zh-CN.md +104
tests: +26 lines (files: 3)
  tests/background-agent/claude-sessions.test.mjs +1
  tests/background-agent/host.test.mjs +15
  tests/reviewer-capability/run.test.mjs +10
```

## Comments

- 来源: `ARW/daily-1129` 报告第 1 项, `oc-review/ledger.md` 1134, 1141 与 `triage/2026-11-28.jsonl`, `triage/2026-11-29.jsonl`. 1134 的风险限于不带 `codexHome` 的非本仓库客户端 (版本差异), 严重度按安全隔离守卫失效记中, 实际触发面窄.
