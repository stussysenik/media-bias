/**
 * PARALLAX domain — pure, topic-blind mechanics.
 *
 * Every function here is deterministic over plain data. A real NLP/ML model
 * would replace the body of a function behind the same signature; the seam is
 * named in the doc comment, never faked with a score.
 */

export type Stance = 'favor' | 'neutral' | 'against';
export type Polarity = 'positive' | 'negative';

export interface Outlet {
  id: string;
  name: string;
  /** Config-defined axis position. Not a political label. */
  camp: string;
  /** Role in the ecosystem, e.g. "trade", "legacy", "music press", "community". */
  role: string;
}

export interface Article {
  id: string;
  outletId: string;
  headline: string;
  dek: string;
  body: string;
  publishedAt: string;
  /** Named entities used for event clustering. */
  entities: string[];
  /** The frame this outlet applied to the event. */
  frame: string;
  url: string;
}

export interface Claim {
  id: string;
  text: string;
  /** Words in an article that count as favor of this claim. */
  favor: string[];
  /** Words in an article that count as against this claim. */
  against: string[];
}

export interface LoadedTerm {
  term: string;
  polarity: Polarity;
}

export interface Camp {
  id: string;
  name: string;
  definition: string;
}

export interface AmplificationEdge {
  from: string;
  to: string;
  frame: string;
}

export interface TopicConfig {
  id: string;
  title: string;
  subtitle: string;
  timestamp: string;
  sourcesVerified: boolean;
  /** Honesty label shown in the UI: which parts are real vs illustrative. */
  provenance?: string;
  outlets: Outlet[];
  articles: Article[];
  claims: Claim[];
  camps: Camp[];
  lexicon: LoadedTerm[];
  consensus: string[];
  amplification: AmplificationEdge[];
}

export interface MarkedSpan {
  start: number;
  end: number;
  term: string;
  polarity: Polarity;
}

export interface StanceAssignment {
  stance: Stance;
  /** Evidence terms actually found in the article. */
  evidence: string[];
  /** favorHits - againstHits, exposed so the call is auditable. */
  delta: number;
}

export interface Cluster {
  id: string;
  entities: string[];
  articleIds: string[];
}

export interface FramePropagation {
  frame: string;
  originId: string;
  amplifiers: string[];
  articleIds: string[];
}

export interface Blindspot {
  camp: Camp;
  frame: string;
  outletNames: string[];
  headline: string;
}

/** One outlet's handling of the shared event, as seen in its own text. */
export interface OutletView {
  outletId: string;
  outletName: string;
  campId: string;
  campName: string;
  frame: string;
  stance: Stance;
  /** Loaded spans actually found in this outlet's copy. */
  terms: MarkedSpan[];
  entities: string[];
  headline: string;
}

/** The set of outlets inside one config-defined lens. */
export interface CampPattern {
  campId: string;
  campName: string;
  frames: string[];
  /** Distinct loaded terms used by this camp, first polarity wins. */
  vocabulary: MarkedSpan[];
  views: OutletView[];
}

/** Cross-outlet comparison of one event: agreed facts vs divergent framing. */
export interface CoveragePatterns {
  /** Entities named by two or more outlets. */
  sharedEntities: string[];
  agreedFacts: string[];
  camps: CampPattern[];
}

