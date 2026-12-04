import { useEffect, useRef, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, space, useBreakpoint } from '../theme';
import { useCountUp, useInView } from '../hooks';
import HeroPlayer, { devices, dwellFor } from './HeroPlayer';
import {
  Bullet,
  Button,
  Chip,
  Container,
  Eyebrow,
  HairlineGrid,
  Rule,
  Section,
  SectionHeading,
  Tag,
  TextLink,
  text,
} from './ui';
import { education, experience, platforms, profile, projects, selectedWork, skills, stats } from '../data/resume';

const accents = [colors.sky, colors.pink, colors.fuchsia];
const tones = ['sky', 'pink', 'grey'];

const navLinks = [
  ['Impact', '#impact'],
  ['Work', '#work'],
  ['Architecture', '#architecture'],
  ['DRM', '#drm'],
  ['AI', '#ai'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
];

export function Nav() {
  const { isMobile } = useBreakpoint();
  const bar = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <View role="navigation" style={styles.nav}>
      <Container style={styles.navInner}>
        <TextLink href="#top" style={styles.brand}>
          {profile.name}
        </TextLink>
        <View style={styles.navRight}>
          {!isMobile &&
            navLinks.map(([label, href]) => (
              <View key={href} style={{ marginRight: space.lg }}>
                <TextLink href={href}>{label}</TextLink>
              </View>
            ))}
          <Button href={profile.resume} download>
            Résumé
          </Button>
        </View>
      </Container>
      <View ref={bar} dataSet={{ progress: true }} style={styles.progress} />
    </View>
  );
}

export function Hero() {
  const { isMobile, isDesktop } = useBreakpoint();
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const hero = useRef(null);
  useEffect(() => {
    if (!auto) return undefined;
    const id = setTimeout(() => setIndex((i) => (i + 1) % devices.length), dwellFor(index));
    return () => clearTimeout(id);
  }, [index, auto]);

  useEffect(() => {
    const el = hero.current;
    if (!el) return undefined;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    el.addEventListener('pointermove', onMove);
    return () => el.removeEventListener('pointermove', onMove);
  }, []);

  const size = isMobile ? 44 : isDesktop ? 76 : 64;
  return (
    <View nativeID="top" ref={hero} dataSet={{ hero: true }}>
      <Container style={{ paddingTop: isMobile ? 48 : 96, paddingBottom: isMobile ? 56 : 88 }}>
        <View style={{ flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'stretch' }}>
          <View style={{ flex: isDesktop ? 1 : undefined, marginRight: isDesktop ? 56 : 0 }}>
            <View style={styles.intro}>
              <View dataSet={{ avatarRing: true }} style={styles.avatarRing}>
                <Image source={{ uri: '/kyle-seager.jpg' }} accessibilityLabel="Kyle Seager" style={styles.avatar} />
              </View>
              <View style={{ flexShrink: 1 }}>
                <Text style={styles.introName}>{profile.name}</Text>
                <Eyebrow color={colors.sky} style={{ marginBottom: 0 }}>{profile.title}</Eyebrow>
              </View>
            </View>
            <Text
              role="heading"
              aria-level={1}
              style={[styles.display, { fontSize: size, lineHeight: size * 1.04, letterSpacing: -size * 0.045 }]}
            >
              Video playback that works on every{'\n'}
              <Text key={devices[index].word} dataSet={{ word: true, gradientText: true }}>
                {devices[index].word}.
              </Text>
            </Text>
            <Text style={[styles.heroLead, { fontSize: isMobile ? 17 : 18 }]}>
              I’m Kyle Seager. I build the video players behind DirecTV, Sony, and Sling TV, running on 8M+ devices
              across TVs, phones, browsers, and consoles, for live, VOD, and recorded content.
            </Text>
            <View style={styles.ctaRow}>
              <View style={styles.ctaItem}>
                <Button href="#work">See my work</Button>
              </View>
              <View style={styles.ctaItem}>
                <Button href={`mailto:${profile.email}`} variant="secondary">
                  Get in touch
                </Button>
              </View>
            </View>
            <Text style={[text.mono, { marginTop: space.lg, color: colors.inkFaint }]}>
              {profile.location} · Open to remote
            </Text>
          </View>
          <View style={{ flex: isDesktop ? 1.05 : undefined, marginTop: isDesktop ? 0 : 48 }}>
            <HeroPlayer
              index={index}
              height={isMobile ? 300 : 400}
              onSelect={(i) => {
                setAuto(false);
                setIndex(i);
              }}
            />
          </View>
        </View>
      </Container>
      <Rule />
      <View dataSet={{ marqueeWrap: true }} style={styles.marqueeWrap} aria-label={`Ships on ${platforms.join(', ')}`}>
        <View dataSet={{ marquee: true }} style={styles.marquee} aria-hidden>
          {[...platforms, ...platforms, ...platforms, ...platforms].map((p, i) => (
            <View key={i} style={styles.marqueeItem}>
              <Text style={styles.marqueeText}>{p}</Text>
              <View style={[styles.marqueeDot, { backgroundColor: accents[i % 3] }]} />
            </View>
          ))}
        </View>
      </View>
      <Rule />
    </View>
  );
}

