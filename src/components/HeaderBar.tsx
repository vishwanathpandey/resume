import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemePalette } from '../theme/tokens';

export type NavSectionKey = 'summary' | 'experience' | 'skills' | 'projects' | 'education';

interface HeaderBarProps {
  theme: ThemePalette;
  isWide: boolean;
  onToggleTheme: () => void;
  onNavigate: (section: NavSectionKey) => void;
  onPrint?: () => void;
}

const NAV_ITEMS: { key: NavSectionKey; label: string }[] = [
  { key: 'summary', label: 'Summary' },
  { key: 'experience', label: 'Experience' },
  { key: 'skills', label: 'Skills' },
  { key: 'projects', label: 'Projects' },
  { key: 'education', label: 'Education' },
];

export function HeaderBar({
  theme,
  isWide,
  onToggleTheme,
  onNavigate,
  onPrint,
}: HeaderBarProps) {
  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: theme.surface,
          borderBottomColor: theme.border,
        },
      ]}
    >
      <View style={styles.inner}>
        <View style={styles.brandRow}>
          <View style={[styles.brandBadge, { backgroundColor: theme.accent }]}>
            <Text style={styles.brandInitials}>VP</Text>
          </View>
          <View>
            <Text style={[styles.brandName, { color: theme.textPrimary }]}>
              Vishwanath Pandey
            </Text>
            {isWide ? (
              <Text style={[styles.brandSub, { color: theme.textMuted }]}>
                Built with React Native Web & Expo
              </Text>
            ) : null}
          </View>
        </View>

        {isWide ? (
          <View style={styles.navLinks}>
            {NAV_ITEMS.map((item) => (
              <Pressable
                key={item.key}
                onPress={() => onNavigate(item.key)}
                style={({ pressed }) => [
                  styles.navButton,
                  pressed && { backgroundColor: theme.chipBg },
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Jump to ${item.label}`}
              >
                <Text style={[styles.navText, { color: theme.textSecondary }]}>
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : null}

        <View style={styles.actions}>
          {Platform.OS === 'web' && onPrint ? (
            <Pressable
              onPress={onPrint}
              style={({ pressed }) => [
                styles.actionBtn,
                {
                  backgroundColor: theme.chipBg,
                  borderColor: theme.border,
                  opacity: pressed ? 0.75 : 1,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Print or save resume as PDF"
            >
              <Ionicons name="print-outline" size={16} color={theme.textPrimary} />
              {isWide ? (
                <Text style={[styles.actionText, { color: theme.textPrimary }]}>Print / PDF</Text>
              ) : null}
            </Pressable>
          ) : null}

          <Pressable
            onPress={onToggleTheme}
            style={({ pressed }) => [
              styles.iconBtn,
              {
                backgroundColor: theme.chipBg,
                borderColor: theme.border,
                opacity: pressed ? 0.75 : 1,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Toggle light or dark mode"
          >
            <Ionicons
              name={theme.mode === 'light' ? 'moon-outline' : 'sunny-outline'}
              size={18}
              color={theme.textPrimary}
            />
          </Pressable>
        </View>
      </View>

      {!isWide ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.mobileNavScroll}
        >
          {NAV_ITEMS.map((item) => (
            <Pressable
              key={item.key}
              onPress={() => onNavigate(item.key)}
              style={[
                styles.mobileNavPill,
                { backgroundColor: theme.chipBg, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.mobileNavText, { color: theme.textSecondary }]}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderBottomWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  inner: {
    maxWidth: 1060,
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandInitials: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  brandName: {
    fontSize: 15,
    fontWeight: '700',
  },
  brandSub: {
    fontSize: 11,
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  navButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  navText: {
    fontSize: 13,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileNavScroll: {
    paddingTop: 10,
    gap: 8,
  },
  mobileNavPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  mobileNavText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
