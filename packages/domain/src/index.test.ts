import { describe, expect, it } from 'vitest';

import {
  blindspotsOf,
  buildAmplificationGraph,
  clusterByEntities,
  coveragePatterns,
  markLoadedLanguage,
  stanceToward,
  type Article,
  type TopicConfig,
} from './index';

const article = (over: Partial<Article> = {}): Article => ({
  id: 'a',
  outletId: 'o1',
  headline: 'Headline',
  dek: 'Dek',
  body: 'Body',
  publishedAt: '2026-11-16T10:00:00Z',
  entities: ['RAYE'],
  frame: 'history',
  url: 'https://example.com',
  ...over,
});

const lexicon = [
  { term: 'historic', polarity: 'positive' as const },
  { term: 'cash grab', polarity: 'negative' as const },
  { term: 'snub', polarity: 'negative' as const },
];

describe('clusterByEntities', () => {
  it('groups articles that share an entity, transitively', () => {
    const arts = [
      article({ id: 'a', entities: ['RAYE', 'Grammys'] }),
      article({ id: 'b', entities: ['Grammys', 'ROSALÍA'] }),
      article({ id: 'c', entities: ['Kanye'] }),
    ];
    const clusters = clusterByEntities(arts);
    expect(clusters).toHaveLength(2);
    expect(clusters.find((c) => c.articleIds.includes('c'))?.articleIds).toEqual(['c']);
    expect(clusters.find((c) => c.articleIds.includes('a'))?.articleIds.sort()).toEqual([
      'a',
      'b',
    ]);
  });
});

describe('markLoadedLanguage', () => {
  it('returns word-boundary spans without scoring', () => {
    const spans = markLoadedLanguage('A historic night, not a cash grab.', lexicon);
    expect(spans.map((s) => s.term)).toEqual(['historic', 'cash grab']);
    expect(spans[1].polarity).toBe('negative');
  });

  it('does not match inside a larger word', () => {
    expect(markLoadedLanguage('historicized', lexicon)).toEqual([]);
  });
});

describe('stanceToward', () => {
  const claim = {
    id: 'c1',
    text: 'The nominations are a sellout',
    favor: ['derivative', 'cash grab'],
    against: ['innovative', 'historic'],
  };

  it('returns against when against-terms dominate', () => {
    const s = stanceToward(
      article({ body: 'An innovative and historic slate of nominees.' }),
      claim,
    );
    expect(s.stance).toBe('against');
    expect(s.delta).toBe(-2);
  });

  it('returns neutral with no evidence', () => {
    const s = stanceToward(article({ body: 'Nominees were announced Monday.' }), claim);
    expect(s.stance).toBe('neutral');
    expect(s.evidence).toEqual([]);
  });
});

describe('buildAmplificationGraph', () => {
  it('names the earliest outlet as origin and lists later amplifiers', () => {
    const arts = [
      article({ id: 'a', outletId: 'pitchfork', frame: 'breakthrough', publishedAt: '2026-11-16T08:00:00Z' }),
      article({ id: 'b', outletId: 'npr', frame: 'breakthrough', publishedAt: '2026-11-16T12:00:00Z' }),
    ];
    const graph = buildAmplificationGraph(arts, []);
    expect(graph[0].originId).toBe('pitchfork');
    expect(graph[0].amplifiers).toEqual(['npr']);
  });
});

describe('blindspotsOf', () => {
  const config: TopicConfig = {
    id: 'music',
    title: 't',
    subtitle: 's',
    timestamp: '2026-11-16',
    sourcesVerified: true,
    camps: [
      { id: 'trade', name: 'Trade', definition: 'chart and industry framing' },
      { id: 'critics', name: 'Critics', definition: 'critical framing' },
    ],
    outlets: [
      { id: 'billboard', name: 'Billboard', camp: 'trade', role: 'trade' },
      { id: 'pitchfork', name: 'Pitchfork', camp: 'critics', role: 'music press' },
    ],
    articles: [
      article({ id: 'a', outletId: 'billboard', frame: 'history' }),
      article({ id: 'b', outletId: 'pitchfork', frame: 'breakthrough' }),
    ],
    claims: [],
    lexicon,
    consensus: [],
    amplification: [],
  };

  it('reports frames only covered outside the active camp', () => {
    const spots = blindspotsOf(config, ['trade']);
    expect(spots).toHaveLength(1);
    expect(spots[0].frame).toBe('breakthrough');
    expect(spots[0].outletNames).toEqual(['Pitchfork']);
  });
});

describe('coveragePatterns', () => {
  const claim = {
    id: 'c1',
    text: 'The nominations are a win',
    favor: ['historic'],
    against: ['snub'],
  };
  const config: TopicConfig = {
    id: 'music',
    title: 't',
    subtitle: 's',
    timestamp: '2026-11-16',
    sourcesVerified: true,
    camps: [
      { id: 'trade', name: 'Trade', definition: 'industry' },
      { id: 'critics', name: 'Critics', definition: 'critical' },
      { id: 'empty', name: 'Empty', definition: 'no articles' },
    ],
    outlets: [
      { id: 'billboard', name: 'Billboard', camp: 'trade', role: 'trade' },
      { id: 'variety', name: 'Variety', camp: 'trade', role: 'trade' },
      { id: 'pitchfork', name: 'Pitchfork', camp: 'critics', role: 'press' },
    ],
    articles: [
      article({ id: 'a', outletId: 'billboard', entities: ['RAYE', 'Grammys'], frame: 'record', headline: 'A historic night', body: 'A historic night' }),
      article({ id: 'b', outletId: 'variety', entities: ['RAYE', 'Grammys'], frame: 'record', body: 'The industry rebalanced' }),
      article({ id: 'c', outletId: 'pitchfork', entities: ['RAYE', 'Kanye'], frame: 'snub', headline: 'Every snub', body: 'A snub, overlooked' }),
    ],
    claims: [claim],
    lexicon,
    consensus: ['RAYE leads'],
    amplification: [],
  };

  it('groups outlet views by lens and drops empty lenses', () => {
    const p = coveragePatterns(config);
    expect(p.camps.map((c) => c.campId)).toEqual(['trade', 'critics']);
    expect(p.camps[0].views.map((v) => v.outletId)).toEqual(['billboard', 'variety']);
    expect(p.camps[0].views[0].stance).toBe('favor');
    expect(p.camps[1].views[0].stance).toBe('against');
  });

  it('lists only shared entities, distinct frames and distinct vocabulary per lens', () => {
    const p = coveragePatterns(config);
    expect(p.sharedEntities).toEqual(['Grammys', 'RAYE']);
    expect(p.camps[0].frames).toEqual(['record']);
    expect(p.camps[0].vocabulary.map((v) => v.term)).toEqual(['historic']);
    expect(p.camps[1].frames).toEqual(['snub']);
    expect(p.agreedFacts).toEqual(['RAYE leads']);
  });
});
