import type { Stream } from 'node:stream';
import { spawn } from 'node:child_process';

export const runProcess = async (command: string, params: string[], input?: Stream) => {
  return new Promise<string>((resolve, reject) => {
    const child = spawn(command, params, { windowsHide: true });
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');

    let stdout = '';
    let stderr = '';

    child.on('error', reject);

    child.stdout.on('data', (chunk: string) => {
      stdout += chunk;
    });

    child.stderr.on('data', (chunk: string) => {
      stderr += chunk;
    });

    child.on('close', (code, signal) => {
      if (code === 0) resolve(stdout);
      else reject(new Error(`${command} failed (${(code ?? signal ?? 'unknown').toString()}): ${stderr.trim()}`));
    });

    if (!input) return;

    input.on('error', reject);
    // The process may stop reading before the stream ends, in that case its exit code decides the outcome.
    child.stdin.on('error', (error: NodeJS.ErrnoException) => {
      if (error.code !== 'EPIPE') reject(error);
    });
    input.pipe(child.stdin);
  });
};
