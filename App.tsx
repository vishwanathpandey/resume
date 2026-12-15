import React, { useEffect, useRef, useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { RESUME_DATA } from './src/data/resumeData';
import { DARK_THEME, LIGHT_THEME } from './src/theme/tokens';
import { HeaderBar, NavSectionKey } from './src/components/HeaderBar';
import { HeroSection } from './src/components/HeroSection';
import { SectionCard } from './src/components/SectionCard';
import { ExperienceTimeline } from './src/components/ExperienceTimeline';
import { SkillsGrid } from './src/components/SkillsGrid';
import { ProjectsSection } from './src/components/ProjectsSection';
import { EducationAndLanguages } from './src/components/EducationAndLanguages';

export default function App() {
  const { width } = useWindowDimensions();
  const isWide = width >= 760;

  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const theme = mode === 'light' ? LIGHT_THEME : DARK_THEME;

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const sectionY = useRef<Record<NavSectionKey, number>>({
    summary: 0,
    experience: 0,
    skills: 0,
    projects: 0,
    education: 0,
  });

  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.title = `${RESUME_DATA.profile.name} — ${RESUME_DATA.profile.headline}`;

      const styleId = 'resume-print-reset';
      if (!document.getElementById(styleId)) {
        const styleEl = document.createElement('style');
        styleEl.id = styleId;
        styleEl.textContent = `
          @media print {
            html, body, #root {
              height: auto !important;
              overflow: visible !important;
            }
          }
        `;
        document.head.appendChild(styleEl);
      }
    }
  }, []);

  const handleNavigate = (section: NavSectionKey) => {
    const targetY = Math.max(0, (sectionY.current[section] ?? 0) - 12);
    scrollRef.current?.scrollTo({ y: targetY, animated: true });
  };

  const handlePrint = () => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.print();
    }
  };

  const registerSection = (key: NavSectionKey) => (y: number) => {
    sectionY.current[key] = y;
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.bg }]}>
      <StatusBar style={mode === 'light' ? 'dark' : 'light'} />

      <HeaderBar
        theme={theme}
        isWide={isWide}
        onToggleTheme={() => setMode((m) => (m === 'light' ? 'dark' : 'light'))}
        onNavigate={handleNavigate}
        onPrint={handlePrint}
      />

      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.pageContainer}>
          <HeroSection theme={theme} isWide={isWide} />

          <SectionCard
            title="Professional Summary"
            icon="person-outline"
            theme={theme}
            onLayout={registerSection('summary')}
          >
            <Text style={[styles.summaryText, { color: theme.textSecondary }]}>
              {RESUME_DATA.summary}
            </Text>
          </SectionCard>

          <SectionCard
            title="Experience"
            subtitle="6+ years building cross-platform & native Android apps"
            icon="briefcase-outline"
            theme={theme}
            onLayout={registerSection('experience')}
          >
            <ExperienceTimeline items={RESUME_DATA.experience} theme={theme} />
          </SectionCard>

          <SectionCard
            title="Technical Skills"
            icon="hardware-chip-outline"
            theme={theme}
            onLayout={registerSection('skills')}
          >
            <SkillsGrid
              groups={RESUME_DATA.skills}
              theme={theme}
              isWide={isWide}
            />
          </SectionCard>

          <SectionCard
            title="Projects"
            subtitle="Filter by organization or open live store & web links"
            icon="apps-outline"
            theme={theme}
            onLayout={registerSection('projects')}
          >
            <ProjectsSection
              projects={RESUME_DATA.projects}
              theme={theme}
              isWide={isWide}
            />
          </SectionCard>

          <EducationAndLanguages
            education={RESUME_DATA.education}
            languages={RESUME_DATA.languages}
            theme={theme}
            isWide={isWide}
            onLayout={registerSection('education')}
          />

          <View style={[styles.footer, { borderTopColor: theme.border }]}>
            <Text style={[styles.footerText, { color: theme.textMuted }]}>
              {RESUME_DATA.profile.name} · Built with React Native Web & Expo
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 40,
  },
  pageContainer: {
    maxWidth: 1060,
    width: '100%',
    alignSelf: 'center',
  },
  summaryText: {
    fontSize: 15,
    lineHeight: 24,
  },
  footer: {
    borderTopWidth: 1,
    paddingTop: 18,
    marginTop: 4,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