function Stat({ stat, run, size, pad, isMobile }) {
  const n = useCountUp(stat.value, run);
  return (
    <View dataSet={{ stat: true }} style={{ padding: pad, height: '100%' }}>
      <Text
        dataSet={{ statValue: true }}
        style={[styles.statValue, { fontSize: size, lineHeight: size * 1.1, letterSpacing: -size * 0.045 }]}
      >
        {stat.prefix || ''}
        {n.toFixed(stat.decimals || 0)}
        {stat.suffix || ''}
        {stat.unit ? <Text style={[styles.statUnit, { fontSize: size * 0.45 }]}>{stat.unit}</Text> : null}
      </Text>
      <Text style={[styles.statLabel, { fontSize: isMobile ? 13 : 14 }]}>{stat.label}</Text>
    </View>
  );
}

export function Impact() {
  const { isMobile, isDesktop } = useBreakpoint();
  const [ref, inView] = useInView(0.2);
  const size = isMobile ? 32 : isDesktop ? 44 : 48;
  const pad = isMobile ? space.md : isDesktop ? space.xxl : space.xl;
  return (
    <Section id="impact">
      <SectionHeading eyebrow="Impact" color={colors.pink}>
        Measurable results across millions of devices.
      </SectionHeading>
      <View ref={ref}>
        <HairlineGrid columns={isDesktop ? 4 : 2}>
          {stats.map((s) => (
            <Stat key={s.label} stat={s} run={inView} size={size} pad={pad} isMobile={isMobile} />
          ))}
        </HairlineGrid>
      </View>
    </Section>
  );
}

export function SelectedWork() {
  const { isMobile, isDesktop } = useBreakpoint();
  return (
    <Section id="work">
      <SectionHeading
        eyebrow="Selected work · DirecTV"
        color={colors.sky}
        lead="A few highlights from building DirecTV’s video player across every screen."
      >
        What I’ve recently shipped.
      </SectionHeading>
      <HairlineGrid columns={isMobile ? 1 : isDesktop ? 3 : 2}>
        {selectedWork.map((w, i) => {
          const accent = accents[i % 3];
          return (
            <View key={w.title} dataSet={{ card: true }} style={[styles.workCard, { padding: isMobile ? space.lg : space.xl }]}>
              <View dataSet={{ accentBar: true }} style={[styles.accentBar, { backgroundColor: accent }]} />
              <View style={styles.workTop}>
                <Text style={[styles.workNum, { color: accent }]}>{String(i + 1).padStart(2, '0')}</Text>
                <Text dataSet={{ arrow: true }} style={[styles.workArrow, { color: accent }]}>
                  ↗
                </Text>
              </View>
              <Text role="heading" aria-level={3} style={styles.workTitle}>
                {w.title}
              </Text>
              <Text style={styles.workBody}>{w.body}</Text>
            </View>
          );
        })}
      </HairlineGrid>
    </Section>
  );
}

