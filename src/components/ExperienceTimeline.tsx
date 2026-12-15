import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ExperienceItem } from '../data/resumeData';
import { ThemePalette } from '../theme/tokens';

interface ExperienceTimelineProps {
  items: readonly ExperienceItem[];
  theme: ThemePalette;
}

export function ExperienceTimeline({ items, theme }: ExperienceTimelineProps) {
  return (
    <View style={styles.list}>
      {items.map((exp, index) => {
        const isLast = index === items.length - 1;
        return (
          <View key={exp.id} style={styles.itemRow}>
            <View style={styles.railCol}>
              <View
                style={[
                  styles.dot,
                  {
                    backgroundColor: exp.current ? theme.success : theme.accent,
                    borderColor: theme.surface,
                  },
                ]}
              />
              {!isLast ? (
                <View style={[styles.line, { backgroundColor: theme.borderStrong }]} />
              ) : null}
            </View>

            <View
              style={[
                styles.contentCard,
                {
                  backgroundColor: theme.surfaceElevated,
                  borderColor: theme.border,
                },
              ]}
            >
              <View style={styles.topHeader}>
                <View style={styles.companyBlock}>
                  <Text style={[styles.company, { color: theme.textPrimary }]}>
                    {exp.company}
                  </Text>
                  <Text style={[styles.role, { color: theme.accent }]}>{exp.role}</Text>
                </View>

                <View
                  style={[
                    styles.periodPill,
                    {
                      backgroundColor: exp.current ? theme.successSoft : theme.chipBg,
                      borderColor: exp.current ? theme.success : theme.chipBorder,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.periodText,
                      { color: exp.current ? theme.success : theme.textSecondary },
                    ]}
                  >
                    {exp.period}
                  </Text>
                </View>
              </View>

              <View style={styles.bullets}>
                {exp.bullets.map((bullet, bIdx) => (
                  <View key={bIdx} style={styles.bulletRow}>
                    <Text style={[styles.bulletGlyph, { color: theme.accent }]}>•</Text>
                    <Text style={[styles.bulletText, { color: theme.textSecondary }]}>
                      {bullet}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.tagRow}>
                {exp.tags.map((tag) => (
                  <View
                    key={tag}
                    style={[
                      styles.tag,
                      {
                        backgroundColor: theme.chipBg,
                        borderColor: theme.chipBorder,
                      },
                    ]}
                  >
                    <Text style={[styles.tagText, { color: theme.textSecondary }]}>
                      {tag}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 16,
  },
  itemRow: {
    flexDirection: 'row',
    gap: 14,
  },
  railCol: {
    width: 18,
    alignItems: 'center',
    paddingTop: 6,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  line: {
    width: 2,
    flex: 1,
    marginTop: 6,
    marginBottom: -16,
  },
  contentCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: 8,
  },
  companyBlock: {
    flex: 1,
    minWidth: 180,
  },
  company: {
    fontSize: 16,
    fontWeight: '700',
  },
  role: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  periodPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  periodText: {
    fontSize: 12,
    fontWeight: '600',
  },
  bullets: {
    gap: 8,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  bulletGlyph: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '700',
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    paddingTop: 4,
  },
  tag: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
