import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, space, useBreakpoint } from '../theme';
import { Section, SectionHeading } from './ui';

const CAST_PATH =
  'M21 3H3c-1.1 0-2 .9-2 2v3h2V5h18v14h-7v2h7c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM1 18v3h3c0-1.66-1.34-3-3-3zm0-4v2c2.76 0 5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4v2c4.97 0 9 4.03 9 9h2c0-6.08-4.93-11-11-11z';
const AIRPLAY_PATH =
  'M6 22h12l-6-6zM21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4v-2H3V5h18v12h-4v2h4c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z';

const modes = {
  Chromecast: { path: CAST_PATH, accent: colors.sky, sender: 'Android', receiver: 'Living Room TV', line: 'Google Cast from phone, tablet, or browser.' },
  AirPlay: { path: AIRPLAY_PATH, accent: colors.fuchsia, sender: 'iPhone', receiver: 'Living Room Apple TV', line: 'AirPlay from iPhone, iPad, or Mac.' },
};

const PHASES = [1400, 1700, 1300, 4200];

function Icon({ path, size = 16, color = '#fff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ display: 'block' }}>
      <path d={path} fill={color} />
    </svg>
  );
}

export default function Cast() {
  const { isMobile, isDesktop } = useBreakpoint();
  const [mode, setMode] = useState('Chromecast');
  const [phase, setPhase] = useState(0);
  const [width, setWidth] = useState(0);
  const m = modes[mode];

  useEffect(() => setPhase(0), [mode]);
  useEffect(() => {
    const id = setTimeout(() => setPhase((p) => (p + 1) % PHASES.length), PHASES[phase]);
    return () => clearTimeout(id);
  }, [phase, mode]);

  const scale = width ? Math.min(1, (width - 32) / 520) : 1;
  const phoneW = 128 * scale;
  const phoneH = 256 * scale;
  const tvW = 300 * scale;
  const tvH = tvW * 0.5625;
  const casting = phase === 3;

  return (
    <Section id="cast">
      <SectionHeading eyebrow="Casting" color={colors.sky}>
        From phone to the big screen.
      </SectionHeading>

      <View style={{ flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'stretch' }}>
        <View style={{ width: isDesktop ? 300 : '100%', marginRight: isDesktop ? 56 : 0, marginBottom: isDesktop ? 0 : space.xl }}>
          <View role="tablist" style={styles.segment}>
            {Object.keys(modes).map((k) => {
              const active = k === mode;
              return (
                <Pressable
                  key={k}
                  role="tab"
                  aria-selected={active}
                  onPress={() => setMode(k)}
                  style={({ focused }) => [styles.segBtn, active && styles.segActive, focused && styles.focus]}
                >
                  <Icon path={modes[k].path} size={14} color={active ? '#fff' : colors.inkMuted} />
                  <Text style={[styles.segText, { color: active ? colors.onPrimary : colors.inkMuted }]}>{k}</Text>
                </Pressable>
              );
            })}
          </View>
          <Text key={mode} dataSet={{ panel: true }} style={styles.line}>
            {m.line}
          </Text>
        </View>

        <View style={[styles.stageFrame, { flex: isDesktop ? 1 : undefined }]}>
          <View
            dataSet={{ stage: true }}
            style={[styles.stage, { height: isMobile ? 280 : 360 }]}
            onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
          >
            {width ? (
              <View style={styles.scene}>
                <View style={[styles.phone, { width: phoneW, height: phoneH, borderRadius: 22 * scale, borderWidth: 6 * scale }]}>
                  {phase === 0 ? (
                    <View style={styles.phoneApp}>
                      <View style={styles.phoneTop}>
                        <Text style={[styles.phoneTitle, { fontSize: 10 * scale }]}>Now playing</Text>
                        <View dataSet={{ pulse: true }}>
                          <Icon path={m.path} size={14 * scale} color={m.accent} />
                        </View>
                      </View>
                      <View dataSet={{ video: true }} style={[styles.thumb, { height: phoneW * 0.5 }]} />
                      <View style={[styles.skeleton, { width: '80%' }]} />
                      <View style={[styles.skeleton, { width: '55%' }]} />
                    </View>
                  ) : null}
                  {phase === 1 || phase === 2 ? (
                    <View style={styles.phoneApp}>
                      <View style={{ flex: 1 }} />
                      <View dataSet={{ badge: true }} style={styles.sheet}>
                        <Text style={[styles.sheetTitle, { fontSize: 10 * scale }]}>{mode === 'AirPlay' ? 'AirPlay' : 'Cast to'}</Text>
                        {[m.receiver, 'Bedroom'].map((r, i) => (
                          <View key={r} style={[styles.sheetRow, i === 0 && { backgroundColor: phase === 2 ? m.accent : colors.hairline }]}>
                            <Icon path={m.path} size={11 * scale} color={i === 0 && phase === 2 ? '#fff' : colors.inkSoft} />
                            <Text
                              numberOfLines={1}
                              style={[styles.sheetText, { fontSize: 9 * scale, color: i === 0 && phase === 2 ? '#fff' : colors.ink }]}
                            >
                              {i === 0 && phase === 2 ? 'Connecting…' : r}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  ) : null}
                  {casting ? (
                    <View dataSet={{ badge: true }} style={[styles.phoneApp, styles.remote]}>
                      <Icon path={m.path} size={22 * scale} color={m.accent} />
                      <Text style={[styles.remoteText, { fontSize: 9 * scale }]} numberOfLines={2}>
                        Playing on {m.receiver}
                      </Text>
                      <View style={styles.remoteTrack}>
                        <View dataSet={{ castProgress: true }} style={[styles.remoteFill, { backgroundColor: m.accent }]} />
                      </View>
                      <Text style={[styles.remoteControls, { fontSize: 14 * scale }]}>⏮  ❚❚  ⏭</Text>
                    </View>
                  ) : null}
                </View>

                <View style={[styles.beam, { width: 72 * scale }]}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <View
                      key={i}
                      dataSet={{ beam: String(i), on: String(phase >= 2) }}
                      style={[styles.beamDot, { backgroundColor: phase >= 2 ? m.accent : colors.hairlineStrong }]}
                    />
                  ))}
                </View>

                <View style={{ alignItems: 'center' }}>
                  <View style={[styles.tv, { width: tvW, height: tvH, borderWidth: 7 * scale }]}>
                    {casting ? (
                      <View style={styles.video}>
                        <View dataSet={{ video: true }} style={styles.tvScene} />
                        <View style={styles.center}>
                          <View dataSet={{ badge: true }} style={styles.badge}>
                            <Icon path={m.path} size={12} />
                            <Text style={[styles.badgeText, { fontSize: 13 * Math.max(scale, 0.8) }]} numberOfLines={1}>
                              {mode === 'AirPlay' ? 'AirPlay' : 'Casting'} from {m.sender}
                            </Text>
                          </View>
                        </View>
                      </View>
                    ) : (
                      <View style={[styles.center, { backgroundColor: '#0b0f19' }]}>
                        <View dataSet={phase === 2 ? { pulse: true } : undefined}>
                          <Icon path={m.path} size={28 * scale} color={phase === 2 ? m.accent : 'rgba(255,255,255,0.5)'} />
                        </View>
                        <Text style={[styles.tvText, { fontSize: 11 * scale }]} numberOfLines={1}>
                          {phase === 2 ? 'Connecting…' : m.receiver}
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.neck} />
                  <View style={[styles.base, { width: tvW * 0.3 }]} />
                </View>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  segment: { flexDirection: 'row', padding: 4, borderRadius: radius.full, backgroundColor: colors.hairline, alignSelf: 'flex-start' },
  segBtn: { height: 34, paddingHorizontal: 16, borderRadius: radius.full, flexDirection: 'row', alignItems: 'center' },
  segActive: { backgroundColor: colors.ink },
  segText: { fontFamily: fonts.sans, fontSize: 14, fontWeight: '600', marginLeft: 8 },
  focus: { outlineStyle: 'solid', outlineWidth: 2, outlineColor: colors.sky, outlineOffset: 2 },
  line: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 26, color: colors.inkMuted, marginTop: space.lg },
  stageFrame: { borderWidth: 8, borderColor: colors.hairline, borderRadius: 24 },
  stage: { borderRadius: 16, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  scene: { flexDirection: 'row', alignItems: 'center' },
  phone: {
    backgroundColor: colors.canvas,
    borderColor: '#0b0f19',
    overflow: 'hidden',
    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.15), 0 8px 10px -6px rgba(0,0,0,0.1)',
  },
  phoneApp: { flex: 1, padding: 8 },
  phoneTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6, marginBottom: 8 },
  phoneTitle: { fontFamily: fonts.sans, fontWeight: '600', color: colors.ink },
  thumb: { borderRadius: 6, overflow: 'hidden', marginBottom: 8 },
  skeleton: { height: 6, borderRadius: 3, backgroundColor: colors.hairline, marginBottom: 5 },
  sheet: { backgroundColor: colors.canvas, borderRadius: 10, padding: 6, boxShadow: '0 -4px 16px rgba(0,0,0,0.08)' },
  sheetTitle: { fontFamily: fonts.sans, fontWeight: '600', color: colors.ink, marginBottom: 6, marginLeft: 2 },
  sheetRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 6, paddingHorizontal: 6, paddingVertical: 5, marginBottom: 3 },
  sheetText: { fontFamily: fonts.sans, fontWeight: '500', marginLeft: 6, flex: 1 },
  remote: { backgroundColor: '#0b0f19', alignItems: 'center', justifyContent: 'center' },
  remoteText: { fontFamily: fonts.sans, color: '#fff', textAlign: 'center', marginTop: 8, fontWeight: '500' },
  remoteTrack: { width: '80%', height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.2)', marginTop: 12, overflow: 'hidden' },
  remoteFill: { height: '100%', width: '100%' },
  remoteControls: { color: '#fff', marginTop: 10, fontFamily: fonts.sans },
  beam: { flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center', marginHorizontal: 8 },
  beamDot: { width: 6, height: 6, borderRadius: 3 },
  tv: {
    backgroundColor: '#0b0f19',
    borderColor: '#0b0f19',
    borderRadius: 8,
    overflow: 'hidden',
    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.18), 0 8px 10px -6px rgba(0,0,0,0.12)',
  },
  video: { flex: 1, overflow: 'hidden' },
  tvScene: { position: 'absolute', width: 800, height: 500, left: '50%', top: '50%', marginLeft: -400, marginTop: -250 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tvText: { fontFamily: fonts.mono, color: 'rgba(255,255,255,0.6)', marginTop: 8 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999,
    backgroundColor: 'rgba(3,7,18,0.4)',
    backdropFilter: 'blur(8px)',
    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.18)',
  },
  badgeText: { fontFamily: fonts.sans, fontWeight: '600', color: '#fff', marginLeft: 6 },
  neck: { width: 12, height: 10, backgroundColor: '#1f2430' },
  base: { height: 4, borderRadius: 2, backgroundColor: '#1f2430' },
});
