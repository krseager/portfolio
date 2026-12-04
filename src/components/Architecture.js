import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, space, useBreakpoint } from '../theme';
import { useInterval } from '../hooks';
import { HairlineGrid, Section, SectionHeading, Tag } from './ui';

const layers = [
  { k: 'App', items: ['React Native UI', 'Shared across clients'] },
  { k: 'Player API', items: ['One TypeScript API', 'Playback · DRM · Ads · Analytics'] },
  { k: 'Bridge', items: ['Turbo Modules', 'JSI', 'JNI', 'Objective-C++'] },
  { k: 'Native core', items: ['C++', 'Java', 'Objective-C'] },
  { k: 'Engines', items: ['AVPlayer', 'ExoPlayer', 'HLS.js', 'Shaka Player', 'Roku'] },
  { k: 'Devices', items: ['iOS', 'tvOS', 'Android', 'Fire TV', 'Vega OS', 'Tizen', 'webOS', 'Vizio', 'Web'] },
];

const designed = [
  'SSAI & SGAI on every device',
  'Player implementation for web TVs, consoles, and more',
  'Multi-key DRM with key rotation in one license request',
  'Overhauled player telemetry to understand and improve playback stability',
];

const partners = [
  { title: 'Client partners', who: 'DirecTV · Sony · media companies', body: 'Architecture proposals, scope, and estimates for streaming products.' },
  { title: 'Device platforms', who: 'Tizen · webOS · Vizio · Fire TV', body: 'Device-specific playback launches and fixes, some adopted upstream into Amazon’s ExoPlayer fork.' },
  { title: 'Ad tech', who: 'Yospace · SSAI · SGAI · CSAI', body: 'Yospace integration across DirecTV clients, and ad beaconing for Sling TV’s in-house ad stack.' },
  { title: 'Analytics', who: 'Conviva · New Relic · Grafana', body: 'Playback telemetry that teams can trust to make decisions.' },
  { title: 'Open source', who: 'HLS.js · ExoPlayer', body: 'Fixes and features shipped with the projects’ maintainers.' },
  { title: 'Internal teams', who: 'Backend · DRM · App', body: 'Integration with DirecTV’s in-house DRM, anti-piracy guidance, and cross-team rollouts.' },
];

const accents = [colors.sky, colors.pink, colors.fuchsia];

