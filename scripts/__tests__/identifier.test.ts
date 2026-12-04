import { describe, expect, test } from 'bun:test';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

import { agentsDir } from '../core/constants';
import { toSlug } from '../utils/common';
import { checkIdentifierMatchesFileName, formatAgentJSON } from '../validators/agent-validator';

describe('agent identifier and file name', () => {
  test('accepts an identifier equal to the file name without the extension', () => {
    expect(() => checkIdentifierMatchesFileName('whale-watcher.json', 'whale-watcher')).not.toThrow();
  });

  test('rejects an identifier that differs from the file name, naming both', () => {
    expect(() =>
      checkIdentifierMatchesFileName('layer2-comparison-guide.json', 'layer-2-comparison-guide'),
    ).toThrow(/layer-2-comparison-guide.*layer2-comparison-guide\.json/);
  });

  test('every agent in src is served at the URL its identifier promises', () => {
    const mismatched = readdirSync(agentsDir)
      .filter((fileName) => fileName.endsWith('.json'))
      .map((fileName) => {
        const { identifier } = JSON.parse(readFileSync(resolve(agentsDir, fileName), 'utf8'));
        return { fileName, identifier };
      })
      .filter(({ fileName, identifier }) => `${identifier}.json` !== fileName);

    expect(mismatched).toEqual([]);
  });
});

describe('toSlug', () => {
  test('keeps digits attached to the word they belong to', () => {
    expect(toSlug('layer2-comparison-guide')).toBe('layer2-comparison-guide');
    expect(toSlug('web3')).toBe('web3');
    expect(toSlug('erc20')).toBe('erc20');
    expect(toSlug('eip-1559')).toBe('eip-1559');
  });

  test('lowercases without splitting mixed-case names', () => {
    expect(toSlug('DeFi')).toBe('defi');
    expect(toSlug('veSPA')).toBe('vespa');
    expect(toSlug('USDs')).toBe('usds');
  });

  test('joins words on spaces, underscores and punctuation with single hyphens', () => {
    expect(toSlug('  Yield Farming ')).toBe('yield-farming');
    expect(toSlug('smart_contract--auditor')).toBe('smart-contract-auditor');
    expect(toSlug('DeFi 2.0!')).toBe('defi-2-0');
  });

  test('leaves non-Latin tags intact', () => {
    expect(toSlug('机器学习')).toBe('机器学习');
  });
});

describe('formatAgentJSON', () => {
  const agentWithDigits = () => ({
    author: 'sperax',
    config: { systemRole: 'You compare layer 2 networks.' },
    createdAt: '2024-12-16',
    homepage: 'https://github.com/nirholas/defi-agents',
    identifier: 'layer2-comparison-guide',
    meta: {
      avatar: '🔗',
      description: 'Compares layer 2 networks',
      tags: ['layer2', 'web3', 'Rollups'],
      title: 'Layer 2 Comparison Guide',
    },
    schemaVersion: 1,
  });

  test('does not rewrite an identifier that contains a digit', async () => {
    const formatted = await formatAgentJSON(agentWithDigits() as any);
    expect(formatted.identifier).toBe('layer2-comparison-guide');
  });

  test('does not split tags at digits', async () => {
    const formatted = await formatAgentJSON(agentWithDigits() as any);
    expect(formatted.meta.tags).toEqual(['layer2', 'web3', 'rollups']);
  });
});
