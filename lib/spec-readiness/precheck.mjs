import {findUnfencedLineIndexes} from '../arw-common/issue-documents.mjs';
import {createScopedFilesystem} from '../common/filesystem.mjs';
import {countLines} from '../common/text-policy.mjs';
import {wordingPattern} from '../common/wording.mjs';

const LINE_REFERENCE = /((?:[\w.-]+\/)*[\w.-]+\.[A-Za-z]+):(\d+)(?:-(\d+))?/gu;
const NEW_PATH = wordingPattern('newPath');
const POST_COMMIT = new RegExp(`Commit Audit|${wordingPattern('postCommit').source}`, 'iu');
const OBSERVATION = new RegExp(`${wordingPattern('observation').source}|\``, 'iu');
const PATH_SPAN = /`((?:[\w.-]+\/)+[\w.-]+\.[A-Za-z]+)`/gu;

/**
 * Spec Readiness `prepare` 的机械预检: 只返回供 Main Agent 启动 Reviewer 前自查的警告, 不阻断.
 * @param {{repositoryRoot: string, subject: {content: string, filePath: string}, texts: {filePath: string, content: string}[]}} input
 * @returns {Promise<string[]>}
 */
export const precheckSpecReadiness = async ({repositoryRoot, subject, texts}) => {
    const created = await createScopedFilesystem({root: repositoryRoot});
    if (created.status !== 'succeeded') throw new Error('The Repository filesystem could not be opened.');
    const {scopedFilesystem} = created;
    const mayExist = async (/** @type {string} */ path) => {
        // 仓库不支持符号链接, 经链接的路径无法判定, 按存在处理, 与行数检查跳过非成功结果一致; 以普通文件为父级的路径一定不存在.
        const inspected = await scopedFilesystem.inspect({path});
        if (inspected.status === 'succeeded') return inspected.entry.kind !== 'missing';
        return inspected.diagnostics[0].code !== 'filesystem-parent-invalid';
    };
    /** @type {string[]} */
    const warnings = [];
    for (const {filePath, content} of [subject, ...texts]) {
        const lines = content.split('\n');
        const prose = findUnfencedLineIndexes(lines, () => true).map(index => lines[index]);
        for (const textLine of prose) {
            for (const [reference, path, first, last] of textLine.matchAll(LINE_REFERENCE)) {
                const read = await scopedFilesystem.readText({allowLossyDecoding: true, path});
                if (read.status === 'succeeded' && Math.max(Number(first), Number(last ?? first)) > countLines(read.text)) {
                    warnings.push(`warning: ${filePath}: ${reference} is beyond the end of that file.`);
                }
            }
        }
        for (const textLine of prose.filter(line => !NEW_PATH.test(line))) {
            for (const [, path] of textLine.matchAll(PATH_SPAN)) {
                if (!await mayExist(path) && await mayExist(path.split('/')[0])) warnings.push(`warning: ${filePath}: ${path} does not exist.`);
            }
        }
    }
    const contentLines = subject.content.split('\n');
    const [criteriaStart] = findUnfencedLineIndexes(contentLines, line => line === '## Acceptance criteria');
    const criteriaEnd = criteriaStart === undefined ? -1 : findUnfencedLineIndexes(contentLines, line => line.startsWith('## '), criteriaStart + 1)[0] ?? contentLines.length;
    const criteria = criteriaStart === undefined ? '' : contentLines.slice(criteriaStart + 1, criteriaEnd).join('\n');
    for (const item of criteria.split(/^(?=- \[[ xX]\])/mu).filter(part => part.startsWith('- ['))) {
        if (POST_COMMIT.test(item)) warnings.push(`warning: ${subject.filePath}: acceptance item depends on a post-commit fact or on the result of another review; move it to the expected validation: ${item.split('\n')[0].slice(0, 40)}`);
        if (!OBSERVATION.test(item)) warnings.push(`warning: ${subject.filePath}: acceptance item has no way to observe it: ${item.split('\n')[0].slice(0, 40)}`);
    }
    return warnings;
};
