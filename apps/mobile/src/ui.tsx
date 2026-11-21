import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { markLoadedLanguage, type LoadedTerm, type Stance } from '@parallax/domain';
import { r, s, sp, stanceColor, stanceSoft, t } from '@parallax/design';

export function Brand({ right }: { right?: React.ReactNode }) {
  return (
    <View style={{ gap: sp.sm }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp.sm }}>
        <View
          style={{
            width: 18,
            height: 18,
            borderRadius: r.xs,
            backgroundColor: t.ink,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text style={{ color: t.white, fontSize: s.xs, fontWeight: '800' }}>P</Text>
        </View>
        <Text selectable style={{ color: t.ink, fontSize: s.sm, fontWeight: '800', letterSpacing: 1.4 }}>
          PARALLAX
        </Text>
        {right}
      </View>
    </View>
  );
}

export function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp.sm, marginBottom: sp.md }}>
      <Text selectable style={{ color: t.accent, fontSize: s.xs, fontWeight: '800', fontVariant: ['tabular-nums'] }}>
        {n}
      </Text>
      <Text selectable style={{ color: t.muted, fontSize: s.xs, fontWeight: '700', letterSpacing: 1.1, textTransform: 'uppercase' }}>
        {children}
      </Text>
      <View style={{ height: 1, flex: 1, backgroundColor: t.border }} />
    </View>
  );
}

/**
 * Asset-free outlet identity tile. One deterministic mark per outlet, reused
 * in every view so a source looks the same wherever it appears.
 */
export function Thumb({ name, seed, size = 40 }: { name: string; seed: number; size?: number }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  const bg = [t.hero, '#2A2A32', t.ink][seed % 3];
  const variant = seed % 4;
  const line = { position: 'absolute' as const, backgroundColor: 'rgba(255,255,255,0.30)' };
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: r.sm,
        backgroundColor: bg,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      {variant === 0 && (
        <View style={{ ...line, left: size * 0.16, right: size * 0.16, top: size * 0.2, height: 1 }} />
      )}
      {variant === 1 && <View style={{ ...line, left: 0, right: 0, top: size * 0.5, height: 1 }} />}
      {variant === 2 && (
        <>
          <View style={{ ...line, left: size * 0.16, top: size * 0.2, width: 1, bottom: size * 0.2 }} />
          <View style={{ ...line, right: size * 0.16, top: size * 0.2, width: 1, bottom: size * 0.2 }} />
        </>
      )}
      {variant === 3 && (
        <View
          style={{
            position: 'absolute',
            width: size * 0.7,
            height: size * 0.7,
            borderRadius: size * 0.35,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.28)',
          }}
        />
      )}
      <Text
        style={{
          color: t.white,
          fontSize: Math.max(9, Math.round(size * 0.34)),
          fontWeight: '800',
          letterSpacing: -0.4,
        }}>
        {initials}
      </Text>
    </View>
  );
}

export function Card({
  children,
  onPress,
  active,
  style,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  active?: boolean;
  style?: object;
}) {
  const base = {
    backgroundColor: t.surface,
    borderWidth: 1,
    borderColor: active ? t.accent : t.border,
    borderRadius: r.md,
    padding: sp.md,
    gap: sp.sm,
    ...style,
  };
  if (!onPress) return <View style={base}>{children}</View>;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [base, { opacity: pressed ? 0.65 : 1 }]}>
      {children}
    </Pressable>
  );
}

export function Tag({
  children,
  tone = 'neutral',
  soft,
}: {
  children: React.ReactNode;
  tone?: 'ink' | 'accent' | Stance | 'neutral';
  soft?: boolean;
}) {
  const fg = tone === 'ink' ? t.ink : tone === 'accent' ? t.accent : stanceColor(tone);
  const bg = soft ? (tone === 'ink' ? t.neutralSoft : tone === 'accent' ? t.accentSoft : stanceSoft(tone)) : 'transparent';
  return (
    <View style={{ backgroundColor: bg, borderWidth: soft ? 0 : 1, borderColor: t.border, borderRadius: r.xs, paddingHorizontal: sp.xs, paddingVertical: 2 }}>
      <Text selectable style={{ color: fg, fontSize: s.xs, fontWeight: '700' }}>
        {children}
      </Text>
    </View>
  );
}

