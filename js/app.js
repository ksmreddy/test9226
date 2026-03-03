/**
 * app.js - Wire the Calculator class to the DOM.
 */
(function () {
  const calc = new Calculator();
  const display = document.getElementById('display');
  const keys = document.querySelector('.calculator__keys');

  function updateDisplay() {
    display.textContent = calc.displayValue;
  }

  keys.addEventListener('click', function (e) {
    const btn = e.target.closest('.calculator__key');
    if (!btn) return;

    const action = btn.dataset.action;
    const value = btn.dataset.value;

    switch (action) {
      case 'digit':
        calc.inputDigit(value);
        break;
      case 'decimal':
        calc.inputDecimal();
        break;
      case 'operator':
        calc.handleOperator(value);
        break;
      case 'equals':
        calc.handleEquals();
        break;
      case 'clear':
        calc.reset();
        break;
      case 'toggle-sign':
        calc.toggleSign();
        break;
      case 'percent':
        calc.inputPercent();
        break;
    }

    updateDisplay();
  });
})();
