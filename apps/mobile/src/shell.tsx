import { ScrollView, Text, View } from 'react-native';
import { s, sp, t } from '@parallax/design';
import { config } from './selectors';
import { Brand, Tag } from './ui';

export function ShellHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <View style={{ gap: sp.md }}>
      <Brand right={<Tag tone="accent" soft>PROTOTYPE</Tag>} />
      <View style={{ height: 1, backgroundColor: t.border }} />
      <View style={{ gap: sp.xs }}>
        <Text selectable style={{ color: t.accent, fontSize: s.xs, fontWeight: '800', letterSpacing: 1.2 }}>
          {eyebrow}
        </Text>
        <Text selectable style={{ color: t.ink, fontSize: 30, fontWeight: '800', letterSpacing: -0.8 }}>
          {title}
        </Text>
        <Text selectable style={{ color: t.muted, fontSize: s.base }}>
          {subtitle}
        </Text>
        <Text selectable style={{ color: t.faint, fontSize: s.xs, marginTop: sp.xs }}>
          {config.timestamp} · {config.provenance}
        </Text>
      </View>
    </View>
  );
}

export function Shell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: t.bg }}
      contentContainerStyle={{ padding: sp.lg, paddingBottom: 48, gap: sp.xl }}>
      <ShellHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />
      {children}
    </ScrollView>
  );
}
