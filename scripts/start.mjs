import { spawn } from 'node:child_process';

const port = process.env.MCP_PORT || '8931';
const browser = process.env.MCP_BROWSER || 'chromium';
const headlessEnv = process.env.MCP_HEADLESS ?? '1';
const headless = headlessEnv !== '0' && headlessEnv !== 'false';

const args = ['@playwright/mcp', '--port', port, '--browser', browser];
if (headless) args.push('--headless');

console.log(`[mcp] starting: port=${port}, browser=${browser}, headless=${headless}`);

const child = spawn('npx', args, { stdio: 'inherit', shell: false });
child.on('exit', (code) => process.exit(code ?? 0));
child.on('error', (err) => {
  console.error('[mcp] failed to start', err);
  process.exit(1);
});