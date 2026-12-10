#!/usr/bin/env node
/**
 * Regenerate agents-manifest.json from src/*.json and the locales in .i18nrc.js.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { agentsDir, root } from '../core/constants';
import { buildManifest } from '../utils/manifest';

const manifestPath = resolve(root, 'agents-manifest.json');
const existing = JSON.parse(readFileSync(manifestPath, 'utf8'));

const sources = readdirSync(agentsDir)
  .filter((fileName) => fileName.endsWith('.json'))
  .map((fileName) => JSON.parse(readFileSync(resolve(agentsDir, fileName), 'utf8')));

const rc = readFileSync(resolve(root, '.i18nrc.js'), 'utf8');
const block = rc.match(/outputLocales:\s*\[([\s\S]*?)\]/)?.[1] ?? '';
const locales = [...block.matchAll(/'([^']+)'/g)].map((match) => match[1]);

writeFileSync(manifestPath, `${JSON.stringify(buildManifest(existing, sources, locales), null, 2)}\n`);
console.log(`agents-manifest.json: ${sources.length} agents, ${locales.length} languages`);
