import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, space, useBreakpoint } from '../theme';
import { HairlineGrid, Section, SectionHeading, Tag } from './ui';

const systems = [
  {
    name: 'Widevine',
    accent: colors.sky,
    tone: 'sky',
    platforms: 'Android · Fire TV · Vega OS · Chrome · Tizen · webOS · Vizio',
    body: 'Security levels, license efficiency, and session management across mobile, web, and smart TVs.',
    shipped: ['80% fewer license requests', 'Security-level-aware 4K', 'Multi-key & key rotation in one license request', 'CDM session limits on smart TVs'],
  },
  {
    name: 'FairPlay',
    accent: colors.fuchsia,
    tone: 'pink',
    platforms: 'iOS · iPadOS · tvOS · Safari',
    body: 'Content key sessions, multi-key streams, and error recovery across Apple devices and the web.',
    shipped: ['FairPlay in Safari', 'Multi-key encryption on tvOS', 'Key-session recovery'],
  },
];

export default function Drm() {
  const { isMobile } = useBreakpoint();
  return (
    <Section id="drm">
      <SectionHeading eyebrow="Content protection" color={colors.fuchsia}>
        Widevine and FairPlay, in production.
      </SectionHeading>
      <HairlineGrid columns={isMobile ? 1 : 2}>
        {systems.map((s) => (
          <View key={s.name} dataSet={{ card: true }} style={[styles.card, { padding: isMobile ? space.lg : space.xxl }]}>
            <View dataSet={{ accentBar: true }} style={[styles.accentBar, { backgroundColor: s.accent }]} />
            <View style={styles.head}>
              <View style={[styles.lock, { borderColor: s.accent }]}>
                <View style={[styles.lockShackle, { borderColor: s.accent }]} />
                <View style={[styles.lockBody, { backgroundColor: s.accent }]} />
              </View>
              <Text role="heading" aria-level={3} style={styles.name}>
                {s.name}
              </Text>
            </View>
            <Text style={styles.platforms}>{s.platforms}</Text>
            <Text style={styles.body}>{s.body}</Text>
            <View style={styles.tagWrap}>
              {s.shipped.map((t) => (
                <View key={t} style={styles.tagItem}>
                  <Tag tone={s.tone}>{t}</Tag>
                </View>
              ))}
            </View>
          </View>
        ))}
      </HairlineGrid>
    </Section>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.canvas, height: '100%' },
  accentBar: { position: 'absolute', top: 0, left: 0, right: 0, height: 3 },
  head: { flexDirection: 'row', alignItems: 'center' },
  lock: { width: 28, height: 28, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginRight: space.sm },
  lockShackle: { width: 8, height: 6, borderWidth: 1.5, borderBottomWidth: 0, borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  lockBody: { width: 12, height: 8, borderRadius: 2 },
  name: { fontFamily: fonts.sans, fontSize: 28, lineHeight: 36, fontWeight: '500', letterSpacing: -0.9, color: colors.ink },
  platforms: { fontFamily: fonts.mono, fontSize: 12, lineHeight: 20, color: colors.inkSoft, marginTop: space.md },
  body: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 26, color: colors.inkMuted, marginTop: space.xs },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: space.lg },
  tagItem: { marginRight: 6, marginBottom: 6 },
});
