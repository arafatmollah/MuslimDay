import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Compass,
  Navigation,
  MapPin,
  CheckCircle2,
  AlertCircle,
  RotateCw,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';
import {
  calculateQiblaBearing,
  calculateDistanceToMakkah,
} from '@/features/qibla/services/qiblaService';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';

export default function QiblaCompassScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { location } = usePrayerStore();

  const [heading, setHeading] = useState(0);

  const qiblaBearing = calculateQiblaBearing(location.latitude, location.longitude);
  const distanceKm = calculateDistanceToMakkah(location.latitude, location.longitude);

  // Needle angle relative to device's current heading
  const needleAngle = (qiblaBearing - heading + 360) % 360;
  const isAligned = Math.abs(needleAngle) < 4 || Math.abs(needleAngle - 360) < 4;

  const handleSimulateAlign = () => {
    // Allows user on web or emulator without magnetometer to align compass
    setHeading(qiblaBearing);
  };

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Top Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.card, borderBottomColor: theme.colors.cardBorder }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ArrowLeft color={theme.colors.text} size={22} />
        </TouchableOpacity>
        <Typography variant="title" weight="bold">ক্বিবলা কম্পাস</Typography>
        <TouchableOpacity onPress={() => setHeading(0)} style={styles.iconBtn}>
          <RotateCw color={theme.colors.textMuted} size={18} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Location & Distance Bar */}
        <Card variant="outlined" style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <View style={styles.iconLabel}>
                <MapPin color={theme.colors.primary} size={16} />
                <Typography variant="caption" color={theme.colors.textMuted}>আপনার অবস্থান</Typography>
              </View>
              <Typography variant="body" weight="bold">
                {location.city}, {location.country}
              </Typography>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoItem}>
              <View style={styles.iconLabel}>
                <Navigation color={theme.colors.accent} size={16} />
                <Typography variant="caption" color={theme.colors.textMuted}>মক্কার দূরত্ব</Typography>
              </View>
              <Typography variant="body" weight="bold">
                {toBengaliNumerals(distanceKm)} কি.মি.
              </Typography>
            </View>
          </View>
        </Card>

        {/* Alignment Status Banner */}
        <View style={styles.statusBannerWrapper}>
          {isAligned ? (
            <View style={[styles.statusBanner, { backgroundColor: '#2E7D32' }]}>
              <CheckCircle2 color="#FFFFFF" size={20} />
              <Typography variant="body" weight="bold" color="#FFFFFF">
                সরাসরি পবিত্র ক্বিবলামুখী (Facing Kaaba)
              </Typography>
            </View>
          ) : (
            <View style={[styles.statusBanner, { backgroundColor: theme.isDark ? '#2D2817' : '#FDF7E7', borderColor: '#D4AF37', borderWidth: 1 }]}>
              <Compass color="#B8860B" size={20} />
              <Typography variant="bodySm" weight="medium" color="#B8860B">
                পবিত্র ক্বিবলার কোণ: {toBengaliNumerals(qiblaBearing)}° (পশ্চিম-উত্তর-পশ্চিম)
              </Typography>
            </View>
          )}
        </View>

        {/* Big Compass Dial */}
        <View style={styles.compassWrapper}>
          <View
            style={[
              styles.outerDial,
              {
                borderColor: isAligned ? '#2E7D32' : theme.colors.primary,
                backgroundColor: theme.colors.card,
              },
            ]}
          >
            {/* Degree Markers */}
            <Typography variant="caption" weight="bold" color="#D32F2F" style={[styles.cardinal, styles.north]}>
              N (০°)
            </Typography>
            <Typography variant="caption" weight="bold" color={theme.colors.textMuted} style={[styles.cardinal, styles.east]}>
              E (৯০°)
            </Typography>
            <Typography variant="caption" weight="bold" color={theme.colors.textMuted} style={[styles.cardinal, styles.south]}>
              S (১৮০°)
            </Typography>
            <Typography variant="caption" weight="bold" color={theme.colors.textMuted} style={[styles.cardinal, styles.west]}>
              W (২৭০°)
            </Typography>

            {/* Center Qibla Pointer Needle */}
            <View
              style={[
                styles.needleContainer,
                {
                  transform: [{ rotate: `${needleAngle}deg` }],
                },
              ]}
            >
              {/* Kaaba Badge at tip of needle */}
              <View style={styles.kaabaTip}>
                <View style={[styles.kaabaIconBox, { backgroundColor: isAligned ? '#2E7D32' : theme.colors.primary }]}>
                  <Typography variant="caption" weight="bold" color="#FFFFFF" style={{ fontSize: 10 }}>
                    🕋
                  </Typography>
                </View>
                <View style={[styles.needleArrow, { borderBottomColor: isAligned ? '#2E7D32' : theme.colors.primary }]} />
              </View>

              {/* Center Pivot */}
              <View style={[styles.pivot, { backgroundColor: theme.colors.accent }]} />

              {/* Opposite Needle Tail */}
              <View style={styles.needleTail} />
            </View>
          </View>
        </View>

        {/* Degrees readout */}
        <View style={styles.readoutBox}>
          <Typography variant="h2" weight="bold" color={theme.colors.primary}>
            {toBengaliNumerals(qiblaBearing)}°
          </Typography>
          <Typography variant="caption" color={theme.colors.textSecondary}>
            উত্তর দিক থেকে ক্বিবলার সঠিক দিকদর্শন
          </Typography>
          {Platform.OS === 'web' && (
            <TouchableOpacity onPress={handleSimulateAlign} style={styles.alignDemoBtn}>
              <Typography variant="caption" color={theme.colors.primary} weight="bold">
                ক্বিবলার সাথে মেলান (Align Test)
              </Typography>
            </TouchableOpacity>
          )}
        </View>

        {/* Calibration Card */}
        <Card variant="outlined" style={styles.guideCard}>
          <View style={styles.guideHeader}>
            <AlertCircle color={theme.colors.textMuted} size={18} />
            <Typography variant="bodySm" weight="bold">কম্পাস ব্যবহারের সঠিক নিয়ম</Typography>
          </View>
          <Typography variant="caption" color={theme.colors.textSecondary} style={styles.guideText}>
            ১. ফোনটিকে একটি সমতল স্থানে অনুভূমিকভাবে (Flat) ধরুন।{'\n'}
            ২. চুম্বকীয় বস্তু, ল্যাপটপ বা ধাতব ফ্রেম থেকে ফোনটিকে দূরে রাখুন।{'\n'}
            ৩. সঠিক দিক নির্ণয়ে ফোনটিকে ইংরেজি '8' অক্ষরের মতো ঘুরিয়ে ক্যালিব্রেট করুন।
          </Typography>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  iconBtn: { padding: 8 },
  scrollContent: { padding: 16, alignItems: 'center', paddingBottom: 40 },
  infoCard: { width: '100%', padding: 14, marginBottom: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  infoItem: { flex: 1 },
  iconLabel: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  divider: { width: 1, height: 36, backgroundColor: '#E0E0E0', marginHorizontal: 12 },
  statusBannerWrapper: { width: '100%', marginBottom: 20 },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 12,
    gap: 8,
  },
  compassWrapper: {
    marginVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerDial: {
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  cardinal: { position: 'absolute' },
  north: { top: 12 },
  south: { bottom: 12 },
  east: { right: 12 },
  west: { left: 12 },
  needleContainer: {
    width: 240,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kaabaTip: {
    position: 'absolute',
    top: 10,
    alignItems: 'center',
  },
  kaabaIconBox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: -4,
  },
  needleArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 50,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  pivot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    zIndex: 10,
  },
  needleTail: {
    position: 'absolute',
    bottom: 30,
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 40,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#B0BEC5',
  },
  readoutBox: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  alignDemoBtn: {
    marginTop: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: 'rgba(46, 125, 50, 0.1)',
  },
  guideCard: {
    width: '100%',
    padding: 14,
  },
  guideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  guideText: {
    lineHeight: 20,
  },
});
