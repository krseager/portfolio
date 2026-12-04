import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, space, useBreakpoint } from '../theme';
import { HairlineGrid, Section, SectionHeading, Tag } from './ui';

const sessions = [
  {
    prompt: 'Why does 4K stall on Fire TV after an ad break?',
    lines: [
      ['dim', 'Searching the ExoPlayer integration…'],
      ['dim', 'Found: audio decoder re-created at the ad boundary'],
      ['text', 'Fix: reuse the decoder across periods'],
      ['ok', '✓ 1 file changed · tests passing'],
    ],
  },
  {
    prompt: 'Prototype a Shaka Player demo for the client proposal',
    lines: [
      ['dim', 'Scaffolding a web player…'],
      ['dim', 'Adding Widevine license config and ABR settings'],
      ['ok', '✓ Prototype running on localhost:3000'],
    ],
  },
  {
    prompt: 'Write tests for the license retry logic',
    lines: [
      ['dim', 'Reading the license manager…'],
      ['text', 'Added cases: timeout, 401, 5xx, retry cap'],
      ['ok', '✓ 6 passed'],
    ],
  },
];

const tools = [
  { name: 'Claude Code', accent: colors.sky, body: 'Agentic coding in the terminal: debugging, refactors, and tests across large codebases.' },
  { name: 'Cursor', accent: colors.pink, body: 'Codebase-aware edits and generation right in the editor.' },
  { name: 'ChatGPT', accent: colors.fuchsia, body: 'Research, spec drafts, and talking through tradeoffs.' },
];

const uses = ['Daily development', 'Rapid prototypes for client proposals', 'Debugging across platforms', 'Test generation', 'This site, built with Claude Code'];

const lineColor = { dim: '#9ca3af', text: '#e5e7eb', ok: '#4ade80' };

function Terminal() {
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(0);
  const [shown, setShown] = useState(0);
  const s = sessions[idx];

  useEffect(() => {
    let id;
    if (typed < s.prompt.length) id = setTimeout(() => setTyped((t) => t + 1), 32);
    else if (shown < s.lines.length) id = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 400 : 650);
    else
      id = setTimeout(() => {
        setIdx((i) => (i + 1) % sessions.length);
        setTyped(0);
        setShown(0);
      }, 2600);
    return () => clearTimeout(id);
  }, [typed, shown, s]);

  return (
    <View style={styles.frame}>
      <View style={styles.window}>
        <View style={styles.bar}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={styles.dot} />
          ))}
          <Text style={styles.barTitle}>~/video-player-library</Text>
        </View>
        <View style={styles.pane}>
          <Text style={styles.line}>
            <Text style={{ color: colors.skyLine }}>❯ </Text>
            <Text style={{ color: '#fff' }}>{s.prompt.slice(0, typed)}</Text>
            {typed < s.prompt.length ? <Text dataSet={{ caret: true }} style={{ color: '#fff' }}>▍</Text> : null}
          </Text>
          {s.lines.slice(0, shown).map(([kind, t]) => (
            <Text key={`${idx}-${t}`} dataSet={{ line: true }} style={[styles.line, { color: lineColor[kind], marginTop: 6 }]}>
              {kind === 'ok' ? '' : '  '}
              {t}
            </Text>
          ))}
          {typed >= s.prompt.length && shown === s.lines.length ? (
            <Text style={[styles.line, { marginTop: 10 }]}>
              <Text style={{ color: colors.skyLine }}>❯ </Text>
              <Text dataSet={{ caret: true }} style={{ color: '#fff' }}>▍</Text>
            </Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}

export default function Ai() {
  const { isMobile, isDesktop } = useBreakpoint();
  return (
    <Section id="ai">
      <SectionHeading
        eyebrow="AI-assisted engineering"
        color={colors.pink}
        lead="I use AI tools every day to move faster, from debugging playback issues to building prototypes for client proposals."
      >
        AI is part of how I build.
      </SectionHeading>
      <View style={{ flexDirection: isDesktop ? 'row' : 'column' }}>
        <View style={{ flex: isDesktop ? 1.15 : undefined, marginRight: isDesktop ? space.xxl : 0, marginBottom: isDesktop ? 0 : space.xl }}>
          <Terminal />
        </View>
        <View style={{ flex: isDesktop ? 1 : undefined }}>
          <HairlineGrid columns={1}>
            {tools.map((t) => (
              <View key={t.name} dataSet={{ card: true }} style={[styles.tool, { padding: isMobile ? space.lg : space.xl - 8 }]}>
                <View dataSet={{ accentBarV: true }} style={[styles.accentBar, { backgroundColor: t.accent }]} />
                <Text role="heading" aria-level={3} style={styles.toolName}>
                  {t.name}
                </Text>
                <Text style={styles.toolBody}>{t.body}</Text>
              </View>
            ))}
          </HairlineGrid>
          <View style={styles.tagWrap}>
            {uses.map((u, i) => (
              <View key={u} style={styles.tagItem}>
                <Tag tone={['sky', 'pink', 'grey'][i % 3]}>{u}</Tag>
              </View>
            ))}
          </View>
        </View>
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  frame: { borderWidth: 8, borderColor: colors.hairline, borderRadius: 20 },
  window: { backgroundColor: colors.ink, borderRadius: radius.lg, overflow: 'hidden' },
  bar: { height: 36, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.16)', marginRight: 6 },
  barTitle: { fontFamily: fonts.mono, fontSize: 12, color: colors.inkFaint, marginLeft: space.sm },
  pane: {
    backgroundColor: colors.codeRaised,
    margin: space.xs,
    marginTop: 0,
    borderRadius: radius.md,
    padding: space.lg,
    minHeight: 230,
    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
  },
  line: { fontFamily: fonts.mono, fontSize: 13, lineHeight: 22 },
  tool: { backgroundColor: colors.canvas },
  accentBar: { position: 'absolute', top: 0, left: 0, bottom: 0, width: 3 },
  toolName: { fontFamily: fonts.sans, fontSize: 18, lineHeight: 28, fontWeight: '600', letterSpacing: -0.3, color: colors.ink },
  toolBody: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 24, color: colors.inkMuted, marginTop: 2 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: space.lg },
  tagItem: { marginRight: 6, marginBottom: 6 },
});
