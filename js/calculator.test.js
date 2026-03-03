/**
 * calculator.test.js - Unit tests for the Calculator class.
 * Run with: node js/calculator.test.js
 */
const assert = require('assert');
const Calculator = require('./calculator');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    failed++;
    console.error(`  FAIL  ${name}`);
    console.error(`        ${err.message}`);
  }
}

console.log('\nCalculator tests\n');

// ── Digit input ──────────────────────────────────────

test('initial display is 0', () => {
  const c = new Calculator();
  assert.strictEqual(c.displayValue, '0');
});

test('inputDigit replaces leading zero', () => {
  const c = new Calculator();
  c.inputDigit('5');
  assert.strictEqual(c.displayValue, '5');
});

test('inputDigit appends digits', () => {
  const c = new Calculator();
  c.inputDigit('1');
  c.inputDigit('2');
  c.inputDigit('3');
  assert.strictEqual(c.displayValue, '123');
});

// ── Decimal ──────────────────────────────────────────

test('inputDecimal adds decimal point', () => {
  const c = new Calculator();
  c.inputDigit('3');
  c.inputDecimal();
  c.inputDigit('1');
  assert.strictEqual(c.displayValue, '3.1');
});

test('inputDecimal does not add duplicate dot', () => {
  const c = new Calculator();
  c.inputDigit('3');
  c.inputDecimal();
  c.inputDecimal();
  assert.strictEqual(c.displayValue, '3.');
});

test('inputDecimal after operator starts with 0.', () => {
  const c = new Calculator();
  c.inputDigit('5');
  c.handleOperator('+');
  c.inputDecimal();
  assert.strictEqual(c.displayValue, '0.');
});

// ── Basic arithmetic ─────────────────────────────────

test('addition: 2 + 3 = 5', () => {
  const c = new Calculator();
  c.inputDigit('2');
  c.handleOperator('+');
  c.inputDigit('3');
  c.handleEquals();
  assert.strictEqual(c.displayValue, '5');
});

test('subtraction: 9 - 4 = 5', () => {
  const c = new Calculator();
  c.inputDigit('9');
  c.handleOperator('-');
  c.inputDigit('4');
  c.handleEquals();
  assert.strictEqual(c.displayValue, '5');
});

test('multiplication: 6 * 7 = 42', () => {
  const c = new Calculator();
  c.inputDigit('6');
  c.handleOperator('*');
  c.inputDigit('7');
  c.handleEquals();
  assert.strictEqual(c.displayValue, '42');
});

test('division: 8 / 2 = 4', () => {
  const c = new Calculator();
  c.inputDigit('8');
  c.handleOperator('/');
  c.inputDigit('2');
  c.handleEquals();
  assert.strictEqual(c.displayValue, '4');
});

test('division by zero shows Error', () => {
  const c = new Calculator();
  c.inputDigit('5');
  c.handleOperator('/');
  c.inputDigit('0');
  c.handleEquals();
  assert.strictEqual(c.displayValue, 'Error');
});

// ── Chained operations ───────────────────────────────

test('chained: 2 + 3 + 4 = 9', () => {
  const c = new Calculator();
  c.inputDigit('2');
  c.handleOperator('+');
  c.inputDigit('3');
  c.handleOperator('+');
  // At this point display should show intermediate result 5
  assert.strictEqual(c.displayValue, '5');
  c.inputDigit('4');
  c.handleEquals();
  assert.strictEqual(c.displayValue, '9');
});

// ── Operator change ──────────────────────────────────

test('changing operator before second operand', () => {
  const c = new Calculator();
  c.inputDigit('5');
  c.handleOperator('+');
  c.handleOperator('*');
  c.inputDigit('3');
  c.handleEquals();
  assert.strictEqual(c.displayValue, '15');
});

// ── Toggle sign ──────────────────────────────────────

test('toggleSign negates positive number', () => {
  const c = new Calculator();
  c.inputDigit('7');
  c.toggleSign();
  assert.strictEqual(c.displayValue, '-7');
});

test('toggleSign makes negative number positive', () => {
  const c = new Calculator();
  c.inputDigit('7');
  c.toggleSign();
  c.toggleSign();
  assert.strictEqual(c.displayValue, '7');
});

test('toggleSign does nothing on zero', () => {
  const c = new Calculator();
  c.toggleSign();
  assert.strictEqual(c.displayValue, '0');
});

// ── Percent ──────────────────────────────────────────

test('inputPercent: 50 -> 0.5', () => {
  const c = new Calculator();
  c.inputDigit('5');
  c.inputDigit('0');
  c.inputPercent();
  assert.strictEqual(c.displayValue, '0.5');
});

// ── Reset ────────────────────────────────────────────

test('reset clears everything', () => {
  const c = new Calculator();
  c.inputDigit('9');
  c.handleOperator('+');
  c.inputDigit('1');
  c.reset();
  assert.strictEqual(c.displayValue, '0');
  assert.strictEqual(c.firstOperand, null);
  assert.strictEqual(c.operator, null);
  assert.strictEqual(c.waitingForSecondOperand, false);
});

// ── Equals without operator ──────────────────────────

test('equals with no operator does nothing', () => {
  const c = new Calculator();
  c.inputDigit('5');
  c.handleEquals();
  assert.strictEqual(c.displayValue, '5');
});

// ── Static helpers ───────────────────────────────────

test('formatResult caps decimal places', () => {
  assert.strictEqual(Calculator.formatResult(0.1 + 0.2), '0.3');
});

test('formatResult returns Error for NaN', () => {
  assert.strictEqual(Calculator.formatResult(NaN), 'Error');
});

// ── Summary ──────────────────────────────────────────
console.log(`\nResults: ${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
