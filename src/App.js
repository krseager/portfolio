import { useEffect } from 'react';
import { View } from 'react-native';
import { Contact, Experience, Footer, Hero, Impact, Nav, Projects, SelectedWork, Skills } from './components/sections';
import { Rule } from './components/ui';
import Drm from './components/Drm';
import Cast from './components/Cast';
import Ai from './components/Ai';
import Architecture from './components/Architecture';
import { colors } from './theme';

export default function App() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);
  return (
    <View style={{ minHeight: '100%', backgroundColor: colors.canvas }}>
      <Nav />
      <View role="main">
        <Hero />
        <Impact />
        <Rule />
        <SelectedWork />
        <Rule />
        <Architecture />
        <Rule />
        <Drm />
        <Rule />
        <Cast />
        <Rule />
        <Ai />
        <Rule />
        <Experience />
        <Rule />
        <Skills />
        <Rule />
        <Projects />
        <Contact />
      </View>
      <Footer />
    </View>
  );
}
