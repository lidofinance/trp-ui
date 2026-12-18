import { readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

const envFile = process.argv[2];
if (envFile) {
  Object.assign(process.env, parseEnv(readFileSync(envFile, 'utf8')));
}

process.env.NODE_ENV = 'production';
process.env.RUN_STARTUP_CHECKS = 'true';

await import('next-logger');
await import('../server.mjs');
