import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { CommandResult, completeAgent, createWorkspace, localeFields } from './workspace';

const translated = completeAgent('translated-agent', 'Translated Agent');
const englishOnly = completeAgent('english-only-agent', 'English Only Agent');
const sourceOnly = completeAgent('source-only-agent', 'Source Only Agent');

describe('build with agents that are not translated yet', () => {
  let workspace: ReturnType<typeof createWorkspace>;
  let build: CommandResult;

  const readPublic = (fileName: string) =>
    JSON.parse(readFileSync(join(workspace.dir, 'public', fileName), 'utf8'));

  beforeAll(() => {
    workspace = createWorkspace({
      'english-only-agent': {
        locales: { 'index.json': localeFields(englishOnly) },
        source: englishOnly,
      },
      'source-only-agent': { source: sourceOnly },
      'translated-agent': {
        locales: {
          'index.json': localeFields(translated),
          'index.zh-CN.json': localeFields(translated, '已翻译的助手'),
        },
        source: translated,
      },
    });
    build = workspace.run('build');
  }, 180_000);

  afterAll(() => workspace.cleanup());

  test('the build succeeds', () => {
    expect(build.exitCode).toBe(0);
  });

  test('a translated agent keeps its translation', () => {
    expect(readPublic('translated-agent.zh-CN.json').meta.title).toBe('已翻译的助手');
  });

  test('an agent without a translation is still served at its localized URL, in English', () => {
    expect(existsSync(join(workspace.dir, 'public', 'english-only-agent.zh-CN.json'))).toBe(true);
    expect(readPublic('english-only-agent.zh-CN.json').meta.title).toBe('English Only Agent');
  });

  test('every localized index lists every agent', () => {
    const identifiers = readPublic('index.zh-CN.json')
      .agents.map((agent: { identifier: string }) => agent.identifier)
      .sort();
    expect(identifiers).toEqual(['english-only-agent', 'source-only-agent', 'translated-agent']);
  });

  test('an agent with no locales directory is still built from its source file', () => {
    expect(readPublic('source-only-agent.json').config.systemRole).toBe(
      sourceOnly.config.systemRole,
    );
  });

  test('the build names the agents it served in English for lack of a translation', () => {
    expect(build.output).toContain('english-only-agent');
    expect(build.output).toContain('zh-CN');
  });

  test('test:locale passes on the build output', () => {
    const result = workspace.run('test-locale');
    expect(result.output).not.toContain('Agent 文件不存在');
    expect(result.exitCode).toBe(0);
  }, 180_000);
});
