import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Search,
  X,
  MapPin,
  Navigation,
  Compass,
  Check,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';
import { Mosque } from '@/features/mosque/types/mosque';
import { MosqueService } from '@/features/mosque/services/mosqueService';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';

export default function MosqueFinderScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { location } = usePrayerStore();
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate distance from user's current city/coordinates and filter
  const filtered: Mosque[] = MosqueService.getNearbyMosques(
    location.latitude,
    location.longitude,
    searchQuery
  );

  const handleOpenDirections = (mosque: Mosque) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${mosque.latitude},${mosque.longitude}`;
    Linking.openURL(url).catch((err) => console.warn('Could not open map URL', err));
  };

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.card, borderBottomColor: theme.colors.cardBorder }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <ArrowLeft color={theme.colors.text} size={22} />
        </TouchableOpacity>

        <View style={styles.titleCenter}>
          <Typography variant="body" weight="bold">
            কাছাকাছি মসজিদ খুঁজুন
          </Typography>
          <Typography variant="caption" color={theme.colors.textSecondary}>
            Mosque Discovery • {location.city}
          </Typography>
        </View>

        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Search Bar */}
        <View style={[styles.searchBar, { backgroundColor: theme.colors.card, borderColor: theme.colors.cardBorder }]}>
          <Search color={theme.colors.textMuted} size={18} />
          <TextInput
            placeholder="মসজিদের নাম বা এলাকা খুঁজুন..."
            placeholderTextColor={theme.colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={[styles.searchInput, { color: theme.colors.text }]}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <X color={theme.colors.textMuted} size={16} />
            </TouchableOpacity>
          )}
        </View>

        {/* Mosques List */}
        <View style={styles.mosqueList}>
          {filtered.map((mosque) => (
            <Card key={mosque.id} variant="outlined" style={styles.mosqueCard}>
              <View style={styles.cardHeader}>
                <View style={{ flex: 1, paddingRight: 8 }}>
                  <Typography variant="title" weight="bold">
                    {mosque.nameBn}
                  </Typography>
                  <Typography variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 2 }}>
                    {mosque.nameEn}
                  </Typography>
                </View>

                <Badge
                  label={`${toBengaliNumerals(mosque.distanceKm || 0)} কিমি দূরে`}
                  variant="primary"
                  size="sm"
                />
              </View>

              <View style={styles.addressRow}>
                <MapPin color={theme.colors.primary} size={16} />
                <Typography variant="bodySm" color={theme.colors.textSecondary} style={{ marginLeft: 6 }}>
                  {mosque.addressBn}
                </Typography>
              </View>

              {/* Facilities Tags */}
              <View style={styles.facilityRow}>
                {mosque.hasWuduArea && (
                  <View style={[styles.facilityPill, { backgroundColor: theme.isDark ? '#1C2923' : '#E8F5EE' }]}>
                    <Typography variant="caption" color={theme.colors.primary}>
                      ✓ ওযুখানা
                    </Typography>
                  </View>
                )}
                {mosque.hasWomenSection && (
                  <View style={[styles.facilityPill, { backgroundColor: theme.isDark ? '#2D2817' : '#FDF7E7' }]}>
                    <Typography variant="caption" color={theme.colors.accent}>
                      ✓ মহিলাদের নামাজের স্থান
                    </Typography>
                  </View>
                )}
                {mosque.hasJummah && (
                  <View style={[styles.facilityPill, { backgroundColor: theme.isDark ? '#1C2923' : '#E8F5EE' }]}>
                    <Typography variant="caption" color={theme.colors.primary}>
                      ✓ জুমার নামাজ
                    </Typography>
                  </View>
                )}
              </View>

              {/* Direction Action Button */}
              <Button
                title="দিকনির্দেশনা দেখুন (Directions)"
                variant="outline"
                size="sm"
                fullWidth
                icon={<Navigation color={theme.colors.primary} size={16} />}
                onPress={() => handleOpenDirections(mosque)}
                style={{ marginTop: 12 }}
              />
            </Card>
          ))}
        </View>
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
  backBtn: { padding: 4 },
  titleCenter: { alignItems: 'center' },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
  },
  mosqueList: {
    gap: 12,
  },
  mosqueCard: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  facilityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginVertical: 4,
  },
  facilityPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
});
