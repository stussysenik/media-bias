import { Text, View } from 'react-native';
import { s, sp, t, r } from '@parallax/design';
import { markLoadedLanguage } from '@parallax/domain';
import { Shell } from '../../src/shell';
import { config, frames, outletById, outletIndex } from '../../src/selectors';
import { Eyebrow, Tag, Thumb } from '../../src/ui';

export default function AnswerScreen() {
  const byFrame = frames.map((frame) => {
    const items = config.articles.filter((a) => a.frame === frame);
    const cues = items.flatMap((a) =>
      markLoadedLanguage(`${a.headline} ${a.dek} ${a.body}`, config.lexicon).map((x) => x.term),
    );
    return {
      frame,
      outlets: items.map((a) => ({ id: a.outletId, name: outletById[a.outletId].name })),
      cue: [...new Set(cues)][0] ?? 'factual register',
    };
  });

  const counts = byFrame.map((b) => `${b.frame} ${b.outlets.length}`).join(' · ');

  return (
    <Shell
      eyebrow="03 / ANSWER — FACTS vs FRAMING"
      title="What they agree on"
      subtitle="Consensus first, then the spin — the answer is assembled, not generated">
      <View>
        <Eyebrow n="A">Consensus · {config.consensus.length} facts</Eyebrow>
        <View style={{ backgroundColor: t.surface, borderWidth: 1, borderColor: t.border, borderRadius: r.md, padding: sp.md, gap: sp.sm }}>
          {config.consensus.map((fact, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: sp.sm, alignItems: 'flex-start' }}>
              <Text selectable style={{ color: t.favor, fontSize: s.sm, fontWeight: '800' }}>✓</Text>
              <Text selectable style={{ color: t.ink2, fontSize: s.base, flex: 1, lineHeight: s.base * 1.5 }}>
                {fact}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View>
        <Eyebrow n="B">Narrative spin · {byFrame.length} frames</Eyebrow>
        <View style={{ gap: sp.xs }}>
          {byFrame.map((b) => (
            <View
              key={b.frame}
              style={{
                backgroundColor: t.surface,
                borderWidth: 1,
                borderColor: t.border,
                borderRadius: r.sm,
                padding: sp.sm,
                flexDirection: 'row',
                gap: sp.sm,
                alignItems: 'center',
              }}>
              <View style={{ width: 116 }}>
                <Text selectable style={{ color: t.accent, fontSize: s.sm, fontWeight: '800', textTransform: 'uppercase' }}>
                  {b.frame}
                </Text>
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <View style={{ flexDirection: 'row', gap: sp.xs, flexWrap: 'wrap' }}>
                  {b.outlets.map((o) => (
                    <Thumb key={o.id} name={o.name} seed={outletIndex[o.id] ?? 0} size={18} />
                  ))}
                </View>
                <Text selectable style={{ color: t.ink2, fontSize: s.sm }}>
                  {b.outlets.map((o) => o.name).join(', ')}
                </Text>
                <Text selectable style={{ color: t.faint, fontSize: s.xs }}>
                  cue: {b.cue}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View>
        <Eyebrow n="C">Assembled brief</Eyebrow>
        <View style={{ backgroundColor: t.hero, borderRadius: r.md, padding: sp.md, gap: sp.sm }}>
          <Text selectable style={{ color: t.white, fontSize: s.base, lineHeight: s.base * 1.65 }}>
            {config.consensus[0]}. {config.consensus[1]}. {config.consensus[3]}. The disagreement is not over the count — it is over what the count means.
          </Text>
          <Text selectable style={{ color: '#9A9AA2', fontSize: s.xs, lineHeight: s.xs * 1.6 }}>
            Frames observed: {counts}. Built from the consensus list above by concatenation; no model call, no inferred claims.
          </Text>
        </View>
        <View style={{ flexDirection: 'row', gap: sp.xs, marginTop: sp.sm }}>
          <Tag tone="accent" soft>quora — comparison</Tag>
          <Tag tone="accent" soft>perplexity — cited answer</Tag>
          <Tag tone="ink" soft>ground news — blindspots</Tag>
        </View>
      </View>
    </Shell>
  );
}
