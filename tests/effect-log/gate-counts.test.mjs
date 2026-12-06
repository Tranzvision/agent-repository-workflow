import assert from 'node:assert/strict';
import test from 'node:test';

import {countDispositions, countFindings} from '../../lib/effect-log/gate-counts.mjs';

test('findings count only unindented "- " lines', () => {
    assert.equal(countFindings('No problems.'), 0);
    assert.equal(countFindings('- a\n  continued\n- b\n  - nested\n-c\n'), 2);
});

test('dispositions follow the first phrase on each ledger line', () => {
    assert.deepEqual(countDispositions([
        '- ledger: a.mjs:5 not-fixed wording',
        'ledger: spec 12 follow-up 0140',
        '- ledger: arbitration spec vs code',
        'ledger: not-fixed then follow-up',
        'not-fixed does not start with ledger',
        'ledger: see above',
        '台账: 记录不修 the old key is not read',
    ]), {'follow-up': 1, 'not-fixed': 2, arbitration: 1});
});
