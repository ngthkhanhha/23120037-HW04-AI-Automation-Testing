import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const specs = ['tests/fr02-login.spec.js', 'tests/fr08-checkout.spec.js', 'tests/fr14-categories.spec.js'];
const browsers = ['chromium', 'chrome', 'edge'];
let failed = false;
for (const spec of specs) {
  for (const browser of browsers) {
    const label = `${spec.split('/').at(-1).replace('.spec.js', '')}-${browser}`;
    mkdirSync(resolve('playwright-report', label), { recursive: true });
    console.log(`\n=== ${label} ===`);
    const result = spawnSync('npx', ['playwright', 'test', spec, `--project=${browser}`], {
      stdio: 'inherit', shell: process.platform === 'win32',
      env: { ...process.env, RUN_LABEL: label, RUN_TIMESTAMP: new Date().toISOString() }
    });
    if (result.status !== 0) failed = true;
  }
}
process.exitCode = failed ? 1 : 0;
