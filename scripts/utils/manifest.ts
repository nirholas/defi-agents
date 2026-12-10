export interface SourceAgent {
  identifier: string;
  meta: { title: string; description: string; category?: string; tags?: string[] };
}

type Manifest = Record<string, any>;

const SPERAX_PREFIXES = ['sperax-', 'spa-', 'usds-', 'vespa-'];

const isSperaxAgent = (identifier: string) =>
  SPERAX_PREFIXES.some((prefix) => identifier.startsWith(prefix));

const toEntry = ({ identifier, meta }: SourceAgent) => ({
  id: identifier,
  name: meta.title,
  description: meta.description,
  category: meta.category,
  tags: meta.tags ?? [],
});

/**
 * Rebuild agents-manifest.json from the agent sources. Everything that states a count,
 * a list of agents or a list of languages is derived here, so it cannot drift from src.
 * Fields the manifest holds by hand (name, license, endpoints, usage) carry over from `existing`.
 */
export const buildManifest = (
  existing: Manifest,
  sources: SourceAgent[],
  locales: string[],
): Manifest => {
  const ordered = [...sources].sort((a, b) => a.identifier.localeCompare(b.identifier));
  const sperax = ordered.filter((agent) => isSperaxAgent(agent.identifier)).map(toEntry);
  const defi = ordered.filter((agent) => !isSperaxAgent(agent.identifier)).map(toEntry);
  const total = ordered.length;
  const categories = [...new Set(ordered.map((agent) => agent.meta.category).filter(Boolean))].sort();

  const features = (existing.features as string[])
    .filter((feature) => !/^Open source/.test(feature))
    .map((feature) => {
      if (/specialized AI agents$/.test(feature)) return `${total} specialized AI agents`;
      if (/language translations$/.test(feature)) return `${locales.length} language translations`;
      if (feature === 'GitHub Pages CDN') return 'Cloudflare Pages CDN';
      return feature;
    });
  const { updated: _updated, ...rest } = existing;

  return {
    ...rest,
    agents: {
      sperax: {
        count: sperax.length,
        description: 'Agents for the Sperax ecosystem: USDs, SPA, veSPA, bridging, governance and yield',
        agents: sperax,
      },
      defi: {
        count: defi.length,
        description: 'General DeFi and crypto agents for yield, risk, security, trading, research and education',
        agents: defi,
      },
    },
    categories,
    description: `Production-ready AI agent definitions API - ${total} specialized agents for DeFi, portfolio management, trading, and Web3 workflows`,
    features,
    stats: {
      totalAgents: total,
      supportedLanguages: locales.length,
      categories: categories.length,
      speraxAgents: sperax.length,
      defiAgents: defi.length,
    },
    supportedLanguages: locales,
  };
};
