/** Mechanical counts for Effect Log records. They never interpret an item or judge whether it is valid. */

const DISPOSITION = /(?<=\s)(follow-up|not-fixed|arbitration)(?=\s|$)/u;

/** Reviewer report items: lines starting with `- ` (no indent); `No problems.` has none. @param {string} text */
export const countFindings = text => text.split('\n').filter(line => line.startsWith('- ')).length;

/**
 * Disposition ledger lines (`ledger:` after an optional `- `); the first of the three words follow-up, not-fixed and arbitration
 * on the line decides the category and a line with none of them is not counted.
 * @param {string[]} lines
 */
export const countDispositions = lines => {
    const counts = {'follow-up': 0, 'not-fixed': 0, arbitration: 0};
    for (const line of lines) {
        const ledger = line.startsWith('- ') ? line.slice(2) : line;
        if (!ledger.startsWith('ledger:')) continue;
        const [, category] = ledger.match(DISPOSITION) ?? [];
        if (category) counts[/** @type {'follow-up' | 'not-fixed' | 'arbitration'} */ (category)]++;
    }
    return counts;
};