export function Experience() {
  const { isMobile, isDesktop } = useBreakpoint();
  const [sel, setSel] = useState(0);
  const job = experience[sel];

  const tabs = experience.map((j, i) => {
    const active = i === sel;
    return (
      <Pressable
        key={j.tab}
        role="tab"
        aria-selected={active}
        onPress={() => setSel(i)}
        style={({ hovered, focused }) => [
          isDesktop ? styles.tabV : styles.tabH,
          isDesktop
            ? { borderLeftColor: active ? accents[i % 3] : colors.hairline, backgroundColor: hovered && !active ? colors.canvasSoft : 'transparent' }
            : active
              ? { backgroundColor: colors.ink }
              : hovered && { backgroundColor: colors.hairline },
          focused && styles.focus,
        ]}
      >
        <Text style={[styles.tabTitle, { color: active ? (isDesktop ? colors.ink : colors.onPrimary) : colors.inkSoft }]}>
          {j.tab}
        </Text>
        {isDesktop ? <Text style={[text.mono, { fontSize: 12, lineHeight: 20 }]}>{j.period}</Text> : null}
      </Pressable>
    );
  });

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experience"
        color={colors.fuchsia}
        lead="Seven years building and tuning the players behind two major U.S. streaming services."
      >
        Where I’ve worked.
      </SectionHeading>
      <View style={{ flexDirection: isDesktop ? 'row' : 'column' }}>
        {isDesktop ? (
          <View role="tablist" style={{ width: 260, marginRight: 56 }}>
            {tabs}
          </View>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} dataSet={{ noscrollbar: true }} style={{ marginBottom: space.xl }}>
            <View role="tablist" style={{ flexDirection: 'row' }}>
              {tabs}
            </View>
          </ScrollView>
        )}
        <View key={sel} dataSet={{ panel: true }} role="tabpanel" style={{ flex: 1 }}>
          <Text role="heading" aria-level={3} style={styles.company}>
            {job.company}
            {job.client ? <Text style={{ color: colors.inkSoft }}> · Clients: {job.client}</Text> : null}
          </Text>
          <Text style={[text.mono, { marginTop: space.xxs }]}>{job.location}</Text>
          {job.roles.map((role) => (
            <View key={role.title} style={{ marginTop: space.xl }}>
              <View style={styles.roleHead}>
                <Text role="heading" aria-level={4} style={[styles.roleTitle, { fontSize: isMobile ? 18 : 20 }]}>
                  {role.title}
                </Text>
                <Chip>{role.dates}</Chip>
              </View>
              {role.bullets.map((b) => (
                <Bullet key={b}>{b}</Bullet>
              ))}
            </View>
          ))}
        </View>
      </View>
    </Section>
  );
}

export function Skills() {
  const { isMobile, isDesktop } = useBreakpoint();
  return (
    <Section id="skills">
      <SectionHeading eyebrow="Toolkit" color={colors.sky}>
        Skills and technologies.
      </SectionHeading>
      <HairlineGrid columns={isMobile ? 1 : isDesktop ? 3 : 2}>
        {skills.map((g, i) => (
          <View key={g.group} style={{ padding: isMobile ? space.lg : space.xl }}>
            <Text style={styles.monoLabel}>{g.group}</Text>
            <View style={styles.tagWrap}>
              {g.items.map((item) => (
                <View key={item} style={styles.tagItem}>
                  <Tag tone={tones[i % 3]}>{item}</Tag>
                </View>
              ))}
            </View>
          </View>
        ))}
      </HairlineGrid>
    </Section>
  );
}

export function Projects() {
  const { isMobile, isDesktop } = useBreakpoint();
  return (
    <Section id="projects">
      <SectionHeading eyebrow="Projects & education" color={colors.pink}>
        Built outside the day job.
      </SectionHeading>
      <View style={{ flexDirection: isDesktop ? 'row' : 'column' }}>
        {projects.map((p) => (
          <View key={p.name} dataSet={{ card: true }} style={[styles.frame, { flex: isDesktop ? 2 : undefined }]}>
            <View style={[styles.card, { padding: isMobile ? space.lg : space.xxl }]}>
              <Eyebrow color={colors.sky} style={{ marginBottom: space.xs }}>
                {p.dates}
              </Eyebrow>
              <Text role="heading" aria-level={3} style={styles.cardTitle}>
                {p.name}
              </Text>
              <Text style={[text.mono, { marginTop: space.xxs }]}>
                {p.role} · {p.location}
              </Text>
              {p.bullets.map((b) => (
                <Bullet key={b}>{b}</Bullet>
              ))}
              <View style={[styles.tagWrap, { marginTop: space.lg }]}>
                {p.tags.map((t) => (
                  <View key={t} style={styles.tagItem}>
                    <Tag tone="sky">{t}</Tag>
                  </View>
                ))}
              </View>
            </View>
          </View>
        ))}
        <View
          dataSet={{ card: true }}
          style={[
            styles.frame,
            { flex: isDesktop ? 1 : undefined, marginLeft: isDesktop ? space.lg : 0, marginTop: isDesktop ? 0 : space.lg },
          ]}
        >
          <View style={[styles.card, { padding: isMobile ? space.lg : space.xxl, flex: 1 }]}>
            <Eyebrow color={colors.fuchsia} style={{ marginBottom: space.xs }}>
              Education
            </Eyebrow>
            <Text role="heading" aria-level={3} style={styles.cardTitle}>
              {education.school}
            </Text>
            <Text style={[text.body, { marginTop: space.xs }]}>{education.degree}</Text>
            <Text style={[text.mono, { marginTop: space.xxs }]}>
              {education.location} · {education.dates}
            </Text>
          </View>
        </View>
      </View>
    </Section>
  );
}