function Stack() {
  const { isMobile } = useBreakpoint();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useInterval(() => setActive((a) => (a + 1) % layers.length), 900, auto);

  return (
    <View style={styles.stackFrame}>
      <View dataSet={{ stage: true }} style={styles.stack}>
        <Text style={styles.stackTitle}>Cross-platform Video Player Library</Text>
        {layers.map((l, i) => {
          const on = i === active;
          const accent = accents[i % 3];
          return (
            <View key={l.k}>
              {i > 0 ? (
                <View style={styles.connector}>
                  <View style={[styles.connectorLine, { backgroundColor: i <= active ? accent : colors.hairlineStrong }]} />
                </View>
              ) : null}
              <Pressable
                onHoverIn={() => {
                  setAuto(false);
                  setActive(i);
                }}
                onPress={() => {
                  setAuto(false);
                  setActive(i);
                }}
                style={[
                  styles.layer,
                  { flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center' },
                  on && { boxShadow: `inset 0 0 0 1.5px ${accent}, 0 12px 20px -8px rgba(0,0,0,0.12)` },
                ]}
              >
                <Text style={[styles.layerKey, { color: on ? accent : colors.inkSoft, marginBottom: isMobile ? 6 : 0 }]}>{l.k}</Text>
                <View style={styles.chips}>
                  {l.items.map((it) => (
                    <View key={it} style={[styles.chip, on && { backgroundColor: colors.ink }]}>
                      <Text style={[styles.chipText, { color: on ? '#fff' : colors.inkBody }]}>{it}</Text>
                    </View>
                  ))}
                </View>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export default function Architecture() {
  const { isMobile, isDesktop } = useBreakpoint();
  return (
    <Section id="architecture">
      <SectionHeading
        eyebrow="Architecture & partnerships"
        color={colors.sky}
        lead="I design the systems behind playback and work across teams and companies to ship them."
      >
        Designed for every screen.
      </SectionHeading>

      <View style={{ flexDirection: isDesktop ? 'row' : 'column' }}>
        <View style={{ flex: isDesktop ? 1.2 : undefined, marginRight: isDesktop ? space.xxl : 0 }}>
          <Stack />
        </View>
        <View style={{ flex: isDesktop ? 1 : undefined, marginTop: isDesktop ? 0 : space.xl }}>
          <Text style={styles.label}>Designed and led</Text>
          <View style={styles.designedList}>
            {designed.map((d, i) => (
              <View key={d} style={styles.designedRow}>
                <Text style={[styles.designedNum, { color: accents[i % 3] }]}>{String(i + 1).padStart(2, '0')}</Text>
                <Text style={styles.designedText}>{d}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <Text style={[styles.label, { marginTop: 56, marginBottom: space.md }]}>Who I work with</Text>
      <HairlineGrid columns={isMobile ? 1 : isDesktop ? 3 : 2}>
        {partners.map((p, i) => (
          <View key={p.title} dataSet={{ card: true }} style={[styles.partner, { padding: isMobile ? space.lg : space.xl - 4 }]}>
            <View dataSet={{ accentBar: true }} style={[styles.accentBar, { backgroundColor: accents[i % 3] }]} />
            <Text role="heading" aria-level={3} style={styles.partnerTitle}>
              {p.title}
            </Text>
            <View style={{ flexDirection: 'row', marginTop: space.xs }}>
              <Tag tone={['sky', 'pink', 'grey'][i % 3]}>{p.who}</Tag>
            </View>
            <Text style={styles.partnerBody}>{p.body}</Text>
          </View>
        ))}
      </HairlineGrid>
    </Section>
  );
}

const styles = StyleSheet.create({
  stackFrame: { borderWidth: 8, borderColor: colors.hairline, borderRadius: 24 },
  stack: { borderRadius: 16, padding: space.lg },
  stackTitle: {
    fontFamily: fonts.mono,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.inkSoft,
    marginBottom: space.md,
  },
  connector: { height: 10, alignItems: 'center' },
  connectorLine: { width: 2, height: '100%' },
  layer: {
    backgroundColor: colors.canvas,
    borderRadius: 12,
    paddingHorizontal: space.md,
    paddingVertical: 10,
    boxShadow: 'inset 0 0 0 1px rgba(3,7,18,0.08)',
    transitionProperty: 'box-shadow',
    transitionDuration: '300ms',
  },
  layerKey: { fontFamily: fonts.mono, fontSize: 12, fontWeight: '600', letterSpacing: 1, textTransform: 'uppercase', width: 120 },
  chips: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', marginBottom: -4 },
  chip: {
    backgroundColor: colors.tagGrey,
    borderRadius: 9999,
    paddingHorizontal: 10,
    paddingVertical: 2,
    marginRight: 4,
    marginBottom: 4,
    transitionProperty: 'background-color',
    transitionDuration: '300ms',
  },
  chipText: { fontFamily: fonts.sans, fontSize: 12, fontWeight: '500', lineHeight: 20 },
  label: {
    fontFamily: fonts.mono,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.inkSoft,
  },
  designedList: { marginTop: space.sm, borderTopWidth: 1, borderTopColor: colors.hairline },
  designedRow: { flexDirection: 'row', alignItems: 'baseline', paddingVertical: space.md, borderBottomWidth: 1, borderBottomColor: colors.hairline },
  designedNum: { fontFamily: fonts.mono, fontSize: 12, fontWeight: '600', width: 36 },
  designedText: { flex: 1, fontFamily: fonts.sans, fontSize: 18, lineHeight: 28, fontWeight: '500', letterSpacing: -0.3, color: colors.ink },
  partner: { backgroundColor: colors.canvas, height: '100%' },
  accentBar: { position: 'absolute', top: 0, left: 0, right: 0, height: 3 },
  partnerTitle: { fontFamily: fonts.sans, fontSize: 20, lineHeight: 28, fontWeight: '500', letterSpacing: -0.4, color: colors.ink },
  partnerBody: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 24, color: colors.inkMuted, marginTop: space.sm },
});
