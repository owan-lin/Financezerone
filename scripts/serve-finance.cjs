// Independent local runner. Bound restart attempts avoid a loop on port conflicts.
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const root = path.resolve(__dirname, '..');
fs.mkdirSync(path.join(root, 'output'), { recursive: true });
const logPath = path.join(root, 'output', 'finance-service.log');
const log = message => fs.appendFileSync(logPath, `[${new Date().toISOString()}] ${message}\n`);
let attempts = [];
function start() {
  attempts = attempts.filter(time => Date.now() - time < 60000);
  if (attempts.length >= 5) {
    log('Stopped after 5 starts in one minute. Check errors and port 4173.');
    process.exitCode = 1;
    return;
  }
  attempts.push(Date.now());
  const output = fs.openSync(logPath, 'a');
  let child;
  try {
    child = spawn(process.execPath, [path.join(root, 'server.js')], {
      cwd: root, windowsHide: true, stdio: ['ignore', output, output],
      env: { ...process.env, PORT: '4173' }
    });
  } finally { fs.closeSync(output); }
  log(`Runner PID ${process.pid}; server PID ${child.pid ?? 'pending'}`);
  child.on('error', error => log(`Launch error: ${error.message}`));
  child.on('exit', (code, signal) => {
    log(`Server exited: code=${code}, signal=${signal}; retry in 2 seconds`);
    setTimeout(start, 2000);
  });
}
start();
