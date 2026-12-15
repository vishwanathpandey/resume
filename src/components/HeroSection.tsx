import React, { useState } from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RESUME_DATA } from '../data/resumeData';
import { ThemePalette } from '../theme/tokens';

interface HeroSectionProps {
  theme: ThemePalette;
  isWide: boolean;
}

export function HeroSection({ theme, isWide }: HeroSectionProps) {
  const { profile, highlights } = RESUME_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(profile.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        return;
      } catch {
        // Fallback to mailto below if clipboard permission fails
      }
    }
    Linking.openURL(`mailto:${profile.email}`);
  };

  return (
    <View
      style={[
        styles.heroCard,
        {
          backgroundColor: theme.heroGradientStart,
          borderColor: theme.borderStrong,
        },
      ]}
    >
      <View style={[styles.topRow, isWide ? styles.topRowWide : styles.topRowCompact]}>
        <View style={styles.identityBlock}>
          <View style={styles.nameRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{profile.initials}</Text>
            </View>
            <View style={styles.nameTitleCol}>
              <View style={styles.badgePill}>
                <View style={styles.pulseDot} />
                <Text style={styles.badgeText}>{profile.yearsLabel}</Text>
              </View>
              <Text style={[styles.name, !isWide && styles.nameCompact]}>
                {profile.name}
              </Text>
              <Text style={styles.headline}>{profile.headline}</Text>
            </View>
          </View>

          <View style={styles.contactRow}>
            <Pressable
              onPress={() => Linking.openURL(`mailto:${profile.email}`)}
              style={({ pressed }) => [styles.contactChip, pressed && styles.pressed]}
              accessibilityRole="link"
            >
              <Ionicons name="mail-outline" size={14} color="#93C5FD" />
              <Text style={styles.contactText}>{profile.email}</Text>
            </Pressable>

            <Pressable
              onPress={() => Linking.openURL(`tel:${profile.phoneRaw}`)}
              style={({ pressed }) => [styles.contactChip, pressed && styles.pressed]}
              accessibilityRole="link"
            >
              <Ionicons name="call-outline" size={14} color="#93C5FD" />
              <Text style={styles.contactText}>{profile.phone}</Text>
            </Pressable>

            <View style={styles.contactChip}>
              <Ionicons name="location-outline" size={14} color="#93C5FD" />
              <Text style={styles.contactText}>{profile.location}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.addressBox, !isWide && styles.addressBoxCompact]}>
          <Text style={styles.addressLabel}>ADDRESS</Text>
          {profile.addressLines.map((line) => (
            <Text key={line} style={styles.addressLine}>
              {line}
            </Text>
          ))}
        </View>
      </View>

      <View style={[styles.footerRow, !isWide && styles.footerRowCompact]}>
        <View style={styles.statsRow}>
          {highlights.map((item) => (
            <View key={item.label} style={styles.statCard}>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.ctaRow}>
          <Pressable
            onPress={() => Linking.openURL(`mailto:${profile.email}`)}
            style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
            accessibilityRole="button"
          >
            <Ionicons name="paper-plane-outline" size={16} color="#0F172A" />
            <Text style={styles.primaryBtnText}>Contact Me</Text>
          </Pressable>

          <Pressable
            onPress={handleCopyEmail}
            style={({ pressed }) => [styles.secondaryBtn, pressed && styles.pressed]}
            accessibilityRole="button"
          >
            <Ionicons
              name={copied ? 'checkmark-outline' : 'copy-outline'}
              size={16}
              color="#E2E8F0"
            />
            <Text style={styles.secondaryBtnText}>
              {copied ? 'Email Copied!' : 'Copy Email'}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 26,
    marginBottom: 20,
    gap: 22,
    shadowColor: '#020617',
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  topRow: {
    justifyContent: 'space-between',
    gap: 20,
  },
  topRowWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  topRowCompact: {
    flexDirection: 'column',
  },
  identityBlock: {
    flex: 1,
    gap: 16,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flexWrap: 'wrap',
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 18,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#60A5FA',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 1,
  },
  nameTitleCol: {
    flex: 1,
    minWidth: 220,
    gap: 4,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: 'rgba(37, 99, 235, 0.25)',
    borderColor: 'rgba(96, 165, 250, 0.4)',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 4,
  },
  pulseDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#34D399',
  },
  badgeText: {
    color: '#BFDBFE',
    fontSize: 12,
    fontWeight: '600',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  nameCompact: {
    fontSize: 26,
  },
  headline: {
    color: '#93C5FD',
    fontSize: 16,
    fontWeight: '600',
  },
  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  contactChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  contactText: {
    color: '#E2E8F0',
    fontSize: 13,
    fontWeight: '500',
  },
  addressBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 12,
    padding: 14,
    minWidth: 210,
  },
  addressBoxCompact: {
    alignSelf: 'stretch',
  },
  addressLabel: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 4,
  },
  addressLine: {
    color: '#E2E8F0',
    fontSize: 13,
    lineHeight: 19,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 16,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.12)',
  },
  footerRowCompact: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  statLabel: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  primaryBtnText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  secondaryBtnText: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.78,
  },
});
