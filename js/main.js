/**
 * @file main.js
 * @description Renders "hello world" 100 times into the #output container.
 */

/** Number of "hello world" lines to render. */
const ITEM_COUNT = 100;

/**
 * Renders a set of paragraph elements into a container.
 * @param {HTMLElement} container - The DOM element to render into.
 * @param {number} count - Number of items to render.
 * @param {string} text - Text content for each item.
 */
function renderItems(container, count, text) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('p');
    p.textContent = text;
    container.appendChild(p);
  }
}

/* === Init === */

const output = document.getElementById('output');

if (!output) {
  Logger.error('#output element not found — cannot render.');
} else {
  Logger.log(`Rendering ${ITEM_COUNT} items...`);
  renderItems(output, ITEM_COUNT, 'hello world');
  Logger.log('Render complete.');
}