const normalize = (s: string) => s.toLowerCase();
const words = (s: string) => normalize(s).match(/[\p{L}\p{N}'’-]+/gu) ?? [];
const includesTerm = (haystack: string[], term: string) =>
  haystack.includes(normalize(term));

/** Entity resolution: connected components over shared named entities. */
export function clusterByEntities(articles: Article[]): Cluster[] {
  const parent = new Map<string, string>();
  const find = (x: string): string => {
    const p = parent.get(x) ?? x;
    if (p === x) return x;
    const root = find(p);
    parent.set(x, root);
    return root;
  };
  const union = (a: string, b: string) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent.set(rb, ra);
  };

  for (const a of articles) parent.set(a.id, a.id);
  for (let i = 0; i < articles.length; i++) {
    for (let j = i + 1; j < articles.length; j++) {
      const shared = articles[i].entities.some((e) =>
        articles[j].entities.some((f) => normalize(e) === normalize(f)),
      );
      if (shared) union(articles[i].id, articles[j].id);
    }
  }

  const groups = new Map<string, Article[]>();
  for (const a of articles) {
    const root = find(a.id);
    groups.set(root, [...(groups.get(root) ?? []), a]);
  }

  return [...groups.values()].map((group) => {
    const entities = [...new Set(group.flatMap((a) => a.entities))].sort();
    return {
      id: entities.join('|') || 'unclustered',
      entities,
      articleIds: group.map((a) => a.id),
    };
  });
}

/** Loaded-language scan: return marked spans, never an opaque score. */
export function markLoadedLanguage(text: string, lexicon: LoadedTerm[]): MarkedSpan[] {
  const spans: MarkedSpan[] = [];
  const lower = normalize(text);
  for (const { term, polarity } of lexicon) {
    const needle = normalize(term);
    if (!needle) continue;
    let from = 0;
    for (;;) {
      const i = lower.indexOf(needle, from);
      if (i === -1) break;
      const before = i === 0 ? '' : text[i - 1];
      const after = i + needle.length >= text.length ? '' : text[i + needle.length];
      const isWord = (c: string) => /[\p{L}\p{N}]/u.test(c);
      if (!isWord(before) && !isWord(after)) {
        spans.push({ start: i, end: i + term.length, term, polarity });
      }
      from = i + needle.length;
    }
  }
  return spans.sort((a, b) => a.start - b.start);
}

/** Stance toward a named claim, constrained to favor / neutral / against. */
export function stanceToward(article: Article, claim: Claim): StanceAssignment {
  const tokens = words(`${article.headline} ${article.dek} ${article.body}`);
  let favor = 0;
  let against = 0;
  const evidence: string[] = [];
  for (const term of claim.favor) {
    if (includesTerm(tokens, term)) {
      favor++;
      evidence.push(`+ ${term}`);
    }
  }
  for (const term of claim.against) {
    if (includesTerm(tokens, term)) {
      against++;
      evidence.push(`− ${term}`);
    }
  }
  const delta = favor - against;
  const stance: Stance = delta > 0 ? 'favor' : delta < 0 ? 'against' : 'neutral';
  return { stance, evidence, delta };
}

/** Amplification: earliest outlet introduces a frame, later outlets repeat it. */
export function buildAmplificationGraph(
  articles: Article[],
  edges: AmplificationEdge[],
): FramePropagation[] {
  const byFrame = new Map<string, Article[]>();
  for (const a of articles) {
    byFrame.set(a.frame, [...(byFrame.get(a.frame) ?? []), a]);
  }
  return [...byFrame.entries()].map(([frame, group]) => {
    const sorted = [...group].sort((a, b) =>
      a.publishedAt.localeCompare(b.publishedAt),
    );
    const originId = sorted[0]?.outletId ?? '';
    const declared = edges
      .filter((e) => e.frame === frame && e.from === originId)
      .map((e) => e.to);
    const observed = sorted.slice(1).map((a) => a.outletId);
    return {
      frame,
      originId,
      amplifiers: [...new Set([...declared, ...observed])].filter(
        (id) => id !== originId,
      ),
      articleIds: sorted.map((a) => a.id),
    };
  });
}

/** IR: what camps outside the selected set cover that the selected set misses. */
export function blindspotsOf(
  config: TopicConfig,
  activeCampIds: string[],
): Blindspot[] {
  const active = new Set(activeCampIds);
  const activeOutlets = new Set(
    config.outlets.filter((o) => active.has(o.camp)).map((o) => o.id),
  );
  const seenFrames = new Set(
    config.articles
      .filter((a) => activeOutlets.has(a.outletId))
      .map((a) => a.frame),
  );

  const out: Blindspot[] = [];
  for (const camp of config.camps) {
    if (active.has(camp.id)) continue;
    const articles = config.articles.filter((a) => {
      const outlet = config.outlets.find((o) => o.id === a.outletId);
      return outlet?.camp === camp.id && !seenFrames.has(a.frame);
    });
    for (const a of articles) {
      const outlet = config.outlets.find((o) => o.id === a.outletId);
      out.push({
        camp,
        frame: a.frame,
        outletNames: [outlet?.name ?? a.outletId],
        headline: a.headline,
      });
    }
  }
  return out;
}

/**
 * Comparative framing: line up every outlet's handling of the same event,
 * grouped by config-defined lens. The pattern is the difference between
 * columns — same entities, different frames and vocabulary. No score.
 */
export function coveragePatterns(config: TopicConfig): CoveragePatterns {
  const outletById = new Map(config.outlets.map((o) => [o.id, o]));
  const campById = new Map(config.camps.map((c) => [c.id, c]));
  const claim = config.claims[0];

  const entityCount = new Map<string, { count: number; display: string }>();
  const views: OutletView[] = config.articles.map((a) => {
    for (const e of new Set(a.entities)) {
      const key = normalize(e);
      const prev = entityCount.get(key);
      entityCount.set(key, {
        count: (prev?.count ?? 0) + 1,
        display: prev?.display ?? e,
      });
    }
    const outlet = outletById.get(a.outletId);
    const camp = campById.get(outlet?.camp ?? '');
    return {
      outletId: a.outletId,
      outletName: outlet?.name ?? a.outletId,
      campId: outlet?.camp ?? '',
      campName: camp?.name ?? outlet?.camp ?? '',
      frame: a.frame,
      stance: claim ? stanceToward(a, claim).stance : 'neutral',
      terms: markLoadedLanguage(`${a.headline} ${a.dek} ${a.body}`, config.lexicon),
      entities: a.entities,
      headline: a.headline,
    };
  });

  const sharedEntities = [...entityCount.values()]
    .filter((v) => v.count >= 2)
    .map((v) => v.display)
    .sort();

  const camps: CampPattern[] = config.camps
    .map((camp) => {
      const group = views.filter((v) => v.campId === camp.id);
      const byTerm = new Map<string, MarkedSpan>();
      for (const v of group) {
        for (const term of v.terms) {
          const key = normalize(term.term);
          if (!byTerm.has(key)) byTerm.set(key, term);
        }
      }
      return {
        campId: camp.id,
        campName: camp.name,
        frames: [...new Set(group.map((v) => v.frame))],
        vocabulary: [...byTerm.values()],
        views: group,
      };
    })
    .filter((c) => c.views.length > 0);

  return { sharedEntities, agreedFacts: config.consensus, camps };
}
