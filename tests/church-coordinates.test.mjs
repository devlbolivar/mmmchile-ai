import test from 'node:test';
import assert from 'node:assert/strict';
import { hasValidCoordinates, sortByDistance } from '../src/lib/utils/geolocation.ts';

test('accepts valid points, zero and geographic boundaries', () => {
    for (const [latitude, longitude] of [[-33.4, -70.7], [0, 0], [90, 180], [-90, -180]]) {
        assert.equal(hasValidCoordinates({ latitude, longitude }), true);
    }
});

test('rejects malformed, missing and out-of-range values on either axis', () => {
    for (const value of [undefined, null, '', '12', false, NaN, Infinity, -Infinity, {}, []]) {
        assert.equal(hasValidCoordinates({ latitude: value, longitude: 0 }), false);
        assert.equal(hasValidCoordinates({ latitude: 0, longitude: value }), false);
    }
    for (const sign of [-1, 1]) {
        assert.equal(hasValidCoordinates({ latitude: sign * 90.01, longitude: 0 }), false);
        assert.equal(hasValidCoordinates({ latitude: 0, longitude: sign * 180.01 }), false);
    }
});

test('keeps churches with invalid points in the list after valid locations', () => {
    const origin = { latitude: -33.4, longitude: -70.7 };
    const result = sortByDistance([{ ...origin, longitude: 999 }, origin], origin);
    assert.deepEqual(result.map(item => item.distance), [0, Infinity]);
});
