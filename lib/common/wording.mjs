/**
 * Language tables for the few mechanical checks that read free human wording (Spec Readiness precheck, the
 * Reviewer capability hedge flag). Each language adds its own phrases to the same keys; the checks never branch on
 * the language of the text and never read a phrase as a key.
 */
const WORDING = /** @type {const} */ ({
    en: {
        hedges: ['maybe', 'perhaps', 'possibly', 'probably', 'unsure', 'not sure', 'uncertain', 'unclear', 'hard to (?:say|tell|decide)', 'borderline', 'might', 'seems?', 'arguabl[ey]'],
        newPath: ['new', 'newly', 'creates?', 'created', 'adds?', 'added'],
        postCommit: [
            'commit (?:hash|number|id)', 'committed', 'pushed', 'pushing', 'after (?:the )?commit',
            '(?:review|audit|Spec Readiness|Code Standards|Reviewer)\\s*(?:results? (?:is|are)|has|have|all)?\\s*(?:passes|passed|pass|clean|no problems)',
        ],
        observation: ['observe', 'observation'],
    },
    'zh-CN': {
        hedges: ['可能', '似乎', '不确定', '难以', '无法确定', '或许', '勉强', '边界', '倾向', '存疑', '不太', '未必', '大概'],
        newPath: ['新建', '新增', '创建'],
        postCommit: ['提交号', '提交本身', '提交后', '已提交', '推送', '(?:审核|审查|Spec Readiness|Code Standards|Reviewer)\\s*(?:结果为|已|全部)?\\s*(?:通过|无问题)'],
        observation: ['观察'],
    },
});

/**
 * One case-insensitive regular expression over the phrases of every language for a key; a word of a Latin-script
 * language matches only as a whole word.
 * @param {keyof typeof WORDING.en} key
 */
export const wordingPattern = key => new RegExp(Object.entries(WORDING).flatMap(([language, table]) => table[key].map(phrase => language === 'en' ? `\\b${phrase}\\b` : phrase)).join('|'), 'iu');
