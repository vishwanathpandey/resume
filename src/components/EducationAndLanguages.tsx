import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { EducationItem } from '../data/resumeData';
import { ThemePalette } from '../theme/tokens';
import { SectionCard } from './SectionCard';

interface EducationAndLanguagesProps {
  education: readonly EducationItem[];
  languages: readonly string[];
  theme: ThemePalette;
  isWide: boolean;
  onLayout?: (y: number) => void;
}

export function EducationAndLanguages({
  education,
  languages,
  theme,
  isWide,
  onLayout,
}: EducationAndLanguagesProps) {
  return (
    <View
      onLayout={(e) => onLayout?.(e.nativeEvent.layout.y)}
      style={[styles.row, isWide && styles.rowWide]}
    >
      <View style={isWide ? styles.eduColWide : styles.fullCol}>
        <SectionCard title="Education" icon="school-outline" theme={theme}>
          <View style={styles.eduList}>
            {education.map((item) => (
              <View
                key={item.id}
                style={[
                  styles.eduCard,
                  {
                    backgroundColor: theme.surfaceElevated,
                    borderColor: theme.border,
                  },
                ]}
              >
                <View style={styles.eduHeader}>
                  <Text style={[styles.degree, { color: theme.textPrimary }]}>
                    {item.degree}
                  </Text>
                  <View style={[styles.scoreBadge, { backgroundColor: theme.accentSoft }]}>
                    <Text style={[styles.scoreText, { color: theme.accentText }]}>
                      {item.score}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.institution, { color: theme.textSecondary }]}>
                  {item.institution}
                </Text>
                <Text style={[styles.period, { color: theme.textMuted }]}>
                  {item.period}
                </Text>
              </View>
            ))}
          </View>
        </SectionCard>
      </View>

      <View style={isWide ? styles.langColWide : styles.fullCol}>
        <SectionCard title="Languages" icon="language-outline" theme={theme}>
          <View style={styles.langList}>
            {languages.map((lang) => (
              <View
                key={lang}
                style={[
                  styles.langItem,
                  {
                    backgroundColor: theme.surfaceElevated,
                    borderColor: theme.border,
                  },
                ]}
              >
                <View style={[styles.langDot, { backgroundColor: theme.accent }]} />
                <Text style={[styles.langText, { color: theme.textPrimary }]}>
                  {lang}
                </Text>
              </View>
            ))}
          </View>
        </SectionCard>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: 0,
  },
  rowWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 20,
  },
  eduColWide: {
    flex: 2,
  },
  langColWide: {
    flex: 1,
  },
  fullCol: {
    width: '100%',
  },
  eduList: {
    gap: 10,
  },
  eduCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 4,
  },
  eduHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  degree: {
    fontSize: 15,
    fontWeight: '700',
  },
  scoreBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  scoreText: {
    fontSize: 12,
    fontWeight: '700',
  },
  institution: {
    fontSize: 13,
    lineHeight: 18,
  },
  period: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  langList: {
    gap: 10,
  },
  langItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  langDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  langText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
