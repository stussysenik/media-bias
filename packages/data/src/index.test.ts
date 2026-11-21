import { describe, expect, it } from 'vitest';

import {
  blindspotsOf,
  buildAmplificationGraph,
  clusterByEntities,
  markLoadedLanguage,
  stanceToward,
} from '@parallax/domain';

import { musicConfig } from './index';

describe('musicConfig satisfies the topic-blind pipeline', () => {
  it('clusters the announcement into an event', () => {
    const clusters = clusterByEntities(musicConfig.articles);
    expect(clusters.length).toBeGreaterThan(0);
    const main = clusters.find((c) => c.entities.includes('Grammys 2027'));
    expect(main?.articleIds.length).toBeGreaterThanOrEqual(7);
  });

  it('marks real loaded-language spans in real framing copy', () => {
    const article = musicConfig.articles.find((a) => a.id === 'nme-snubs')!;
    const spans = markLoadedLanguage(
      `${article.headline} ${article.dek} ${article.body}`,
      musicConfig.lexicon,
    );
    expect(spans.length).toBeGreaterThan(0);
    expect(spans.some((s) => s.term === 'snub')).toBe(true);
  });

  it('produces a spread of stances across outlets', () => {
    const claim = musicConfig.claims[0];
    const stances = musicConfig.articles.map((a) => stanceToward(a, claim).stance);
    expect(new Set(stances).size).toBeGreaterThanOrEqual(2);
  });

  it('builds a graph with named origins', () => {
    const graph = buildAmplificationGraph(
      musicConfig.articles,
      musicConfig.amplification,
    );
    expect(graph.length).toBeGreaterThanOrEqual(5);
    expect(graph.every((g) => g.originId.length > 0)).toBe(true);
  });

  it('surfaces a community frame as a blindspot from a trade lens', () => {
    const spots = blindspotsOf(musicConfig, ['trade']);
    expect(spots.some((s) => s.frame === 'controversy')).toBe(true);
  });
});
