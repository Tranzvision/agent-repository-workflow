import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import test from 'node:test';

// Spec approximation: CJK characters about 1.3 per token, other characters about 4 per token.
const CJK_CHARS_PER_TOKEN = 1.3;
const OTHER_CHARS_PER_TOKEN = 4;
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu;
const estimateTokens = (/** @type {string} */ text) => {
    const cjk = (text.match(CJK) ?? []).length;
    const other = [...text].length - cjk;
    return Math.ceil(cjk / CJK_CHARS_PER_TOKEN + other / OTHER_CHARS_PER_TOKEN);
};

test('English text is estimated at about 4 characters per token', () => {
    assert.equal(estimateTokens('abcd'.repeat(250)), 250);
});

test('CJK text is estimated at about 1.3 characters per token', () => {
    assert.equal(estimateTokens('中'.repeat(130)), 100);
});
const ALWAYS_ON_TOKEN_LIMIT = 8000;
// The entry file plus every file it requires reading unconditionally.
const ALWAYS_ON_FILES = ['AGENTS.md'];

const read = (/** @type {string} */ path) => {
    const url = new URL(`../${path}`, import.meta.url);
    // During the Claude Code migration the entry file is temporarily renamed to AGENTS.md.bak.
    const migrationUrl = new URL(`../${path}.bak`, import.meta.url);
    return readFileSync(existsSync(url) ? url : migrationUrl, 'utf8');
};

test('always-on rules stay within the token budget', () => {
    const tokens = ALWAYS_ON_FILES.reduce((total, path) => total + estimateTokens(read(path)), 0);
    assert.ok(tokens <= ALWAYS_ON_TOKEN_LIMIT, `always-on rules are about ${tokens} tokens, limit ${ALWAYS_ON_TOKEN_LIMIT}.`);
});

const DAILY_FLOW_TOKEN_LIMIT = 40000;
// Heaviest daily flow: always-on rules, the implement-to-commit Skills and every document they require the Main Agent to read.
// `docs/agents/reviewer.md` is handed to Reviewers as content, not read by the Main Agent.
const DAILY_FLOW_FILES = [
    ...ALWAYS_ON_FILES,
    ...['implement', 'spec-readiness', 'validation', 'issue-tracking', 'reviewer-launch', 'commit', 'code-review']
        .map(name => `.agents/skills/${name}/SKILL.md`),
    '.agents/skills/code-review/result-reuse.md',
    ...['agent-writes', 'subagent-allocation', 'subagent-findings', 'writing', 'environment'].map(name => `docs/agents/${name}.md`),
];

test('heaviest daily flow stays within the token budget', () => {
    const tokens = DAILY_FLOW_FILES.reduce((total, path) => total + estimateTokens(read(path)), 0);
    assert.ok(tokens <= DAILY_FLOW_TOKEN_LIMIT, `daily flow is about ${tokens} tokens, limit ${DAILY_FLOW_TOKEN_LIMIT}.`);
});
