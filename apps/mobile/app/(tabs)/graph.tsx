import { useMemo } from 'react';
import { Text, View } from 'react-native';
import { s, sp, t, r } from '@parallax/design';
import { Shell } from '../../src/shell';
import { useTopicState } from '../../src/state';
import { blindspotsFor, config, graph, outletById, outletIndex } from '../../src/selectors';
import { CampChips, Eyebrow, Tag, Thumb } from '../../src/ui';

const idByName: Record<string, number> = Object.fromEntries(
  config.outlets.map((o, i) => [o.name, i]),
);

export default function GraphScreen() {
  const { activeCamps, toggleCamp, clearCamps } = useTopicState();
  const lens = activeCamps.length ? activeCamps : ['trade'];
  const spots = useMemo(() => blindspotsFor(lens), [lens.join('|')]);

  return (
    <Shell
      eyebrow="04 / GRAPH — NETWORK + INFORMATION RETRIEVAL"
      title="Who carries a frame"
      subtitle="Propagation paths, then the stories your lens never sees">
      <View>
        <Eyebrow n="A">Amplification · {graph.length} frames</Eyebrow>
        <View style={{ gap: sp.xs }}>
          {graph.map((g) => (
            <View
              key={g.frame}
              style={{
                backgroundColor: t.surface,
                borderWidth: 1,
                borderColor: t.border,
                borderRadius: r.sm,
                padding: sp.sm,
                gap: sp.xs,
              }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp.sm }}>
                <Text selectable style={{ color: t.accent, fontSize: s.sm, fontWeight: '800', textTransform: 'uppercase', width: 116 }}>
                  {g.frame}
                </Text>
                <Tag tone="ink" soft>origin</Tag>
                <Thumb
                  name={outletById[g.originId]?.name ?? g.originId}
                  seed={outletIndex[g.originId] ?? 0}
                  size={18}
                />
                <Text selectable style={{ color: t.ink, fontSize: s.sm, fontWeight: '800' }}>
                  {outletById[g.originId]?.name ?? g.originId}
                </Text>
                <Text selectable style={{ color: t.faint, fontSize: s.sm }}>→</Text>
                <View style={{ flex: 1, flexDirection: 'row', gap: sp.xs, alignItems: 'center', flexWrap: 'wrap' }}>
                  {g.amplifiers.map((id) => (
                    <Thumb
                      key={id}
                      name={outletById[id]?.name ?? id}
                      seed={outletIndex[id] ?? 0}
                      size={18}
                    />
                  ))}
                  <Text selectable style={{ color: t.ink2, fontSize: s.sm }}>
                    {g.amplifiers.map((id) => outletById[id]?.name ?? id).join(', ') || 'no pickup yet'}
                  </Text>
                </View>
              </View>
              <Text selectable style={{ color: t.faint, fontSize: s.xs }}>
                {g.articleIds.length} article{g.articleIds.length === 1 ? '' : 's'} in this path
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View>
        <Eyebrow n="B">Blindspots · {spots.length} outside your lens</Eyebrow>
        <CampChips camps={config.camps} active={activeCamps} onToggle={toggleCamp} onClear={clearCamps} />
        <Text selectable style={{ color: t.faint, fontSize: s.xs, marginVertical: sp.sm }}>
          {activeCamps.length === 0 ? 'Default lens: Trade. Pick another to recompute.' : 'Recomputed from the active lens.'}
        </Text>
        <View style={{ gap: sp.xs }}>
          {spots.length === 0 && (
            <Text selectable style={{ color: t.muted, fontSize: s.sm }}>
              No uncovered frames for this lens.
            </Text>
          )}
          {spots.map((spot, i) => (
            <View
              key={i}
              style={{
                backgroundColor: t.surface,
                borderLeftWidth: 2,
                borderLeftColor: t.accent,
                borderWidth: 1,
                borderColor: t.border,
                borderRadius: r.sm,
                padding: sp.sm,
                gap: 2,
              }}>
              <View style={{ flexDirection: 'row', gap: sp.xs, alignItems: 'center' }}>
                <Tag tone="accent" soft>{spot.camp.name}</Tag>
                <Tag tone="ink">{spot.frame}</Tag>
                {spot.outletNames.map((name) => (
                  <Thumb key={name} name={name} seed={idByName[name] ?? 0} size={16} />
                ))}
              </View>
              <Text selectable style={{ color: t.ink2, fontSize: s.sm, lineHeight: s.sm * 1.5 }}>
                {spot.headline}
              </Text>
              <Text selectable style={{ color: t.faint, fontSize: s.xs }}>
                {spot.outletNames.join(', ')}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </Shell>
  );
}
