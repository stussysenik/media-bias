import { useState } from 'react';
import { Text, View } from 'react-native';
import { s, sp, t } from '@parallax/design';
import { Shell } from '../../src/shell';
import { useTopicState } from '../../src/state';
import { claim, config, outletById, outletIndex, stances, visibleArticles } from '../../src/selectors';
import { AnnotatedText, CampChips, Card, Eyebrow, LinkPreview, PreviewArt, StanceChip, Tag, Thumb, useColumns } from '../../src/ui';

export default function FeedScreen() {
  const { activeCamps, toggleCamp, clearCamps } = useTopicState();
  const [open, setOpen] = useState<string | null>(null);
  const columns = useColumns();
  const articles = visibleArticles(activeCamps);

  return (
    <Shell
      eyebrow="01 / FEED — EVENT CLUSTERING"
      title={config.title}
      subtitle={`${config.subtitle} · ${config.outlets.length} outlets, one claim`}>
      <View style={{ gap: sp.sm }}>
        <CampChips camps={config.camps} active={activeCamps} onToggle={toggleCamp} onClear={clearCamps} />
        <Text selectable style={{ color: t.faint, fontSize: s.xs }}>
          Pick a lens — it is a config-defined axis, not a political camp.
        </Text>
      </View>

      <View>
        <Eyebrow n="01">{`Coverage · ${articles.length} articles`}</Eyebrow>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: sp.sm }}>
          {articles.map((a, i) => {
            const outlet = outletById[a.outletId];
            const stance = stances[a.id];
            const expanded = open === a.id;
            return (
              <View
                key={a.id}
                style={{ width: `${100 / columns - 2}%`, minWidth: columns > 1 ? 240 : undefined }}>
                <Card active={expanded} onPress={() => setOpen(expanded ? null : a.id)}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp.sm }}>
                      <Thumb name={outlet.name} seed={outletIndex[outlet.id] ?? 0} size={30} />
                      <Text selectable style={{ color: t.ink, fontSize: s.md, fontWeight: '800' }}>
                        {outlet.name}
                      </Text>
                    </View>
                    <Tag tone="ink">{outlet.camp}</Tag>
                  </View>
                  <Text selectable style={{ color: t.accent, fontSize: s.xs, fontWeight: '800', letterSpacing: 0.8, textTransform: 'uppercase' }}>
                    {a.frame}
                  </Text>
                  <View style={{ flexDirection: 'row', gap: sp.sm, alignItems: 'flex-start' }}>
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text selectable style={{ color: t.ink, fontSize: s.base, fontWeight: '700', lineHeight: s.base * 1.4 }}>
                        {a.headline}
                      </Text>
                      <Text selectable style={{ color: t.muted, fontSize: s.sm, lineHeight: s.sm * 1.5 }}>
                        {a.dek}
                      </Text>
                    </View>
                    <PreviewArt seed={i} width={56} height={56} label={`${outlet.name} preview image`} />
                  </View>
                  <View style={{ flexDirection: 'row', gap: sp.xs, alignItems: 'center', flexWrap: 'wrap' }}>
                    <StanceChip stance={stance.stance} />
                    <Tag soft tone={stance.evidence.length > 0 ? 'accent' : 'neutral'}>
                      {stance.evidence.length} cue{stance.evidence.length === 1 ? '' : 's'}
                    </Tag>
                  </View>
                  {expanded && (
                    <View style={{ gap: sp.sm, paddingTop: sp.sm, borderTopWidth: 1, borderTopColor: t.border }}>
                      <AnnotatedText text={a.body} lexicon={config.lexicon} />
                      <View style={{ gap: 2 }}>
                        {stance.evidence.map((e, k) => (
                          <Text key={k} selectable style={{ color: t.muted, fontSize: s.xs }}>
                            {e} · toward “{claim.text}”
                          </Text>
                        ))}
                        {stance.evidence.length === 0 && (
                          <Text selectable style={{ color: t.faint, fontSize: s.xs }}>
                            No stance cues — reported as neutral
                          </Text>
                        )}
                      </View>
                      <LinkPreview url={a.url} title={a.headline} snippet={a.dek} seed={i} />
                    </View>
                  )}
                </Card>
              </View>
            );
          })}
        </View>
      </View>
    </Shell>
  );
}
