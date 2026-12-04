import { cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

export interface WorkspaceAgent {
  /** Locale file name (for example `index.zh-CN.json`) to the translated fields it holds */
  locales?: Record<string, object>;
  /** Content of `src/<id>.json` */
  source: object;
}

export interface CommandResult {
  exitCode: number;
  output: string;
}

/**
 * Build a throwaway copy of the repository tooling around a given set of agents,
 * so the real commands in scripts/commands can be run end to end without
 * touching the checked-in src, locales or public directories.
 */
export const createWorkspace = (agents: Record<string, WorkspaceAgent>) => {
  const dir = mkdtempSync(join(tmpdir(), 'defi-agents-'));

  cpSync(resolve(repoRoot, 'scripts'), join(dir, 'scripts'), {
    filter: (source) => !source.includes('__tests__'),
    recursive: true,
  });
  for (const file of ['.i18nrc.js', 'meta.json', 'package.json', 'tsconfig.json']) {
    cpSync(resolve(repoRoot, file), join(dir, file));
  }
  symlinkSync(resolve(repoRoot, 'node_modules'), join(dir, 'node_modules'), 'dir');

  mkdirSync(join(dir, 'src'));
  mkdirSync(join(dir, 'locales'));
  for (const [id, { source, locales }] of Object.entries(agents)) {
    writeFileSync(join(dir, 'src', `${id}.json`), JSON.stringify(source, null, 2));
    if (!locales) continue;
    mkdirSync(join(dir, 'locales', id));
    for (const [fileName, content] of Object.entries(locales)) {
      writeFileSync(join(dir, 'locales', id, fileName), JSON.stringify(content, null, 2));
    }
  }

  return {
    cleanup: () => rmSync(dir, { force: true, recursive: true }),
    dir,
    /**
     * Run one of the scripts/commands entry points inside the workspace.
     * OpenAI credentials are removed from the environment unless passed in `env`.
     */
    run: (command: string, env: Record<string, string> = {}): CommandResult => {
      const { OPENAI_API_KEY: _key, OPENAI_PROXY_URL: _proxy, ...inherited } = process.env;
      const result = Bun.spawnSync([process.execPath, `scripts/commands/${command}.ts`], {
        cwd: dir,
        env: { ...inherited, ...env },
        stderr: 'pipe',
        stdout: 'pipe',
      });
      return {
        exitCode: result.exitCode,
        output: result.stdout.toString() + result.stderr.toString(),
      };
    },
  };
};

/**
 * A complete, schema-valid agent that needs no AI generated fields.
 */
export const completeAgent = (identifier: string, title: string) => ({
  author: 'defi-agents-tests',
  config: {
    openingMessage: `Hello, I am ${title}.`,
    openingQuestions: ['What can you do?'],
    systemRole: `You are ${title}.\n`,
  },
  createdAt: '2026-01-01',
  examples: [
    { content: 'What can you do?', role: 'user' },
    { content: 'I answer questions about decentralized finance.', role: 'assistant' },
  ],
  homepage: 'https://github.com/nirholas/defi-agents',
  identifier,
  knowledgeCount: 0,
  meta: {
    avatar: '🤖',
    category: 'general',
    description: `${title} description`,
    tags: ['defi'],
    title,
  },
  pluginCount: 0,
  schemaVersion: 1,
  summary: `${title} summary`,
  tokenUsage: 10,
});

/**
 * The translatable fields of an agent, as stored under locales/<id>/.
 */
export const localeFields = (agent: ReturnType<typeof completeAgent>, title = agent.meta.title) => ({
  config: agent.config,
  examples: agent.examples,
  meta: {
    category: agent.meta.category,
    description: agent.meta.description,
    tags: agent.meta.tags,
    title,
  },
  summary: agent.summary,
});
