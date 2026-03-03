# Calculator

A simple calculator web app built with vanilla HTML, CSS, and JavaScript.

## Features

- Basic arithmetic: addition, subtraction, multiplication, division
- Chained operations (e.g. 2 + 3 + 4)
- Decimal input
- Sign toggle (+/-)
- Percentage
- Clear / reset
- Division-by-zero handling

## Usage

Open `index.html` in any modern browser.

## Running tests

```bash
node js/calculator.test.js
```

## Project structure

```
index.html              Main page
css/style.css           Styling
js/calculator.js        Calculator logic (Calculator class)
js/app.js               DOM wiring
js/calculator.test.js   Unit tests (Node.js assert)
```
