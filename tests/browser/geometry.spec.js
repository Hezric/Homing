import { test as base, expect } from '@playwright/test';
import { geometryChecks, materialChecks } from 'linen-ui/tooling/flyout-geometry.mjs';
import { mockState } from '../../src/state.js';

const test = base.extend({
  page: async ({ page }, use) => {
    await page.addInitScript(() => {
      const realSetInterval = window.setInterval.bind(window);
      window.setInterval = (fn, ms, ...args) => realSetInterval(fn, ms === 1000 ? 15 : ms, ...args);
    });
    await use(page);
  },
});

const fastExpect = Object.assign((...args) => expect(...args), expect, {
  poll: (fn, opts) => expect.poll(fn, { intervals: [15, 25, 50, 100], ...opts }),
});

geometryChecks(test, fastExpect, { ...mockState(), language: 'en' });

materialChecks(test, fastExpect, { ...mockState(), language: 'en' });
