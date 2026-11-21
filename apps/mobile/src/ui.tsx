import { Image, Linking, Pressable, Text, View, useWindowDimensions } from 'react-native';
import { markLoadedLanguage, type LoadedTerm, type Stance } from '@parallax/domain';
import { r, s, sp, reading, stanceColor, stanceMark, stanceSoft, t } from '@parallax/design';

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
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${name} outlet mark`}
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

/**
 * Deterministic, asset-free cover art for a source link. Same seed always
 * yields the same image, so a link looks identical in every view. No paid
 * image generation, no remote fetch, no bundled bitmap.
 */
function previewArtUri(seed: number) {
  const palettes = ['#1E1E24', '#2C2E3A', '#332A3A', '#233029', '#3A2E28', '#1E2A33'];
  const bg = palettes[seed % palettes.length];
  const accent = '#5B4BD6';
  const v = seed % 4;
  const W = 320;
  const H = 160;
  let art = '';
  if (v === 0) {
    const bars = [40, 72, 54, 96, 64]
      .map((h, i) => `<rect x="${24 + i * 56}" y="${H - h - 16}" width="28" height="${h}" rx="3" fill="#fff" opacity="0.16"/>`)
      .join('');
    art = `<circle cx="262" cy="44" r="52" fill="#fff" opacity="0.08"/>${bars}`;
  } else if (v === 1) {
    art =
      '<polygon points="0,120 320,40 320,90 0,170" fill="#fff" opacity="0.10"/>' +
      '<polygon points="0,150 320,70 320,104 0,184" fill="#fff" opacity="0.14"/>' +
      `<circle cx="60" cy="48" r="22" fill="${accent}" opacity="0.55"/>`;
  } else if (v === 2) {
    art =
      '<circle cx="160" cy="80" r="58" fill="none" stroke="#fff" stroke-width="2" opacity="0.22"/>' +
      '<circle cx="160" cy="80" r="38" fill="none" stroke="#fff" stroke-width="2" opacity="0.16"/>' +
      `<circle cx="160" cy="80" r="16" fill="${accent}" opacity="0.6"/>` +
      '<circle cx="218" cy="42" r="6" fill="#fff" opacity="0.5"/>';
  } else {
    const lines: string[] = [];
    for (let i = 1; i < 6; i += 1) {
      lines.push(`<line x1="${i * 53}" y1="0" x2="${i * 53}" y2="${H}" stroke="#fff" stroke-width="1" opacity="0.10"/>`);
    }
    for (let i = 1; i < 4; i += 1) {
      lines.push(`<line x1="0" y1="${i * 40}" x2="${W}" y2="${i * 40}" stroke="#fff" stroke-width="1" opacity="0.10"/>`);
    }
    art = `${lines.join('')}<rect x="106" y="52" width="108" height="56" rx="6" fill="${accent}" opacity="0.5"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${bg}"/>${art}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** A real <Image> preview, asset-free and deterministic per seed. */
export function PreviewArt({
  seed,
  width = '100%',
  height = 88,
  label = 'Article preview image',
}: {
  seed: number;
  width?: number | `${number}%`;
  height?: number;
  label?: string;
}) {
  return (
    <Image
      source={{ uri: previewArtUri(seed) }}
      resizeMode="cover"
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      style={{ width, height, borderRadius: r.xs, backgroundColor: t.hero }}
    />
  );
}

const hostOf = (url: string) =>
  url.replace(/^https?:\/\//, '').split('/')[0].replace(/^www\./, '').toUpperCase();

/** Familiar link-unfurl card: image, source domain, title, open affordance. */
export function LinkPreview({
  url,
  title,
  snippet,
  seed,
}: {
  url: string;
  title: string;
  snippet?: string;
  seed: number;
}) {
  const host = hostOf(url);
  return (
    <Pressable
      onPress={() => Linking.openURL(url)}
      accessibilityRole="link"
      accessibilityLabel={`Open source at ${host}`}
      style={({ pressed }) => ({
        borderWidth: 1,
        borderColor: t.border,
        borderRadius: r.sm,
        overflow: 'hidden',
        backgroundColor: t.surfaceAlt,
        opacity: pressed ? 0.7 : 1,
      })}>
      <PreviewArt seed={seed} height={78} label={`${host} preview image`} />
      <View style={{ gap: 2, padding: sp.sm }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: sp.xs }}>
          <View
            style={{
              width: 13,
              height: 13,
              borderRadius: 2,
              backgroundColor: t.ink,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text style={{ color: t.white, fontSize: 8, fontWeight: '800' }}>{host[0]}</Text>
          </View>
          <Text selectable style={{ color: t.muted, fontSize: s.xs, fontWeight: '700', letterSpacing: 0.5 }}>
            {host}
          </Text>
          <View style={{ flex: 1 }} />
          <Text style={{ color: t.accent, fontSize: s.sm, fontWeight: '800' }}>↗</Text>
        </View>
        <Text selectable numberOfLines={2} style={{ color: t.ink, fontSize: s.sm, fontWeight: '700', lineHeight: s.sm * 1.35 }}>
          {title}
        </Text>
        {snippet ? (
          <Text selectable numberOfLines={2} style={{ color: t.muted, fontSize: s.xs, lineHeight: s.xs * 1.5 }}>
            {snippet}
          </Text>
        ) : null}
      </View>
    </Pressable>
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
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!active }}
      style={({ pressed }) => [base, { opacity: pressed ? 0.65 : 1 }]}>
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
  // A shape travels with stance so colour-blind readers keep the polarity.
  const isStance = tone === 'favor' || tone === 'neutral' || tone === 'against';
  const mark = isStance ? stanceMark(tone) : '';
  return (
    <View style={{ backgroundColor: bg, borderWidth: soft ? 0 : 1, borderColor: t.border, borderRadius: r.xs, paddingHorizontal: sp.xs, paddingVertical: 2 }}>
      <Text selectable accessibilityLabel={`${mark}${children}`} style={{ color: fg, fontSize: s.xs, fontWeight: '700' }}>
        {mark}{children}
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
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            accessibilityLabel={o.label}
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
        accessibilityRole="button"
        accessibilityState={{ selected: active.length === 0 }}
        accessibilityLabel="All lenses"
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
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            accessibilityLabel={`${c.name} lens`}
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
  fontSize = reading.fontSize,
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
        {`${span.polarity === 'positive' ? '+ ' : '− '}${text.slice(span.start, span.end)}`}
      </Text>,
    );
    cursor = span.end;
  });
  if (cursor < text.length) parts.push(<Text key="tail">{text.slice(cursor)}</Text>);
  return (
    <Text
      selectable
      style={{ color, fontSize, lineHeight: reading.lineHeight, letterSpacing: reading.letterSpacing }}>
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
