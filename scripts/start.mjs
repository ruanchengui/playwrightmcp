import { spawn } from 'node:child_process';

const host = process.env.MCP_HOST || '0.0.0.0';
const port = process.env.MCP_PORT || '18931';
const allowedHosts = process.env.MCP_ALLOWED_HOSTS || '*';
const browser = process.env.MCP_BROWSER || 'chromium';
const headlessEnv = process.env.MCP_HEADLESS ?? '1';
const headless = headlessEnv !== '0' && headlessEnv !== 'false';
const isolatedEnv = process.env.MCP_ISOLATED ?? '0';
const isolated = isolatedEnv !== '0' && isolatedEnv !== 'false';

const args = ['@playwright/mcp', '--host', host, '--port', port, '--browser', browser, '--allowed-hosts', allowedHosts];
if (headless) args.push('--headless');
if (isolated) args.push('--isolated');

console.log(`[mcp] starting: host=${host}, port=${port}, browser=${browser}, headless=${headless}, isolated=${isolated}, allowedHosts=${allowedHosts}`);

const child = spawn('npx', args, { stdio: 'inherit', shell: false });
child.on('exit', (code) => process.exit(code ?? 0));
child.on('error', (err) => {
  console.error('[mcp] failed to start', err);
  process.exit(1);
});