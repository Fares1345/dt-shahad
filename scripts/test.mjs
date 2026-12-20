import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Let jsdom supply isolated Storage instances even on Node versions that expose
// native Web Storage. The option must reach Vitest's worker processes as well.
const nodeOptions = [process.env.NODE_OPTIONS, '--no-experimental-webstorage'].filter(Boolean).join(' ');
const vitest = fileURLToPath(new URL('../node_modules/vitest/vitest.mjs', import.meta.url));
const { status } = spawnSync(process.execPath, [vitest, ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: { ...process.env, NODE_OPTIONS: nodeOptions },
});
process.exitCode = status ?? 1;
