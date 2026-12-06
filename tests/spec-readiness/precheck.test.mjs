import assert from 'node:assert/strict';
import {mkdir, symlink, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import test from 'node:test';

import {createTemporaryDirectory} from '../helpers/cleanup.mjs';
import {precheckSpecReadiness} from '../../lib/spec-readiness/precheck.mjs';

const subjectOf = (/** @type {string} */ build, /** @type {string} */ criteria) => `## What to build\n\n${build}\n\n## Acceptance criteria\n\n${criteria}\n`;

test('precheck warns about out-of-range references, missing paths and criteria without observation, and skips new files', async t => {
    const root = await createTemporaryDirectory(t, 'precheck-');
    await mkdir(join(root, 'lib'));
    await symlink(join(root, 'lib'), join(root, 'linked'));
    await writeFile(join(root, 'lib', 'present.mjs'), 'one\ntwo\n');
    await writeFile(join(root, 'lib', 'bare.mjs'), 'one\ntwo');
    const subject = subjectOf(
        '见 `lib/present.mjs:9` 与 lib/present.mjs:2 与 lib/bare.mjs:2.\n改 `lib/gone.mjs`.\n新增 `lib/fresh.mjs`.\n读 `elsewhere/none.md`. 经链接 `linked/gone.mjs`. 文件作父级 `lib/present.mjs/gone.md`.',
        '- [ ] 行为正确.\n- [ ] 命令 `pnpm test` 通过.\n- [ ] 观察: 输出含 ok.',
    );
    const warnings = await precheckSpecReadiness({repositoryRoot: root, subject: {content: subject, filePath: 'issue.md'}, texts: [{filePath: 'spec', content: 'spec 引用 lib/present.mjs:3'}]});
    assert.deepEqual(warnings, [
        'warning: issue.md: lib/present.mjs:9 is beyond the end of that file.',
        'warning: issue.md: lib/gone.mjs does not exist.',
        'warning: issue.md: lib/present.mjs/gone.md does not exist.',
        'warning: spec: lib/present.mjs:3 is beyond the end of that file.',
        'warning: issue.md: acceptance item has no way to observe it: - [ ] 行为正确.',
    ]);
});

test('precheck reads acceptance criteria only up to the next section', async t => {
    const root = await createTemporaryDirectory(t, 'precheck-');
    const warnings = (/** @type {string} */ after) => precheckSpecReadiness({repositoryRoot: root, subject: {content: `${subjectOf('做事.', '- [ ] 行为正确.')}\n${after}`, filePath: 'issue.md'}, texts: []});
    const expected = ['warning: issue.md: acceptance item has no way to observe it: - [ ] 行为正确.'];
    assert.deepEqual(await warnings('## Comments\n\n- [ ] 评论条目没有观察方式.\n'), expected);
    assert.deepEqual(await warnings('## Comments\n\n见 `lib/x.mjs`.\n'), expected);
});

test('precheck keeps reading acceptance criteria past a second-level heading inside a fence', async t => {
    const root = await createTemporaryDirectory(t, 'precheck-');
    const criteria = '- [ ] 第一项正确.\n\n~~~\n## 示例标题\n~~~\n\n- [ ] 第二项正确.';
    assert.deepEqual(await precheckSpecReadiness({repositoryRoot: root, subject: {content: subjectOf('做事.', criteria), filePath: 'issue.md'}, texts: []}), [
        'warning: issue.md: acceptance item has no way to observe it: - [ ] 第一项正确.',
        'warning: issue.md: acceptance item has no way to observe it: - [ ] 第二项正确.',
    ]);
});

test('precheck warns about criteria conditioned on post-commit facts or other reviews', async t => {
    const root = await createTemporaryDirectory(t, 'precheck-');
    const criteria = '- [ ] 观察: Commit Audit 通过.\n- [ ] 观察: 提交号已记录.\n- [ ] 观察: Spec Readiness 通过.\n- [ ] 观察: 审核结果为通过.\n- [ ] 观察: 审核全部通过.\n- [ ] 观察: Spec Readiness 已通过.\n- [ ] 观察: 输出含 ok.\n- [ ] Observe: output has ok.\n- [ ] Observe: commit hash.\n- [ ] Observe: Spec Readiness passed.\n- [ ] 观察: Reviewer 角色文档检查通过.\n- [ ] 观察: 审核脚本输出通过.';
    assert.deepEqual(await precheckSpecReadiness({repositoryRoot: root, subject: {content: subjectOf('做事.', criteria), filePath: 'issue.md'}, texts: []}), [
        'warning: issue.md: acceptance item depends on a post-commit fact or on the result of another review; move it to the expected validation: - [ ] 观察: Commit Audit 通过.',
        'warning: issue.md: acceptance item depends on a post-commit fact or on the result of another review; move it to the expected validation: - [ ] 观察: 提交号已记录.',
        'warning: issue.md: acceptance item depends on a post-commit fact or on the result of another review; move it to the expected validation: - [ ] 观察: Spec Readiness 通过.',
        'warning: issue.md: acceptance item depends on a post-commit fact or on the result of another review; move it to the expected validation: - [ ] 观察: 审核结果为通过.',
        'warning: issue.md: acceptance item depends on a post-commit fact or on the result of another review; move it to the expected validation: - [ ] 观察: 审核全部通过.',
        'warning: issue.md: acceptance item depends on a post-commit fact or on the result of another review; move it to the expected validation: - [ ] 观察: Spec Readiness 已通过.',
        'warning: issue.md: acceptance item depends on a post-commit fact or on the result of another review; move it to the expected validation: - [ ] Observe: commit hash.',
        'warning: issue.md: acceptance item depends on a post-commit fact or on the result of another review; move it to the expected validation: - [ ] Observe: Spec Readiness passed.',
    ]);
});

test('precheck stays silent for a clean subject', async t => {
    const root = await createTemporaryDirectory(t, 'precheck-');
    assert.deepEqual(await precheckSpecReadiness({repositoryRoot: root, subject: {content: subjectOf('做事.', '- [ ] 观察: 通过.'), filePath: 'issue.md'}, texts: []}), []);
});

test('precheck checks range endpoints and empty files while ignoring fenced examples', async t => {
    const root = await createTemporaryDirectory(t, 'precheck-');
    await mkdir(join(root, 'lib'));
    await writeFile(join(root, 'lib', 'present.mjs'), 'one\ntwo\n');
    await writeFile(join(root, 'lib', 'empty.mjs'), '');
    const content = subjectOf(
        '见 lib/present.mjs:1-2, lib/present.mjs:2-4 和 lib/empty.mjs:1.\n\n~~~\nlib/present.mjs:99 和 `lib/example.mjs`.\n~~~',
        '- [ ] 观察: 仅报告正文的越界引用.',
    );
    assert.deepEqual(await precheckSpecReadiness({repositoryRoot: root, subject: {content, filePath: 'issue.md'}, texts: []}), [
        'warning: issue.md: lib/present.mjs:2-4 is beyond the end of that file.',
        'warning: issue.md: lib/empty.mjs:1 is beyond the end of that file.',
    ]);
});

test('precheck ignores fenced acceptance headings and criteria after the next section', async t => {
    const root = await createTemporaryDirectory(t, 'precheck-');
    const subject = subjectOf('~~~\n## Acceptance criteria\n- [ ] 观察: Commit Audit 通过.\n~~~', '- [ ] 观察: 输出含 ok.')
        + '\n## Comments\n- [ ] 观察: 提交号已记录.\n';
    assert.deepEqual(await precheckSpecReadiness({repositoryRoot: root, subject: {content: subject, filePath: 'issue.md'}, texts: []}), []);
});
