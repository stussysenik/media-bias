import {
  blindspotsOf,
  buildAmplificationGraph,
  clusterByEntities,
  coveragePatterns,
  stanceToward,
  type Article,
  type Outlet,
  type StanceAssignment,
} from '@parallax/domain';
import { musicConfig } from '@parallax/data';

export const config = musicConfig;
export const claim = musicConfig.claims[0];

export const outletById: Record<string, Outlet> = Object.fromEntries(
  musicConfig.outlets.map((o) => [o.id, o]),
);
/** Stable index per outlet — seeds its Thumb identity across every view. */
export const outletIndex: Record<string, number> = Object.fromEntries(
  musicConfig.outlets.map((o, i) => [o.id, i]),
);
export const articleById: Record<string, Article> = Object.fromEntries(
  musicConfig.articles.map((a) => [a.id, a]),
);

export const clusters = clusterByEntities(musicConfig.articles);
export const graph = buildAmplificationGraph(
  musicConfig.articles,
  musicConfig.amplification,
);

export const stances: Record<string, StanceAssignment> = Object.fromEntries(
  musicConfig.articles.map((a) => [a.id, stanceToward(a, claim)]),
);

export const frames = [...new Set(musicConfig.articles.map((a) => a.frame))];

/** Same event, sorted by lens — agreed facts vs divergent framing. */
export const patterns = coveragePatterns(config);

export const blindspotsFor = (camps: string[]) => blindspotsOf(config, camps);

export const visibleArticles = (camps: string[]) =>
  camps.length === 0
    ? musicConfig.articles
    : musicConfig.articles.filter((a) => camps.includes(outletById[a.outletId]?.camp));
