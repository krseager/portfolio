import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, space } from '../theme';
import { useInterval } from '../hooks';

export const VARIANT_MS = 1300;

export const devices = [
  {
    key: 'tv',
    label: 'Smart TV',
    word: 'TV',
    mbps: 18,
    variants: [
      { platform: 'Samsung Tizen', drm: 'Widevine', res: '2160p' },
      { platform: 'LG webOS', drm: 'Widevine', res: '2160p' },
      { platform: 'Vizio SmartCast', drm: 'Widevine', res: '2160p' },
    ],
  },
  {
    key: 'stb',
    label: 'Set-top box',
    word: 'set-top box',
    mbps: 16,
    variants: [
      { platform: 'Apple TV', drm: 'FairPlay', res: '2160p' },
      { platform: 'Fire TV', drm: 'Widevine', res: '2160p' },
      { platform: 'Vega OS', drm: 'Widevine', res: '1080p' },
      { platform: 'Roku', drm: 'Widevine', res: '2160p' },
      { platform: 'Android TV', drm: 'Widevine', res: '2160p' },
      { platform: 'Chromecast', drm: 'Widevine', res: '1080p' },
    ],
  },
  {
    key: 'phone',
    label: 'Phone',
    word: 'phone',
    mbps: 6,
    variants: [
      { platform: 'iOS', drm: 'FairPlay', res: '1080p' },
      { platform: 'Android', drm: 'Widevine', res: '1080p' },
    ],
  },
  {
    key: 'tablet',
    label: 'Tablet',
    word: 'tablet',
    mbps: 8,
    variants: [
      { platform: 'iPadOS', drm: 'FairPlay', res: '1440p' },
      { platform: 'Android', drm: 'Widevine', res: '1440p' },
    ],
  },
  {
    key: 'web',
    label: 'Browser',
    word: 'browser',
    mbps: 7,
    variants: [
      { platform: 'Chrome', drm: 'Widevine', res: '1080p' },
      { platform: 'Safari', drm: 'FairPlay', res: '1080p' },
    ],
  },
  {
    key: 'console',
    label: 'Console',
    word: 'console',
    mbps: 16,
    variants: [{ platform: 'PlayStation', drm: 'Widevine', res: '2160p' }],
  },
];

export const dwellFor = (i) => Math.max(3600, devices[i].variants.length * VARIANT_MS + 500);

function frameFor(key, W, H) {
  const aw = W - 48;
  const ah = H - 80;
  if (key === 'phone') {
    const h = ah + 30;
    return { w: h * 0.48, h, r: 34, b: 9 };
  }
  if (key === 'tablet') {
    const w = Math.min(ah * 0.95 * (4 / 3), aw * 0.8);
    return { w, h: w * 0.75, r: 24, b: 12 };
  }
  if (key === 'web') {
    const w = Math.min(aw, ah * 1.55);
    return { w, h: w / 1.55, r: 10, b: 1 };
  }
  const w = Math.min(aw, ah * (16 / 9));
  return { w, h: w * (9 / 16), r: 8, b: 8 };
}

const CONTENT = ['LIVE', 'VOD', 'RECORDED'];
const AD_MARKERS = [0.22, 0.58, 0.83];

