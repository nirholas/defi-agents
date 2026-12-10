import { describe, expect, test } from 'bun:test';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

import { agentsDir, root } from '../core/constants';
import { buildManifest } from '../utils/manifest';

const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8'));

const sourceAgents = () =>
  readdirSync(agentsDir)
    .filter((fileName) => fileName.endsWith('.json'))
    .map((fileName) => readJson(resolve(agentsDir, fileName)));

const i18nLocales = (): string[] => {
  const text = readFileSync(resolve(root, '.i18nrc.js'), 'utf8');
  const block = text.match(/outputLocales:\s*\[([\s\S]*?)\]/)?.[1] ?? '';
  return [...block.matchAll(/'([^']+)'/g)].map((match) => match[1]);
};

describe('agents-manifest.json', () => {
  const manifest = readJson(resolve(root, 'agents-manifest.json'));
  const sources = sourceAgents();

  test('counts the agents that exist in src', () => {
    const listed = Object.values<{ agents: { id: string }[] }>(manifest.agents).flatMap(
      (group) => group.agents,
    );
    expect(manifest.stats.totalAgents).toBe(sources.length);
    expect(listed.map((agent) => agent.id).sort()).toEqual(
      sources.map((agent) => agent.identifier).sort(),
    );
    for (const group of Object.values<{ count: number; agents: unknown[] }>(manifest.agents)) {
      expect(group.count).toBe(group.agents.length);
    }
  });

  test('states the same count in its description and feature list', () => {
    expect(manifest.description).toContain(`${sources.length} specialized agents`);
    expect(manifest.features).toContain(`${sources.length} specialized AI agents`);
  });

  test('lists the languages the translation workflow outputs', () => {
    expect(manifest.supportedLanguages).toEqual(i18nLocales());
    expect(manifest.stats.supportedLanguages).toBe(i18nLocales().length);
  });

  test('is exactly what buildManifest produces from src', () => {
    expect(buildManifest(manifest, sources, i18nLocales())).toEqual(manifest);
  });
});
