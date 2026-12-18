import { spawn } from 'node:child_process';

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';
const pnpmCmd = isWin ? 'pnpm.cmd' : 'pnpm';

function launch(label, command, args, cwd) {
  const child = spawn(command, args, {
    cwd,
    stdio: 'inherit',
    shell: isWin
  });

  child.on('exit', (code) => {
    if (code !== 0 && code !== null) {
      console.error(`[${label}] exited with code ${code}`);
    }
  });

  return child;
}

console.log('Starting CultureVerse Backend (http://localhost:4000) and Frontend (http://localhost:5173)...');

const backend = launch('BACKEND', npmCmd, ['--prefix', 'server', 'run', 'dev'], process.cwd());
const frontend = launch('FRONTEND', pnpmCmd, ['dev'], process.cwd());

const shutdown = () => {
  backend.kill();
  frontend.kill();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