export default function HeroPlayer({ index, onSelect, height }) {
  const device = devices[index];
  const [width, setWidth] = useState(0);
  const [variant, setVariant] = useState(0);
  const [contentIdx, setContentIdx] = useState(0);
  const content = CONTENT[contentIdx];
  const [tick, setTick] = useState({ progress: 0.12, buffered: 0.2, mbps: device.mbps, buffer: 14.2 });

  useInterval(
    () =>
      setTick((t) => {
        const progress = t.progress >= 0.95 ? 0.05 : t.progress + 0.0025;
        const target = devices[index].mbps;
        const mbps = Math.max(2, t.mbps + (target - t.mbps) * 0.3 + (Math.random() - 0.5) * 1.6);
        return {
          progress,
          buffered: Math.min(1, progress + 0.06 + Math.random() * 0.04),
          mbps,
          buffer: Math.min(24, Math.max(8, t.buffer + (Math.random() - 0.45) * 0.8)),
        };
      }),
    250
  );

  useEffect(() => setVariant(0), [index]);
  useInterval(() => setContentIdx((c) => (c + 1) % CONTENT.length), 2200);
  useInterval(() => setVariant((v) => (v + 1) % device.variants.length), VARIANT_MS, device.variants.length > 1);

  const f = width ? frameFor(device.key, width, height) : { w: 0, h: 0, r: 8, b: 8 };
  const isWeb = device.key === 'web';
  const v = device.variants[variant] || device.variants[0];
  const compact = f.w < 250;
  const innerW = f.w - 2 * f.b;
  const narrow = innerW < 170;
  const inset = Math.max(narrow ? 6 : 10, Math.round((f.r - f.b) * 0.4));
  const statPad = narrow ? 6 : 8;
  const keyPad = narrow ? 5 : 8;
  const fontSize = Math.min(compact ? 8.5 : 10, (innerW - 2 * inset - 2 * statPad) / ((keyPad + 9) * 0.6));
  const lineH = Math.round(fontSize * 1.4);
  const badgeH = (f.w < 200 ? 13 : 16) * 1.25 + 12;
  const innerH = f.h - 2 * f.b - (device.key === 'web' ? 26 : 0);
  const ctlPad = Math.max(12, Math.round((f.r - f.b) * 0.45));
  const ctlFont = narrow ? { fontSize: 8, letterSpacing: 0.4 } : null;
  const statsTop = inset + 12;
  const statLines = [5, 3].find((n) => innerH >= statsTop + n * lineH + 8 + badgeH + 36) ?? 2;
  const statsBottom = statsTop + statLines * lineH;
  const clearStats = (innerH - badgeH) / 2 < statsBottom + 8;

  return (
    <View>
      <View style={styles.stageFrame}>
        <View
          dataSet={{ stage: true }}
          style={[styles.stage, { height }]}
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        >
          {width ? (
            <View
              dataSet={{ glow: true }}
              style={[styles.glow, { width: width * 0.6, height: width * 0.6, left: width * 0.2, top: height / 2 - width * 0.3 }]}
            />
          ) : null}
          {width ? (
            <View style={{ alignItems: 'center' }}>
              <View
                dataSet={{ frame: true }}
                style={[
                  styles.frame,
                  {
                    width: f.w,
                    height: f.h,
                    borderRadius: f.r,
                    borderWidth: f.b,
                    borderColor: isWeb ? colors.hairlineStrong : '#0b0f19',
                    backgroundColor: isWeb ? colors.hairline : '#0b0f19',
                  },
                ]}
              >
                {isWeb ? (
                  <View style={styles.chrome}>
                    {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                      <View key={c} style={[styles.chromeDot, { backgroundColor: c }]} />
                    ))}
                    <View style={styles.urlPill}>
                      <Text style={styles.urlText} numberOfLines={1}>
                        watch.demo/live
                      </Text>
                    </View>
                  </View>
                ) : null}
                <View style={styles.video}>
                  <View dataSet={{ video: true }} style={styles.scene}>
                    <View dataSet={{ orb: 'a' }} style={[styles.orb, { width: 260, height: 260, top: 180, left: 300 }]} />
                    <View
                      dataSet={{ orb: 'b' }}
                      style={[styles.orb, { width: 200, height: 200, top: 360, left: 520, backgroundColor: 'rgba(255,255,255,0.22)' }]}
                    />
                  </View>
                </View>
                <View pointerEvents="none" style={[styles.overlay, { top: isWeb ? 26 : 0 }]}>
                  <View style={[styles.center, clearStats && { paddingTop: statsBottom + 8, paddingBottom: 36 }]}>
                    <View key={`badge-${index}-${variant}`} dataSet={{ badge: true }} style={styles.badge}>
                      <Text style={[styles.badgeText, { fontSize: f.w < 200 ? 13 : 16 }]} numberOfLines={1}>
                        {v.platform}
                      </Text>
                    </View>
                  </View>
                    <View pointerEvents="none" style={[styles.stats, { top: inset, left: inset, paddingHorizontal: statPad }]}>
                      {[
                        ['drm', v.drm],
                        ['res', v.res],
                        [narrow ? 'rate' : 'bitrate', `${tick.mbps.toFixed(1)} Mbps`],
                        [narrow ? 'buf' : 'buffer', `${tick.buffer.toFixed(1)}s`],
                        [narrow ? 'drop' : 'dropped', '0'],
                      ].slice(0, statLines).map(([k, val]) => (
                        <Text key={k} style={[styles.statLine, { fontSize, lineHeight: lineH }]} numberOfLines={1}>
                          <Text style={{ color: colors.skyLine }}>{k.padEnd(keyPad, ' ')}</Text>
                          {val}
                        </Text>
                      ))}
                    </View>
                  <View pointerEvents="none" style={[styles.controls, { paddingHorizontal: ctlPad, paddingBottom: Math.max(10, ctlPad - 4) }]}>
                    <View style={styles.track}>
                      <View dataSet={{ bar: true }} style={[styles.buffered, { width: `${tick.buffered * 100}%` }]} />
                      <View dataSet={{ bar: true }} style={[styles.played, { width: `${tick.progress * 100}%` }]} />
                      {AD_MARKERS.map((m) => (
                        <View key={m} style={[styles.adMarker, { left: `${m * 100}%` }]} />
                      ))}
                    </View>
                    <View style={styles.liveRow}>
                      <View style={[styles.liveDot, { backgroundColor: content === 'LIVE' ? '#ef4444' : colors.skyLine }]} />
                      <Text key={content} dataSet={{ badge: true }} style={[styles.liveText, ctlFont]} numberOfLines={1}>
                        {content}
                      </Text>
                      <Text style={[styles.time, ctlFont]} numberOfLines={1}> · SSAI</Text>
                    </View>
                  </View>
                </View>
              </View>
              <View style={styles.standArea}>
                <View dataSet={{ fadeable: true }} style={{ alignItems: 'center', opacity: device.key === 'tv' || device.key === 'stb' ? 1 : 0 }}>
                  <View style={styles.neck} />
                  <View style={[styles.base, { width: Math.max(60, f.w * 0.3) }]} />
                </View>
                <View
                  dataSet={{ fadeable: true }}
                  style={[styles.consoleWrap, { opacity: device.key === 'console' ? 1 : 0 }]}
                >
                  <View style={styles.console}>
                    <View style={styles.consoleLight} />
                  </View>
                </View>
                <View
                  dataSet={{ fadeable: true }}
                  style={[styles.puckWrap, { opacity: device.key === 'stb' ? 1 : 0, marginLeft: Math.max(60, f.w * 0.3) / 2 + 18 }]}
                >
                  <View style={styles.puck}>
                    <View style={styles.puckLight} />
                  </View>
                </View>
              </View>
            </View>
          ) : null}
        </View>
      </View>
      <View style={styles.switcher}>
        {devices.map((d, i) => {
          const active = i === index;
          return (
            <Pressable
              key={d.key}
              role="button"
              aria-pressed={active}
              onPress={() => onSelect(i)}
              style={({ hovered, focused }) => [
                styles.chip,
                active ? styles.chipActive : hovered && { backgroundColor: colors.hairline },
                focused && styles.focus,
              ]}
            >
              <Text style={[styles.chipText, { color: active ? colors.onPrimary : colors.ink }]}>{d.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.hint}>Pick a screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stageFrame: { borderWidth: 8, borderColor: colors.hairline, borderRadius: 24 },
  stage: { borderRadius: radius.xl, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  glow: { position: 'absolute', borderRadius: 9999 },
  frame: {
    overflow: 'hidden',
    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.18), 0 8px 10px -6px rgba(0,0,0,0.12)',
  },
  chrome: { height: 26, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, backgroundColor: colors.hairline },
  chromeDot: { width: 8, height: 8, borderRadius: 4, marginRight: 5 },
  urlPill: {
    flex: 1,
    marginLeft: 8,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.canvas,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  urlText: { fontFamily: fonts.mono, fontSize: 10, color: colors.inkSoft },
  video: { flex: 1, overflow: 'hidden', position: 'relative' },
  scene: { position: 'absolute', width: 1200, height: 800, left: '50%', top: '50%', marginLeft: -600, marginTop: -400 },
  overlay: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  badge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: 'rgba(3,7,18,0.4)',
    backdropFilter: 'blur(8px)',
    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.18)',
    maxWidth: '86%',
  },
  badgeText: { fontFamily: fonts.sans, fontWeight: '600', color: '#fff', letterSpacing: -0.2 },
  orb: { position: 'absolute', borderRadius: 9999, backgroundColor: 'rgba(255,255,255,0.3)' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  stats: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(3,7,18,0.6)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  statLine: { fontFamily: fonts.mono, fontSize: 10, lineHeight: 15, color: '#fff', whiteSpace: 'pre' },
  liveRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#ef4444', marginRight: 5 },
  liveText: { fontFamily: fonts.mono, fontSize: 10, fontWeight: '600', color: '#fff', letterSpacing: 1 },
  controls: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 12,
    paddingBottom: 10,
    paddingTop: 24,
    backgroundImage: 'linear-gradient(to top, rgba(3,7,18,0.55), transparent)',
  },
  track: { height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.25)', position: 'relative' },
  buffered: { position: 'absolute', top: 0, bottom: 0, left: 0, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.45)' },
  played: { position: 'absolute', top: 0, bottom: 0, left: 0, borderRadius: 2, backgroundColor: '#fff' },
  adMarker: { position: 'absolute', top: -1, width: 4, height: 5, borderRadius: 1, backgroundColor: '#fcd34d' },
  time: { fontFamily: fonts.mono, fontSize: 10, color: 'rgba(255,255,255,0.85)' },
  standArea: { height: 30, alignItems: 'center', justifyContent: 'flex-start', position: 'relative', width: '100%' },
  neck: { width: 14, height: 12, backgroundColor: '#1f2430' },
  base: { height: 5, borderRadius: 3, backgroundColor: '#1f2430' },
  consoleWrap: { position: 'absolute', top: 8, left: 0, right: 0, alignItems: 'center' },
  console: {
    width: 84,
    height: 14,
    borderRadius: 4,
    backgroundColor: '#e5e7eb',
    boxShadow: 'inset 0 0 0 1px rgba(3,7,18,0.08)',
    justifyContent: 'center',
    paddingLeft: 8,
  },
  puckWrap: { position: 'absolute', top: 6, left: '50%' },
  puck: {
    width: 40,
    height: 14,
    borderRadius: 5,
    backgroundColor: '#1f2430',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 6,
  },
  puckLight: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#22c55e' },
  consoleLight: { width: 4, height: 4, borderRadius: 2, backgroundColor: colors.sky },
  switcher: { flexDirection: 'row', flexWrap: 'wrap', marginTop: space.md, justifyContent: 'center' },
  chip: {
    height: 32,
    paddingHorizontal: 14,
    borderRadius: radius.full,
    justifyContent: 'center',
    marginHorizontal: 3,
    marginBottom: 6,
    boxShadow: 'inset 0 0 0 1px rgba(3,7,18,0.1)',
  },
  chipActive: { backgroundColor: colors.ink, boxShadow: 'none' },
  chipText: { fontFamily: fonts.sans, fontSize: 13, fontWeight: '500' },
  focus: { outlineStyle: 'solid', outlineWidth: 2, outlineColor: colors.sky, outlineOffset: 2 },
  hint: { fontFamily: fonts.mono, fontSize: 11, color: colors.inkFaint, textAlign: 'center', marginTop: space.xxs },
});
