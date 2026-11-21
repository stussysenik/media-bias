import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { s, sp, t, r, stanceColor, stanceSoft } from '@parallax/design';
import { markLoadedLanguage, type Stance } from '@parallax/domain';
import { Shell } from '../../src/shell';
import { articleById, claim, config, outletById, outletIndex, stances } from '../../src/selectors';
import { AnnotatedText, Eyebrow, Tag, Thumb } from '../../src/ui';

const lanes: Stance[] = ['favor', 'neutral', 'against'];

export default function LensScreen() {
  const [selected, setSelected] = useState(config.articles[5].id);
  const article = articleById[selected];
  const spans = markLoadedLanguage(
    `${article.headline} ${article.dek} ${article.body}`,
    config.lexicon,
  );
  const found = [...new Set(spans.map((x) => x.term))];

  return (
    <Shell
      eyebrow="02 / LENS — NLP + STANCE DETECTION"
      title="How the words move"
      subtitle="Loaded language marked; stance resolved toward one named claim">
      <View>
        <Eyebrow n="A">Target claim</Eyebrow>
        <View style={{ backgroundColor: t.hero, borderRadius: r.md, padding: sp.md }}>
          <Text selectable style={{ color: t.white, fontSize: s.md, fontWeight: '700', lineHeight: s.md * 1.5 }}>
            “{claim.text}”
          </Text>
          <Text selectable style={{ color: '#9A9AA2', fontSize: s.xs, marginTop: sp.sm }}>
            favor cues: {claim.favor.join(', ')} · against cues: {claim.against.join(', ')}
          </Text>
        </View>
      </View>

      <View>
        <Eyebrow n="B">Loaded-language scan</Eyebrow>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', gap: sp.xs }}>
            {config.articles.map((a) => {
              const on = a.id === selected;
              return (
                <Pressable
                  key={a.id}
                  onPress={() => setSelected(a.id)}
                  style={{
                    backgroundColor: on ? t.ink : t.surface,
                    borderColor: on ? t.ink : t.border,
                    borderWidth: 1,
                    borderRadius: r.sm,
                    paddingHorizontal: sp.sm,
                    paddingVertical: sp.xs,
                  }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp.xs }}>
                    <Thumb name={outletById[a.outletId].name} seed={outletIndex[a.outletId] ?? 0} size={14} />
                    <Text style={{ color: on ? t.white : t.ink2, fontSize: s.sm, fontWeight: '700' }}>
                      {outletById[a.outletId].name}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
        <View style={{ backgroundColor: t.surface, borderWidth: 1, borderColor: t.border, borderRadius: r.md, padding: sp.md, marginTop: sp.sm, gap: sp.sm }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp.sm }}>
            <Thumb name={outletById[article.outletId].name} seed={outletIndex[article.outletId] ?? 0} size={28} />
            <View>
              <Text selectable style={{ color: t.ink, fontSize: s.sm, fontWeight: '800' }}>
                {outletById[article.outletId].name}
              </Text>
              <Text selectable style={{ color: t.accent, fontSize: s.xs, textTransform: 'uppercase' }}>
                {article.frame}
              </Text>
            </View>
          </View>
          <Text selectable style={{ color: t.ink, fontSize: s.md, fontWeight: '800' }}>
            {article.headline}
          </Text>
          <AnnotatedText text={`${article.dek} ${article.body}`} lexicon={config.lexicon} fontSize={s.base} />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: sp.xs, paddingTop: sp.sm, borderTopWidth: 1, borderTopColor: t.border }}>
            {found.length === 0 && (
              <Text selectable style={{ color: t.faint, fontSize: s.xs }}>No loaded terms in this article</Text>
            )}
            {found.map((term) => {
              const polarity = spans.find((x) => x.term === term)?.polarity ?? 'negative';
              return (
                <Tag key={term} tone={polarity === 'positive' ? 'favor' : 'against'} soft>
                  {term}
                </Tag>
              );
            })}
          </View>
        </View>
      </View>

      <View>
        <Eyebrow n="C">Stance toward the claim — all outlets</Eyebrow>
        <View style={{ flexDirection: 'row', gap: sp.sm }}>
          {lanes.map((lane) => {
            const items = config.articles.filter((a) => stances[a.id].stance === lane);
            return (
              <View
                key={lane}
                style={{
                  flex: 1,
                  backgroundColor: stanceSoft(lane),
                  borderRadius: r.md,
                  padding: sp.sm,
                  gap: sp.xs,
                  minHeight: 120,
                }}>
                <Text selectable style={{ color: stanceColor(lane), fontSize: s.xs, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase' }}>
                  {lane} · {items.length}
                </Text>
                {items.map((a) => (
                  <View key={a.id} style={{ flexDirection: 'row', gap: sp.xs, alignItems: 'center' }}>
                    <Thumb name={outletById[a.outletId].name} seed={outletIndex[a.outletId] ?? 0} size={16} />
                    <Text selectable style={{ color: t.ink2, fontSize: s.sm, flex: 1 }}>
                      {outletById[a.outletId].name}
                      <Text style={{ color: t.faint }}> · {stances[a.id].evidence.join(' ') || 'no cues'}</Text>
                    </Text>
                  </View>
                ))}
              </View>
            );
          })}
        </View>
        <Text selectable style={{ color: t.faint, fontSize: s.xs, marginTop: sp.sm }}>
          Deterministic: cue counts over a fixed lexicon, never a model-generated label.
        </Text>
      </View>
    </Shell>
  );
}