export function StanceChip({ stance }: { stance: Stance }) {
  return <Tag tone={stance} soft>{stance}</Tag>;
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: sp.xs }}>
      {options.map((o) => {
        const on = o.id === value;
        return (
          <Pressable
            key={o.id}
            onPress={() => onChange(o.id)}
            style={{
              backgroundColor: on ? t.ink : t.surface,
              borderColor: on ? t.ink : t.border,
              borderWidth: 1,
              borderRadius: r.sm,
              paddingHorizontal: sp.sm,
              paddingVertical: sp.xs,
            }}>
            <Text style={{ color: on ? t.white : t.ink2, fontSize: s.sm, fontWeight: '700' }}>
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function CampChips({
  camps,
  active,
  onToggle,
  onClear,
}: {
  camps: { id: string; name: string }[];
  active: string[];
  onToggle: (id: string) => void;
  onClear: () => void;
}) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: sp.xs, alignItems: 'center' }}>
      <Text selectable style={{ color: t.muted, fontSize: s.xs, fontWeight: '700' }}>
        LENS
      </Text>
      <Pressable
        onPress={onClear}
        style={{
          backgroundColor: active.length === 0 ? t.ink : t.surface,
          borderColor: active.length === 0 ? t.ink : t.border,
          borderWidth: 1,
          borderRadius: r.sm,
          paddingHorizontal: sp.sm,
          paddingVertical: sp.xs,
        }}>
        <Text style={{ color: active.length === 0 ? t.white : t.ink2, fontSize: s.sm, fontWeight: '700' }}>
          All
        </Text>
      </Pressable>
      {camps.map((c) => {
        const on = active.includes(c.id);
        return (
          <Pressable
            key={c.id}
            onPress={() => onToggle(c.id)}
            style={{
              backgroundColor: on ? t.accentSoft : t.surface,
              borderColor: on ? t.accent : t.border,
              borderWidth: 1,
              borderRadius: r.sm,
              paddingHorizontal: sp.sm,
              paddingVertical: sp.xs,
            }}>
            <Text style={{ color: on ? t.accent : t.ink2, fontSize: s.sm, fontWeight: '700' }}>
              {c.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Renders text with loaded-language spans underlined in the stance colour. */
export function AnnotatedText({
  text,
  lexicon,
  fontSize = s.base,
  color = t.ink2,
}: {
  text: string;
  lexicon: LoadedTerm[];
  fontSize?: number;
  color?: string;
}) {
  const spans = markLoadedLanguage(text, lexicon);
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  spans.forEach((span, i) => {
    if (span.start < cursor) return;
    if (span.start > cursor) {
      parts.push(<Text key={`p${i}`}>{text.slice(cursor, span.start)}</Text>);
    }
    parts.push(
      <Text
        key={`m${i}`}
        selectable
        style={{
          color: span.polarity === 'positive' ? t.favor : t.against,
          fontWeight: '700',
          backgroundColor: span.polarity === 'positive' ? t.favorSoft : t.againstSoft,
          borderRadius: r.xs,
        }}>
        {text.slice(span.start, span.end)}
      </Text>,
    );
    cursor = span.end;
  });
  if (cursor < text.length) parts.push(<Text key="tail">{text.slice(cursor)}</Text>);
  return (
    <Text selectable style={{ color, fontSize, lineHeight: fontSize * 1.55 }}>
      {parts}
    </Text>
  );
}

export function useColumns() {
  const { width } = useWindowDimensions();
  if (width >= 1100) return 3;
  if (width >= 680) return 2;
  return 1;
}

export function Rule() {
  return <View style={{ height: 1, backgroundColor: t.border }} />;
}