export function Contact() {
  const { isMobile } = useBreakpoint();
  const size = isMobile ? 36 : 64;
  const links = [
    ['Email', profile.email, `mailto:${profile.email}`, false],
    ['LinkedIn', 'linkedin.com/in/kyle-seager', profile.linkedin, true],
    ['GitHub', 'github.com/krseager', profile.github, true],
  ];
  return (
    <>
      <Rule />
      <Section id="contact">
        <Eyebrow color={colors.fuchsia}>Contact</Eyebrow>
        <Text
          role="heading"
          aria-level={2}
          style={[styles.display, { fontSize: size, lineHeight: size * 1.06, letterSpacing: -size * 0.04, maxWidth: 900 }]}
        >
          Building a player, or a mobile, web, or TV app?{' '}
          <Text dataSet={{ gradientText: true }}>Let’s talk.</Text>
        </Text>
        <View style={[styles.ctaRow, { marginTop: space.xl }]}>
          <View style={styles.ctaItem}>
            <Button href={`mailto:${profile.email}`}>Email me</Button>
          </View>
          <View style={styles.ctaItem}>
            <Button href={profile.resume} variant="secondary" download>
              Download résumé (.docx)
            </Button>
          </View>
        </View>
        <View style={[styles.hairTop, { marginTop: 56 }]}>
          {links.map(([label, display, href, external], i) => (
            <Pressable
              key={label}
              href={href}
              hrefAttrs={external ? { target: '_blank', rel: 'noopener noreferrer' } : undefined}
              role="link"
              style={({ hovered, focused }) => [
                styles.contactRow,
                { flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center' },
                hovered && { backgroundColor: colors.canvasSoft },
                focused && styles.focus,
              ]}
            >
              {({ hovered }) => (
                <>
                  <View dataSet={{ accentBarV: true }} style={[styles.contactBar, { backgroundColor: accents[i % 3] }]} />
                  <Text style={[styles.monoLabel, { width: 160, marginBottom: isMobile ? space.xxs : 0, color: hovered ? accents[i % 3] : colors.inkSoft }]}>
                    {label}
                  </Text>
                  <Text dataSet={hovered ? { gradientText: true } : undefined} style={[styles.contactLink, { flex: 1 }]}>
                    {display}
                  </Text>
                  <Text dataSet={{ arrow: true }} style={[styles.contactArrow, { color: hovered ? accents[i % 3] : colors.inkFaint }]}>
                    ↗
                  </Text>
                </>
              )}
            </Pressable>
          ))}
        </View>
      </Section>
    </>
  );
}

export function Footer() {
  return (
    <View role="contentinfo">
      <Rule />
      <Container style={styles.footer}>
        <Text style={text.mono}>
          © {new Date().getFullYear()} {profile.name}
        </Text>
        <Text style={text.mono}>{profile.location}</Text>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  intro: { flexDirection: 'row', alignItems: 'center', marginBottom: space.lg },
  avatarRing: { width: 64, height: 64, borderRadius: 32, padding: 2, marginRight: space.md },
  avatar: { width: 60, height: 60, borderRadius: 30, borderWidth: 2, borderColor: colors.canvas },
  introName: { fontFamily: fonts.sans, fontSize: 17, fontWeight: '600', lineHeight: 22, color: colors.ink, marginBottom: 2 },
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    backgroundColor: 'rgba(255,255,255,0.85)',
    backdropFilter: 'saturate(180%) blur(12px)',
    borderBottomWidth: 1,
    borderBottomColor: colors.hairline,
  },
  navInner: { height: 57, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  navRight: { flexDirection: 'row', alignItems: 'center' },
  progress: { position: 'absolute', left: 0, right: 0, bottom: -1, height: 2 },
  brand: { fontWeight: '600', color: colors.ink, letterSpacing: -0.2 },
  display: { fontFamily: fonts.sans, fontWeight: '400', color: colors.ink },
  heroLead: { fontFamily: fonts.sans, lineHeight: 30, color: colors.inkMuted, marginTop: space.xl, maxWidth: 540 },
  ctaRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: space.xl, marginBottom: -space.sm },
  ctaItem: { marginRight: space.sm, marginBottom: space.sm },
  marqueeWrap: { overflow: 'hidden', paddingVertical: space.lg },
  marquee: { flexDirection: 'row', alignSelf: 'flex-start' },
  marqueeItem: { flexDirection: 'row', alignItems: 'center' },
  marqueeText: {
    fontFamily: fonts.sans,
    fontSize: 22,
    fontWeight: '500',
    letterSpacing: -0.6,
    color: colors.inkBody,
    paddingHorizontal: space.lg,
    whiteSpace: 'nowrap',
  },
  marqueeDot: { width: 6, height: 6, borderRadius: 3 },
  statValue: { fontFamily: fonts.sans, fontWeight: '400', color: colors.ink, fontVariant: ['tabular-nums'] },
  statUnit: { color: colors.inkSoft, letterSpacing: 0 },
  statLabel: { fontFamily: fonts.sans, lineHeight: 22, color: colors.inkSoft, marginTop: space.xs },
  workCard: { backgroundColor: colors.canvas, height: '100%' },
  accentBar: { position: 'absolute', top: 0, left: 0, right: 0, height: 3 },
  workTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  workNum: { fontFamily: fonts.mono, fontSize: 12, fontWeight: '600', letterSpacing: 1.2 },
  workArrow: { fontFamily: fonts.sans, fontSize: 20 },
  workTitle: { fontFamily: fonts.sans, fontSize: 24, lineHeight: 32, fontWeight: '500', letterSpacing: -0.6, color: colors.ink, marginTop: space.xl },
  workBody: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 26, color: colors.inkMuted, marginTop: space.xs },
  tabV: { borderLeftWidth: 2, paddingVertical: space.sm, paddingHorizontal: space.lg, marginBottom: 2 },
  tabH: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 9999,
    justifyContent: 'center',
    marginRight: 6,
    boxShadow: 'inset 0 0 0 1px rgba(3,7,18,0.1)',
  },
  tabTitle: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 24, fontWeight: '500', whiteSpace: 'nowrap' },
  focus: { outlineStyle: 'solid', outlineWidth: 2, outlineColor: colors.sky, outlineOffset: 2 },
  hairTop: { borderTopWidth: 1, borderTopColor: colors.hairline },
  company: { fontFamily: fonts.sans, fontSize: 24, lineHeight: 32, fontWeight: '500', color: colors.ink, letterSpacing: -0.6 },
  roleHead: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', marginBottom: space.xxs },
  roleTitle: { fontFamily: fonts.sans, lineHeight: 32, fontWeight: '500', color: colors.ink, marginRight: space.md },
  monoLabel: {
    fontFamily: fonts.mono,
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 24,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.inkSoft,
  },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: space.sm, marginRight: -6 },
  tagItem: { marginRight: 6, marginBottom: 6 },
  frame: { borderWidth: 8, borderColor: colors.hairline, borderRadius: 24 },
  card: { backgroundColor: colors.canvas, borderRadius: 16 },
  cardTitle: { fontFamily: fonts.sans, fontSize: 24, lineHeight: 34, fontWeight: '500', color: colors.ink, letterSpacing: -0.6 },
  contactRow: {
    paddingVertical: space.lg,
    paddingHorizontal: space.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.hairline,
    position: 'relative',
    transitionProperty: 'background-color',
    transitionDuration: '250ms',
  },
  contactBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 3 },
  contactArrow: { fontFamily: fonts.sans, fontSize: 20, position: 'absolute', right: space.md, top: space.lg },
  contactLink: { fontFamily: fonts.sans, fontSize: 18, lineHeight: 28, color: colors.ink },
  footer: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', paddingVertical: space.xl },
});
