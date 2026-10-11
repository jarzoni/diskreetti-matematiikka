import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateStats,
  checkAnswer,
  convertBase,
  decodeTwosComplement,
  normalizeSet,
  setOperation,
  solveLinear,
  solveQuadratic,
  toFloat32Bits,
  toOnesComplement,
  toSignMagnitude,
  toTwosComplement,
  toUnsignedBits,
  truthValue
} from '../js/quiz-engine.js';

test('numeric answers accept Finnish decimal comma', () => {
  assert.equal(checkAnswer({ type: 'numeric', correct: 2.5 }, '2,5'), true);
  assert.equal(checkAnswer({ type: 'numeric', correct: 2.5 }, '2.4'), false);
});

test('bit-string answers accept visual grouping spaces and underscores', () => {
  assert.equal(checkAnswer({ type: 'text', correct: '11010011' }, '1101 0011'), true);
  assert.equal(checkAnswer({ type: 'text', correct: '11010011' }, '1101_0011'), true);
});

test('set answers ignore order, braces and duplicates', () => {
  assert.deepEqual(normalizeSet('{ 3, 1, 2, 2 }'), ['1', '2', '3']);
  assert.equal(checkAnswer({ type: 'set', correct: ['1', '2', '3'] }, '{3, 1, 2}'), true);
  assert.equal(checkAnswer({ type: 'set', correct: [] }, '∅'), true);
});

test('linear solver handles one, none and infinitely many solutions', () => {
  assert.deepEqual(solveLinear(2, 3, 11), { kind: 'one', x: 4 });
  assert.deepEqual(solveLinear(0, 3, 4), { kind: 'none' });
  assert.deepEqual(solveLinear(0, 3, 3), { kind: 'infinite' });
});

test('quadratic solver uses the discriminant correctly', () => {
  assert.deepEqual(solveQuadratic(1, -5, 6), { kind: 'two', discriminant: 1, roots: [2, 3] });
  assert.deepEqual(solveQuadratic(1, 2, 1), { kind: 'one', discriminant: 0, roots: [-1] });
  assert.equal(solveQuadratic(1, 0, 1).kind, 'none-real');
});

test('base conversion validates digits and converts between bases', () => {
  assert.equal(convertBase('1010', 2, 10), '10');
  assert.equal(convertBase('2A', 16, 2), '101010');
  assert.equal(convertBase('10.011', 2, 10), '2.375');
  assert.equal(convertBase('0,6875', 10, 2), '0.1011');
  assert.equal(convertBase('0.1', 10, 2, 12), '0.000110011001…');
  assert.equal(convertBase('102', 2, 10), null);
});

test('eight-bit integer encodings follow their representable ranges', () => {
  assert.equal(toUnsignedBits(255), '11111111');
  assert.equal(toUnsignedBits(256), null);
  assert.equal(toSignMagnitude(-45), '10101101');
  assert.equal(toOnesComplement(-45), '11010010');
  assert.equal(toTwosComplement(-45), '11010011');
  assert.equal(toTwosComplement(-128), '10000000');
  assert.equal(toTwosComplement(128), null);
  assert.equal(decodeTwosComplement('1100 1111'), -49);
});

test('IEEE 754 single precision is separated into sign, exponent and mantissa', () => {
  const encoded = toFloat32Bits(1.5);
  assert.equal(encoded.sign, '0');
  assert.equal(encoded.exponent, '01111111');
  assert.equal(encoded.mantissa, '10000000000000000000000');
  assert.equal(encoded.storedValue, 1.5);
});

test('set operations return expected values', () => {
  assert.deepEqual(setOperation([1, 2, 3], [3, 4], 'union'), [1, 2, 3, 4]);
  assert.deepEqual(setOperation([1, 2, 3], [3, 4], 'intersection'), [3]);
  assert.deepEqual(setOperation([1, 2, 3], [3, 4], 'differenceAB'), [1, 2]);
});

test('implication is false only when premise is true and conclusion false', () => {
  assert.equal(truthValue(true, false, 'implication'), false);
  assert.equal(truthValue(false, false, 'implication'), true);
  assert.equal(truthValue(true, true, 'implication'), true);
});

test('statistics calculator returns central measures and frequencies', () => {
  const stats = calculateStats([1, 2, 2, 5]);
  assert.equal(stats.mean, 2.5);
  assert.equal(stats.median, 2);
  assert.deepEqual(stats.modes, [2]);
  assert.equal(stats.frequencies.get(2), 2);
});
