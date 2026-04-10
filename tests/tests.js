/**
 * @file tests.js
 * @description Unit tests for the Hello World app.
 *
 * Runs automatically when tests/index.html is opened in a browser.
 * Results are displayed on the page and logged to the console.
 */

/* === Test Runner === */

const TestRunner = (() => {

  const results = [];

  /**
   * Registers and immediately runs a single test.
   * @param {string} description - Human-readable test name.
   * @param {Function} fn - Test function; throw or return false to fail.
   */
  function test(description, fn) {
    try {
      const result = fn();
      const passed = result !== false;
      results.push({ description, passed, error: null });
    } catch (err) {
      results.push({ description, passed: false, error: err.message });
    }
  }

  /**
   * Renders all test results into the #results element on the page.
   */
  function render() {
    const container = document.getElementById('results');
    const passed = results.filter(r => r.passed).length;
    const total  = results.length;

    container.innerHTML = `
      <h2>Results: ${passed} / ${total} passed</h2>
      <ul>
        ${results.map(r => `
          <li class="${r.passed ? 'pass' : 'fail'}">
            ${r.passed ? '✓' : '✗'} ${r.description}
            ${r.error ? `<span class="error"> — ${r.error}</span>` : ''}
          </li>
        `).join('')}
      </ul>
    `;

    console.log(`[Tests] ${passed}/${total} passed`);
    if (passed < total) {
      Logger.error(`Test suite failed: ${total - passed} test(s) did not pass.`);
    } else {
      Logger.log('All tests passed.');
    }
  }

  return { test, render };

})();

/* === Assertions === */

/**
 * Asserts that two values are strictly equal.
 * @param {*} actual
 * @param {*} expected
 * @param {string} [label]
 */
function assertEqual(actual, expected, label = '') {
  if (actual !== expected) {
    throw new Error(`${label} Expected "${expected}", got "${actual}"`);
  }
}

/**
 * Asserts that a value is truthy.
 * @param {*} value
 * @param {string} [label]
 */
function assertTrue(value, label = '') {
  if (!value) {
    throw new Error(`${label} Expected truthy value, got "${value}"`);
  }
}

/* === Tests === */

TestRunner.test('Output container exists in the DOM', () => {
  assertTrue(document.getElementById('output') !== null, '#output');
});

TestRunner.test('Output contains exactly 100 items', () => {
  const items = document.getElementById('output').querySelectorAll('p');
  assertEqual(items.length, 100, 'item count:');
});

TestRunner.test('Each item contains the text "hello world"', () => {
  const items = document.getElementById('output').querySelectorAll('p');
  items.forEach((el, i) => {
    if (el.textContent !== 'hello world') {
      throw new Error(`Item ${i} has unexpected text: "${el.textContent}"`);
    }
  });
});

TestRunner.test('Logger.log does not throw', () => {
  Logger.log('test log message');
});

TestRunner.test('Logger.warn does not throw', () => {
  Logger.warn('test warn message');
});

/* === Run === */
TestRunner.render();
