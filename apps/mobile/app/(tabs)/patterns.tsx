import { Text, View } from 'react-native';
import { s, sp, t, r, reading } from '@parallax/design';
import type { CampPattern } from '@parallax/domain';
import { Shell } from '../../src/shell';
import { config, outletIndex, patterns } from '../../src/selectors';
import { AnnotatedText, Eyebrow, Tag, Thumb, useColumns } from '../../src/ui';

const total = patterns.camps.reduce((n, c) => n + c.views.length, 0);

function CampBlock({ camp, index }: { camp: CampPattern; index: number }) {
  return (
    <View
      style={{
        backgroundColor: t.surface,
        borderWidth: 1,
        borderColor: t.border,
        borderRadius: r.md,
        padding: sp.md,
        gap: sp.sm,
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp.sm, flexWrap: 'wrap' }}>
        <Text selectable style={{ color: t.accent, fontSize: s.xs, fontWeight: '800', fontVariant: ['tabular-nums'] }}>
          {String(index).padStart(2, '0')}
        </Text>
        <Tag tone="ink" soft>{camp.campName}</Tag>
        <Text selectable style={{ color: t.faint, fontSize: s.xs }}>
          {camp.views.length} outlet{camp.views.length === 1 ? '' : 's'}
        </Text>
        <View style={{ flex: 1 }} />
        {camp.frames.map((f) => (
          <Tag key={f} tone="accent" soft>{f}</Tag>
        ))}
      </View>

      {camp.vocabulary.length > 0 && (
        <View style={{ flexDirection: 'row', gap: sp.xs, flexWrap: 'wrap', alignItems: 'center' }}>
          <Text selectable style={{ color: t.muted, fontSize: s.xs }}>vocabulary</Text>
          {camp.vocabulary.map((v) => (
            <Tag key={v.term} tone={v.polarity === 'positive' ? 'favor' : 'against'} soft>
              {v.term}
            </Tag>
          ))}
        </View>
      )}

      <View style={{ gap: sp.sm }}>
        {camp.views.map((v) => (
          <View
            key={v.outletId}
            style={{ gap: sp.xs, borderTopWidth: 1, borderTopColor: t.border, paddingTop: sp.sm }}>
            <View style={{ flexDirection: 'row', gap: sp.sm, alignItems: 'center' }}>
              <Thumb name={v.outletName} seed={outletIndex[v.outletId] ?? 0} size={32} />
              <View style={{ flex: 1 }}>
                <Text selectable style={{ color: t.ink, fontSize: s.sm, fontWeight: '800' }}>
                  {v.outletName}
                </Text>
                <Text selectable style={{ color: t.faint, fontSize: s.xs }}>{v.frame}</Text>
              </View>
              <Tag tone={v.stance} soft>{v.stance}</Tag>
            </View>
            <AnnotatedText text={v.headline} lexicon={config.lexicon} fontSize={reading.fontSize} color={t.ink2} />
          </View>
        ))}
      </View>
    </View>
  );
}

export default function PatternsScreen() {
  const cols = Math.min(useColumns(), 2);
  return (
    <Shell
      eyebrow="05 / PATTERNS — COMPARATIVE FRAMING"
      title="One story, many angles"
      subtitle="The same event, sorted by lens — what each outlet kept, cut and emphasised">
      <View>
        <Eyebrow n="A">The shared event</Eyebrow>
        <View
          style={{
            backgroundColor: t.surface,
            borderWidth: 1,
            borderColor: t.border,
            borderRadius: r.md,
            padding: sp.md,
            gap: sp.sm,
          }}>
          <View style={{ flexDirection: 'row', gap: sp.xs, flexWrap: 'wrap' }}>
            {patterns.sharedEntities.map((e) => (
              <Tag key={e} tone="ink" soft>{e}</Tag>
            ))}
          </View>
          <Text selectable style={{ color: t.muted, fontSize: s.sm }}>
            {total} outlets name these entities. The agreed facts:
          </Text>
          <View style={{ gap: 2 }}>
            {patterns.agreedFacts.slice(0, 4).map((fact, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: sp.sm }}>
                <Text selectable style={{ color: t.favor, fontSize: s.sm, fontWeight: '800' }}>✓</Text>
                <Text selectable style={{ color: t.ink2, fontSize: reading.fontSize, lineHeight: reading.lineHeight, letterSpacing: reading.letterSpacing, flex: 1 }}>{fact}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View>
        <Eyebrow n="B">Coverage by lens · {patterns.camps.length} lenses</Eyebrow>
        <Text selectable style={{ color: t.muted, fontSize: s.sm, lineHeight: reading.lineHeight, marginBottom: sp.sm }}>
          Scan left to right, then down. Each numbered block is one lens — read the name and stance first, then the headline.
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: sp.sm }}>
          {patterns.camps.map((camp, i) => (
            <View
              key={camp.campId}
              style={{ width: `${100 / cols - 2}%`, minWidth: cols > 1 ? 280 : undefined }}>
              <CampBlock camp={camp} index={i + 1} />
            </View>
          ))}
        </View>
      </View>

      <View>
        <Eyebrow n="C">The pattern</Eyebrow>
        <View style={{ backgroundColor: t.hero, borderRadius: r.md, padding: sp.md, gap: sp.sm }}>
          <Text selectable style={{ color: t.white, fontSize: s.md, fontWeight: '800' }}>
            Same count, different meaning
          </Text>
          {patterns.camps.map((c) => (
            <View key={c.campId} style={{ flexDirection: 'row', gap: sp.sm }}>
              <Text selectable style={{ color: '#9A9AA2', fontSize: s.sm, width: 96 }}>
                {c.campName}
              </Text>
              <Text selectable style={{ color: t.white, fontSize: s.sm, flex: 1 }}>
                {`frames it as ${c.frames.join(' / ')}${
                  c.vocabulary.length
                    ? ` — “${c.vocabulary.slice(0, 3).map((v) => v.term).join('”, “')}”`
                    : ' — factual register'
                }`}
              </Text>
            </View>
          ))}
          <View style={{ height: 1, backgroundColor: '#3A3A42' }} />
          <Text selectable style={{ color: '#9A9AA2', fontSize: s.xs, lineHeight: s.xs * 1.6 }}>
            {`A pattern is a difference in emphasis, not a score. ${total} outlets, ${patterns.camps.length} lenses, ${patterns.sharedEntities.length} shared entities — read down a lens to see its vocabulary.`}
          </Text>
        </View>
      </View>
    </Shell>
  );
}
