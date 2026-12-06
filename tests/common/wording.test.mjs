import assert from 'node:assert/strict';
import test from 'node:test';

import {wordingPattern} from '../../lib/common/wording.mjs';

test('hedge phrases match in English and Chinese, English only as whole words', () => {
    const hedges = wordingPattern('hedges');
    assert.equal(hedges.test('Perhaps the evidence is thin'), true);
    assert.equal(hedges.test('可能不成立'), true);
    assert.equal(hedges.test('the evidence is thin'), false);
    assert.equal(hedges.test('a seamless result'), false);
});
