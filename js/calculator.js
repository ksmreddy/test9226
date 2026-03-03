/**
 * Calculator - core logic for a simple calculator.
 *
 * Supports addition, subtraction, multiplication, division,
 * percentage, sign toggle, and decimal input.
 */
class Calculator {
  constructor() {
    this.reset();
  }

  /** Reset all state to initial values. */
  reset() {
    this.displayValue = '0';
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecondOperand = false;
  }

  /**
   * Append a digit (0-9) to the current display value.
   * @param {string} digit
   */
  inputDigit(digit) {
    if (this.waitingForSecondOperand) {
      this.displayValue = digit;
      this.waitingForSecondOperand = false;
    } else {
      this.displayValue =
        this.displayValue === '0' ? digit : this.displayValue + digit;
    }
  }

  /** Append a decimal point if one is not already present. */
  inputDecimal() {
    if (this.waitingForSecondOperand) {
      this.displayValue = '0.';
      this.waitingForSecondOperand = false;
      return;
    }
    if (!this.displayValue.includes('.')) {
      this.displayValue += '.';
    }
  }

  /** Toggle the sign of the current display value. */
  toggleSign() {
    if (this.displayValue === '0') return;
    this.displayValue = this.displayValue.startsWith('-')
      ? this.displayValue.slice(1)
      : '-' + this.displayValue;
  }

  /** Convert the current display value to a percentage (divide by 100). */
  inputPercent() {
    const value = parseFloat(this.displayValue);
    this.displayValue = String(value / 100);
  }

  /**
   * Handle an operator (+, -, *, /).
   * If there is already a pending operation, evaluate it first.
   * @param {string} nextOperator
   */
  handleOperator(nextOperator) {
    const inputValue = parseFloat(this.displayValue);

    if (this.operator && this.waitingForSecondOperand) {
      // Allow changing the operator before entering the second operand
      this.operator = nextOperator;
      return;
    }

    if (this.firstOperand === null && !isNaN(inputValue)) {
      this.firstOperand = inputValue;
    } else if (this.operator) {
      const result = Calculator.calculate(
        this.firstOperand,
        inputValue,
        this.operator
      );
      this.displayValue = Calculator.formatResult(result);
      this.firstOperand = result;
    }

    this.waitingForSecondOperand = true;
    this.operator = nextOperator;
  }

  /** Evaluate the pending operation and display the result. */
  handleEquals() {
    if (this.operator === null || this.waitingForSecondOperand) return;

    const inputValue = parseFloat(this.displayValue);
    const result = Calculator.calculate(
      this.firstOperand,
      inputValue,
      this.operator
    );

    this.displayValue = Calculator.formatResult(result);
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecondOperand = false;
  }

  /**
   * Perform an arithmetic operation.
   * @param {number} a
   * @param {number} b
   * @param {string} op - one of +, -, *, /
   * @returns {number}
   */
  static calculate(a, b, op) {
    switch (op) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '*':
        return a * b;
      case '/':
        return b === 0 ? NaN : a / b;
      default:
        return b;
    }
  }

  /**
   * Format a numeric result for display.
   * Caps decimal digits at 10 to avoid floating-point noise.
   * @param {number} value
   * @returns {string}
   */
  static formatResult(value) {
    if (isNaN(value) || !isFinite(value)) return 'Error';
    const rounded = parseFloat(value.toFixed(10));
    return String(rounded);
  }
}

// Export for Node.js tests while keeping browser compatibility
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Calculator;
}
