import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProjectGroup, ProjectItem, ProjectLink } from '../data/resumeData';
import { ThemePalette } from '../theme/tokens';

interface ProjectsSectionProps {
  projects: readonly ProjectItem[];
  theme: ThemePalette;
  isWide: boolean;
}

type FilterOption = 'All' | ProjectGroup;

const FILTERS: FilterOption[] = ['All', 'Zee Learn', 'MindTech', 'AXAT Technology'];

function getLinkIcon(kind: ProjectLink['kind']): keyof typeof Ionicons.glyphMap {
  switch (kind) {
    case 'playstore':
      return 'logo-google-playstore';
    case 'appstore':
      return 'logo-apple-appstore';
    case 'web':
      return 'globe-outline';
  }
}

export function ProjectsSection({ projects, theme, isWide }: ProjectsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');

  const filtered =
    selectedFilter === 'All'
      ? projects
      : projects.filter((p) => p.company === selectedFilter);

  return (
    <View style={styles.container}>
      <View style={styles.filterRow}>
        {FILTERS.map((filter) => {
          const active = selectedFilter === filter;
          return (
            <Pressable
              key={filter}
              onPress={() => setSelectedFilter(filter)}
              style={({ pressed }) => [
                styles.filterPill,
                {
                  backgroundColor: active ? theme.accent : theme.chipBg,
                  borderColor: active ? theme.accent : theme.chipBorder,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
              accessibilityRole="button"
            >
              <Text
                style={[
                  styles.filterText,
                  { color: active ? '#FFFFFF' : theme.textSecondary },
                ]}
              >
                {filter}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={[styles.grid, isWide && styles.gridWide]}>
        {filtered.map((project) => (
          <View
            key={project.id}
            style={[
              styles.projectCard,
              isWide && styles.projectCardHalf,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
              },
            ]}
          >
            <View style={styles.cardTop}>
              <View style={styles.titleRow}>
                <Text style={[styles.projectName, { color: theme.textPrimary }]}>
                  {project.name}
                </Text>
                <View
                  style={[
                    styles.companyBadge,
                    { backgroundColor: theme.accentSoft },
                  ]}
                >
                  <Text style={[styles.companyBadgeText, { color: theme.accentText }]}>
                    {project.company}
                  </Text>
                </View>
              </View>
              <Text style={[styles.description, { color: theme.textSecondary }]}>
                {project.description}
              </Text>
            </View>

            <View style={styles.cardBottom}>
              <View style={styles.stackRow}>
                {project.stack.map((tech) => (
                  <View
                    key={tech}
                    style={[
                      styles.stackChip,
                      {
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                      },
                    ]}
                  >
                    <Text style={[styles.stackText, { color: theme.textMuted }]}>
                      {tech}
                    </Text>
                  </View>
                ))}
              </View>

              {project.links.length > 0 ? (
                <View style={styles.linksRow}>
                  {project.links.map((link) => (
                    <Pressable
                      key={link.url}
                      onPress={() => Linking.openURL(link.url)}
                      style={({ pressed }) => [
                        styles.linkButton,
                        {
                          backgroundColor: theme.accentSoft,
                          borderColor: theme.accent,
                          opacity: pressed ? 0.75 : 1,
                        },
                      ]}
                      accessibilityRole="link"
                    >
                      <Ionicons
                        name={getLinkIcon(link.kind)}
                        size={14}
                        color={theme.accentText}
                      />
                      <Text style={[styles.linkText, { color: theme.accentText }]}>
                        {link.label}
                      </Text>
                      <Ionicons
                        name="open-outline"
                        size={12}
                        color={theme.accentText}
                      />
                    </Pressable>
                  ))}
                </View>
              ) : null}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 12,
    fontWeight: '700',
  },
  grid: {
    gap: 12,
  },
  gridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  projectCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    justifyContent: 'space-between',
    gap: 14,
  },
  projectCardHalf: {
    width: '48.8%',
  },
  cardTop: {
    gap: 8,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  projectName: {
    fontSize: 15,
    fontWeight: '700',
  },
  companyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  companyBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
  },
  cardBottom: {
    gap: 10,
  },
  stackRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  stackChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  stackText: {
    fontSize: 11,
    fontWeight: '600',
  },
  linksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  linkText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
