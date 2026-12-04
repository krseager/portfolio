import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, space, useBreakpoint } from '../theme';
import { useInView } from '../hooks';

export function Container({ children, style }) {
  const { isMobile } = useBreakpoint();
  return (
    <View style={[styles.container, { paddingHorizontal: isMobile ? space.lg : space.xxl }, style]}>
      {children}
    </View>
  );
}

export function Rule() {
  return <View style={styles.rule} />;
}

export function Section({ id, children }) {
  const { isMobile } = useBreakpoint();
  const [ref, inView] = useInView(0.08);
  return (
    <View nativeID={id} role="region" style={{ paddingVertical: isMobile ? 64 : space.section }}>
      <View ref={ref} dataSet={{ reveal: inView ? 'in' : 'out' }}>
        <Container>{children}</Container>
      </View>
    </View>
  );
}

export function Eyebrow({ color = colors.sky, children, style }) {
  return <Text style={[styles.eyebrow, { color }, style]}>{children}</Text>;
}

export function SectionHeading({ eyebrow, color, children, lead }) {
  const { isMobile } = useBreakpoint();
  const size = isMobile ? 32 : 40;
  return (
    <View style={{ marginBottom: isMobile ? space.xl : 56, maxWidth: 760 }}>
      <Eyebrow color={color}>{eyebrow}</Eyebrow>
      <Text role="heading" aria-level={2} style={[styles.heading, { fontSize: size, lineHeight: size * 1.1, letterSpacing: -size * 0.05 }]}>
        {children}
      </Text>
      {lead ? <Text style={styles.lead}>{lead}</Text> : null}
    </View>
  );
}

const tagTones = {
  sky: { backgroundColor: colors.tagSky, color: '#0077b0' },
  pink: { backgroundColor: colors.tagPink, color: '#c4157a' },
  grey: { backgroundColor: colors.tagGrey, color: colors.inkSoft },
};

export function Tag({ children, tone = 'grey' }) {
  const t = tagTones[tone];
  return (
    <View dataSet={{ tag: true }} style={[styles.tag, { backgroundColor: t.backgroundColor }]}>
      <Text style={[styles.tagText, { color: t.color }]}>{children}</Text>
    </View>
  );
}

export function Chip({ children }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{children}</Text>
    </View>
  );
}

export function Button({ href, children, variant = 'primary', download, external }) {
  const primary = variant === 'primary';
  const hrefAttrs = download
    ? { download: true }
    : external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : undefined;
  return (
    <Pressable
      href={href}
      hrefAttrs={hrefAttrs}
      role="link"
      style={({ hovered, focused }) => [
        styles.button,
        primary ? styles.buttonPrimary : styles.buttonSecondary,
        hovered && (primary ? { backgroundColor: '#1f2430' } : { backgroundColor: colors.canvasSoft }),
        focused && styles.focus,
      ]}
    >
      <Text style={[styles.buttonText, { color: primary ? colors.onPrimary : colors.ink }]}>{children}</Text>
    </Pressable>
  );
}

export function TextLink({ href, children, external, style }) {
  return (
    <Pressable
      href={href}
      hrefAttrs={external ? { target: '_blank', rel: 'noopener noreferrer' } : undefined}
      role="link"
      style={({ focused }) => [focused && styles.focus, { borderRadius: 2 }]}
    >
      {({ hovered }) => (
        <Text style={[styles.link, hovered && styles.linkHover, style]}>{children}</Text>
      )}
    </Pressable>
  );
}

export function Bullet({ children }) {
  return (
    <View style={styles.bulletRow}>
      <View style={styles.bulletMark} />
      <Text style={styles.bulletText}>{children}</Text>
    </View>
  );
}

export function HairlineGrid({ columns, children }) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <View style={styles.grid}>
      {items.map((child, i) => (
        <View key={i} style={[styles.gridCell, { width: `${100 / columns}%` }]}>
          {child}
        </View>
      ))}
    </View>
  );
}

export const text = StyleSheet.create({
  body: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 28, color: colors.inkBody },
  mono: { fontFamily: fonts.mono, fontSize: 13, lineHeight: 24, color: colors.inkSoft },
});

const styles = StyleSheet.create({
  container: { width: '100%', maxWidth: 1200, marginHorizontal: 'auto' },
  rule: { height: 1, backgroundColor: colors.hairline, width: '100%' },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: space.md,
  },
  heading: { fontFamily: fonts.sans, fontWeight: '500', color: colors.ink },
  lead: {
    fontFamily: fonts.sans,
    fontSize: 18,
    lineHeight: 32,
    color: colors.inkMuted,
    marginTop: space.lg,
  },
  tag: { borderRadius: radius.full, paddingHorizontal: 10, paddingVertical: 2 },
  tagText: { fontFamily: fonts.sans, fontSize: 12, fontWeight: '500', lineHeight: 20 },
  chip: {
    backgroundColor: colors.surfaceChip,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    height: 28,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  chipText: { fontFamily: fonts.mono, fontSize: 12, letterSpacing: 0.6, color: colors.inkBody },
  button: {
    height: 40,
    paddingHorizontal: space.md,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  buttonPrimary: { backgroundColor: colors.primary },
  buttonSecondary: { backgroundColor: colors.canvas, boxShadow: 'inset 0 0 0 1px rgba(3,7,18,0.1)' },
  buttonText: { fontFamily: fonts.sans, fontSize: 14, fontWeight: '600', lineHeight: 24 },
  focus: { outlineStyle: 'solid', outlineWidth: 2, outlineColor: colors.sky, outlineOffset: 2 },
  link: {
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 24,
    color: colors.inkMuted,
  },
  linkHover: { color: colors.ink },
  bulletRow: { flexDirection: 'row', marginTop: space.sm },
  bulletMark: { width: 10, height: 1, backgroundColor: colors.inkFaint, marginTop: 14, marginRight: space.sm },
  bulletText: { flex: 1, fontFamily: fonts.sans, fontSize: 16, lineHeight: 28, color: colors.inkBody },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: colors.hairline,
  },
  gridCell: { borderRightWidth: 1, borderBottomWidth: 1, borderColor: colors.hairline },
});
