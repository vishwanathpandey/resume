import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SkillGroup } from '../data/resumeData';
import { ThemePalette } from '../theme/tokens';

interface SkillsGridProps {
  groups: readonly SkillGroup[];
  theme: ThemePalette;
  isWide: boolean;
}

export function SkillsGrid({ groups, theme, isWide }: SkillsGridProps) {
  return (
    <View style={[styles.grid, isWide && styles.gridWide]}>
      {groups.map((group) => (
        <View
          key={group.id}
          style={[
            styles.groupCard,
            isWide && group.id !== 'core' && styles.groupCardHalf,
            isWide && group.id === 'core' && styles.groupCardFull,
            {
              backgroundColor: theme.surfaceElevated,
              borderColor: theme.border,
            },
          ]}
        >
          <View style={styles.groupHeader}>
            <Ionicons name={group.icon} size={16} color={theme.accent} />
            <Text style={[styles.groupTitle, { color: theme.textPrimary }]}>
              {group.category}
            </Text>
          </View>
          <View style={styles.chipsWrap}>
            {group.items.map((skill) => (
              <View
                key={skill}
                style={[
                  styles.skillChip,
                  {
                    backgroundColor: theme.surface,
                    borderColor: theme.borderStrong,
                  },
                ]}
              >
                <Text style={[styles.skillText, { color: theme.textSecondary }]}>
                  {skill}
                </Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: 12,
  },
  gridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  groupCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  groupCardHalf: {
    width: '48.8%',
  },
  groupCardFull: {
    width: '100%',
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  groupTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  skillText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
