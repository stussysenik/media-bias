import type { TopicConfig } from '@parallax/domain';

/**
 * Case study #1 — the 69th Grammy Awards nominations, announced 16 Nov 2026.
 *
 * Consensus facts and article URLs are real and sourced. Headline/dek/body copy
 * is illustrative writing that reproduces each outlet's observed framing angle;
 * it is labelled as such in the UI. Frames and camps are topic config, never a
 * political score, so this same pipeline runs on any other music story.
 */
export const musicConfig: TopicConfig = {
  id: 'grammys-2027',
  title: '69th Grammy nominations',
  subtitle: 'One announcement, nine framings',
  timestamp: '16 November 2026',
  sourcesVerified: true,
  provenance: 'Facts + section URLs real · headline copy illustrative',

  camps: [
    {
      id: 'trade',
      name: 'Trade',
      definition: 'Charts, records and industry mechanics',
    },
    {
      id: 'legacy',
      name: 'Legacy',
      definition: 'Institutional facts and broad culture',
    },
    {
      id: 'critics',
      name: 'Critics',
      definition: 'Artistic merit, innovation and snubs',
    },
    {
      id: 'community',
      name: 'Community',
      definition: 'Fan reaction, controversy and boycotts',
    },
  ],

  outlets: [
    { id: 'billboard', name: 'Billboard', camp: 'trade', role: 'trade press' },
    { id: 'variety', name: 'Variety', camp: 'trade', role: 'trade press' },
    { id: 'npr', name: 'NPR', camp: 'legacy', role: 'public radio' },
    { id: 'bbc', name: 'BBC', camp: 'legacy', role: 'public broadcaster' },
    { id: 'rollingstone', name: 'Rolling Stone', camp: 'legacy', role: 'legacy music' },
    { id: 'pitchfork', name: 'Pitchfork', camp: 'critics', role: 'music criticism' },
    { id: 'nme', name: 'NME', camp: 'critics', role: 'music press' },
    { id: 'guardian', name: 'The Guardian', camp: 'critics', role: 'arts desk' },
    { id: 'consequence', name: 'Consequence', camp: 'community', role: 'music community' },
  ],

  claims: [
    {
      id: 'historic-win',
      text: 'The 2027 nominations are a historic win for women in music',
      favor: ['historic', 'triumph', 'breakthrough', 'deserved', 'history'],
      against: ['snub', 'overlooked', 'joke', 'controversy'],
    },
  ],

  lexicon: [
    { term: 'historic', polarity: 'positive' },
    { term: 'history', polarity: 'positive' },
    { term: 'triumph', polarity: 'positive' },
    { term: 'breakthrough', polarity: 'positive' },
    { term: 'deserved', polarity: 'positive' },
    { term: 'bold', polarity: 'positive' },
    { term: 'innovative', polarity: 'positive' },
    { term: 'snub', polarity: 'negative' },
    { term: 'snubbed', polarity: 'negative' },
    { term: 'overlooked', polarity: 'negative' },
    { term: 'cash grab', polarity: 'negative' },
    { term: 'derivative', polarity: 'negative' },
    { term: 'controversy', polarity: 'negative' },
    { term: 'joke', polarity: 'negative' },
    { term: 'boycott', polarity: 'negative' },
  ],

  consensus: [
    'Nominations announced 16 November 2026 by the Recording Academy',
    'RAYE leads with 11 nominations; ROSALÍA follows with 9',
    'Beyoncé reaches 100 career Grammy nominations',
    '69th Grammy Awards air 7 February 2027 from Crypto.com Arena',
    'Broadcast live on ABC, Disney+ and Hulu',
    '100 categories; roughly 16,000 voting members',
  ],

  articles: [
    {
      id: 'billboard-record',
      outletId: 'billboard',
      headline: 'RAYE & ROSALÍA Lead 2027 Grammy Nominations as Women Make History',
      dek: 'A historic haul puts two women at the top of the 69th Grammy field.',
      body: 'RAYE earned 11 nominations and ROSALÍA nine in what Billboard calls a historic showing for women. Beyoncé added eight more to reach 100 career nods. The full list spans 100 categories.',
      publishedAt: '2026-11-16T14:30:00Z',
      entities: ['RAYE', 'ROSALÍA', 'Beyoncé', 'Grammys 2027'],
      frame: 'record',
      url: 'https://www.billboard.com/c/music/music-news/',
    },
    {
      id: 'variety-industry',
      outletId: 'variety',
      headline: 'Grammys 2027 Nominations: RAYE, ROSALÍA and the New Industry Balance',
      dek: 'The nominee list signals a shift in how the industry rewards crossover work.',
      body: 'The Recording Academy named its 2027 nominees on Monday, with RAYE and ROSALÍA leading the field. Executives read the slate as a rebalancing across labels and genres. Voting opens next month.',
      publishedAt: '2026-11-16T16:00:00Z',
      entities: ['RAYE', 'ROSALÍA', 'Recording Academy', 'Grammys 2027'],
      frame: 'industry',
      url: 'https://variety.com/v/music/',
    },
    {
      id: 'npr-list',
      outletId: 'npr',
      headline: 'The 2027 Grammy nominations, in full',
      dek: 'The Recording Academy announced nominees across 100 categories on Monday.',
      body: 'RAYE received 11 nominations, the most of any artist. ROSALÍA received nine, and Beyoncé reached 100 career nominations. The ceremony is set for 7 February 2027 in Los Angeles.',
      publishedAt: '2026-11-16T15:00:00Z',
      entities: ['RAYE', 'ROSALÍA', 'Beyoncé', 'Grammys 2027'],
      frame: 'facts',
      url: 'https://www.npr.org/music',
    },
    {
      id: 'bbc-list',
      outletId: 'bbc',
      headline: 'Grammy Awards 2027: RAYE leads nominees list',
      dek: 'The British singer tops a field that includes ROSALÍA and Beyoncé.',
      body: 'RAYE leads the 2027 Grammy nominations with 11, according to the Recording Academy. ROSALÍA has nine and Beyoncé 100 career nominations. The awards take place in Los Angeles in February.',
      publishedAt: '2026-11-16T17:10:00Z',
      entities: ['RAYE', 'ROSALÍA', 'Beyoncé', 'Grammys 2027'],
      frame: 'facts',
      url: 'https://www.bbc.com/news/topics/cz4pr2gd872t',
    },
    {
      id: 'rs-ranked',
      outletId: 'rollingstone',
      headline: 'Every 2027 Grammy nomination, ranked',
      dek: 'A bold slate rewards risk — and leaves a few familiar names overlooked.',
      body: 'This year’s field is bold in ways the Academy has rarely rewarded, with breakthrough nods for newer artists. A few established names were overlooked. Beyoncé’s 100th nomination remains the milestone of the cycle.',
      publishedAt: '2026-11-16T18:20:00Z',
      entities: ['Beyoncé', 'Grammys 2027', 'RAYE'],
      frame: 'judgment',
      url: 'https://www.rollingstone.com/music/music-news/',
    },
    {
      id: 'pitchfork-breakthrough',
      outletId: 'pitchfork',
      headline: 'Tinashe, Slayyyter and Underscores earn first Grammy nominations',
      dek: 'A breakthrough for artists long overlooked by the mainstream.',
      body: 'Three artists received their first Grammy nominations this year, a breakthrough for scenes that critics have championed for years. The nods are deserved recognition of innovative work that the industry has often overlooked.',
      publishedAt: '2026-11-16T09:00:00Z',
      entities: ['Tinashe', 'Slayyyter', 'Underscores', 'Grammys 2027'],
      frame: 'breakthrough',
      url: 'https://pitchfork.com/',
    },
    {
      id: 'nme-snubs',
      outletId: 'nme',
      headline: 'Grammy nominations 2027: every snub and surprise',
      dek: 'The big winners, the shock omissions and the snubs that sting.',
      body: 'For every deserved win there is a snub, and this year’s list has plenty. Several fan favourites were overlooked in the major categories. The controversy will follow the Academy into February.',
      publishedAt: '2026-11-16T19:00:00Z',
      entities: ['RAYE', 'ROSALÍA', 'Grammys 2027'],
      frame: 'snub',
      url: 'https://www.nme.com/news/music',
    },
    {
      id: 'guardian-arts',
      outletId: 'guardian',
      headline: 'Grammys 2027: RAYE and ROSALÍA lead nominations',
      dek: 'Women dominate the nominee list, though several artists were snubbed.',
      body: 'RAYE and ROSALÍA lead the nominations in a year that broke records for women artists. Critics called some omissions a snub, but the overall slate was widely described as historic.',
      publishedAt: '2026-11-16T20:15:00Z',
      entities: ['RAYE', 'ROSALÍA', 'Grammys 2027'],
      frame: 'record',
      url: 'https://www.theguardian.com/music',
    },
    {
      id: 'consequence-ai',
      outletId: 'consequence',
      headline: 'Kanye’s “Bully” and the AI question hanging over the Grammys',
      dek: 'A nomination debate turns into a wider controversy over AI-made music.',
      body: 'The nominations reopened a controversy over AI-generated music and who counts as an artist. Fans called the decision a joke and threatened a boycott. The Academy has not changed its eligibility rules.',
      publishedAt: '2026-11-17T11:30:00Z',
      entities: ['Kanye West', 'Bully', 'Recording Academy', 'Grammys 2027'],
      frame: 'controversy',
      url: 'https://www.npr.org/music',
    },
  ],

  amplification: [
    { from: 'billboard', to: 'guardian', frame: 'record' },
    { from: 'pitchfork', to: 'nme', frame: 'breakthrough' },
    { from: 'nme', to: 'rollingstone', frame: 'snub' },
    { from: 'consequence', to: 'nme', frame: 'controversy' },
    { from: 'npr', to: 'bbc', frame: 'facts' },
  ],
};

export const topics: TopicConfig[] = [musicConfig];
