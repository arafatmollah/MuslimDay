import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Search,
  X,
  BookOpen,
  Bookmark,
  Layers,
  SlidersHorizontal,
  BookmarkCheck,
  ChevronRight,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { SurahCard } from '@/features/quran/components/SurahCard';
import { JuzCard } from '@/features/quran/components/JuzCard';
import { QuranAudioBar } from '@/features/quran/components/QuranAudioBar';
import { QuranService } from '@/features/quran/services/quranService';
import { ALL_JUZ_METADATA } from '@/features/quran/data/juzMetadata';
import { useQuranStore } from '@/features/quran/stores/useQuranStore';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';

export default function QuranTab() {
  const router = useRouter();
  const { theme } = useTheme();
  const {
    searchQuery,
    setSearchQuery,
    activeTab,
    setActiveTab,
    bookmarks,
    loadBookmarks,
    lastRead,
    loadLastRead,
  } = useQuranStore();

  useEffect(() => {
    loadBookmarks();
    loadLastRead();
  }, []);

  const filteredSurahs = QuranService.searchSurahs(searchQuery);

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View>
            <Typography variant="h2" weight="bold">The Holy Quran</Typography>
            <Typography variant="bodySm" color={theme.colors.textSecondary}>
              আল কুরআনুল কারীম • ১১৪টি সূরা
            </Typography>
          </View>

          <TouchableOpacity
            onPress={() => router.push('/modal/quran-settings')}
            style={[
              styles.iconButton,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.cardBorder,
              },
            ]}
          >
            <SlidersHorizontal color={theme.colors.textSecondary} size={18} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.cardBorder,
            },
          ]}
        >
          <Search color={theme.colors.textMuted} size={18} />
          <TextInput
            placeholder="Search by Surah name, number, or meaning..."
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

        {/* Segmented Controls */}
        <View
          style={[
            styles.segmentsRow,
            {
              backgroundColor: theme.isDark ? '#141A17' : '#EFF4F1',
              borderColor: theme.colors.cardBorder,
            },
          ]}
        >
          {[
            { id: 'surahs', title: `সূরা (${filteredSurahs.length})` },
            { id: 'juz', title: 'পারা (৩০)' },
            { id: 'bookmarks', title: `বুকমার্ক (${bookmarks.length})` },
          ].map((seg) => {
            const isSelected = activeTab === seg.id;
            return (
              <TouchableOpacity
                key={seg.id}
                activeOpacity={0.7}
                onPress={() => setActiveTab(seg.id as any)}
                style={[
                  styles.segmentBtn,
                  {
                    backgroundColor: isSelected
                      ? theme.isDark
                        ? theme.colors.primary
                        : '#FFFFFF'
                      : 'transparent',
                    shadowColor: '#000',
                    shadowOpacity: isSelected ? 0.06 : 0,
                    shadowRadius: 4,
                    shadowOffset: { width: 0, height: 1 },
                    elevation: isSelected ? 2 : 0,
                  },
                ]}
              >
                <Typography
                  variant="caption"
                  weight={isSelected ? 'bold' : 'medium'}
                  color={
                    isSelected
                      ? theme.isDark
                        ? '#FFFFFF'
                        : theme.colors.primary
                      : theme.colors.textMuted
                  }
                  style={styles.segText}
                >
                  {seg.title}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Main Content Area */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollList}
      >
        {/* Last Read Resume Banner (Only in Surahs tab when search is empty) */}
        {activeTab === 'surahs' && !searchQuery && lastRead && (
          <Card
            variant="accent"
            onPress={() => router.push(`/quran/${lastRead.surahNumber}` as any)}
            style={styles.lastReadCard}
          >
            <View style={styles.lastReadRow}>
              <View>
                <Typography variant="caption" weight="bold" color="rgba(255,255,255,0.85)">
                  সর্বশেষ পাঠ • LAST READ
                </Typography>
                <Typography variant="title" color="#FFFFFF" weight="bold" style={styles.lastReadSurah}>
                  {lastRead.surahName}
                </Typography>
                <Typography variant="caption" color="rgba(255,255,255,0.9)">
                  আয়াত নং {toBengaliNumerals(lastRead.ayahNumber)}
                </Typography>
              </View>

              <View style={styles.resumePill}>
                <Typography variant="caption" weight="bold" color={theme.colors.primary}>
                  পড়া চালিয়ে যান
                </Typography>
                <ChevronRight color={theme.colors.primary} size={14} />
              </View>
            </View>
          </Card>
        )}

        {/* Tab 1: Surahs List */}
        {activeTab === 'surahs' && (
          <View>
            {filteredSurahs.map((surah) => (
              <SurahCard key={surah.number} surah={surah} />
            ))}
          </View>
        )}

        {/* Tab 2: Juz List */}
        {activeTab === 'juz' && (
          <View>
            {ALL_JUZ_METADATA.map((juz) => (
              <JuzCard key={juz.number} juz={juz} />
            ))}
          </View>
        )}

        {/* Tab 3: Bookmarks List */}
        {activeTab === 'bookmarks' && (
          <View>
            {bookmarks.length === 0 ? (
              <Card variant="subtle" style={styles.emptyBookmarks}>
                <Bookmark color={theme.colors.textMuted} size={36} />
                <Typography variant="title" weight="semibold" style={{ marginTop: 12 }}>
                  কোন বুকমার্ক নেই
                </Typography>
                <Typography variant="bodySm" color={theme.colors.textSecondary} align="center" style={{ marginTop: 4 }}>
                  কুরআন পড়ার সময় যেকোনো আয়াতের বুকমার্ক আইকনে ট্যাপ করে এখানে সংরক্ষণ করতে পারেন।
                </Typography>
              </Card>
            ) : (
              bookmarks.map((bm) => (
                <Card
                  key={`${bm.surahNumber}_${bm.ayahNumber}`}
                  variant="outlined"
                  onPress={() => router.push(`/quran/${bm.surahNumber}` as any)}
                  style={styles.bookmarkCard}
                >
                  <View style={styles.bookmarkRow}>
                    <View style={styles.bookmarkIconCircle}>
                      <BookmarkCheck color={theme.colors.accent} size={20} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Typography variant="body" weight="bold">
                        {bm.surahName} • আয়াত {toBengaliNumerals(bm.ayahNumber)}
                      </Typography>
                      {bm.ayahText && (
                        <Typography variant="caption" color={theme.colors.textSecondary} numberOfLines={2}>
                          "{bm.ayahText}"
                        </Typography>
                      )}
                    </View>
                    <ChevronRight color={theme.colors.textMuted} size={18} />
                  </View>
                </Card>
              ))
            )}
          </View>
        )}
      </ScrollView>

      {/* Floating Audio Bar */}
      <QuranAudioBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 44,
    borderRadius: 14,
    borderWidth: 0.8,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13.5,
  },
  segmentsRow: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: 9999,
    borderWidth: 0.8,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segText: {
    letterSpacing: 0.2,
  },
  scrollList: {
    paddingHorizontal: 20,
    paddingBottom: 90,
  },
  lastReadCard: {
    padding: 16,
    borderRadius: 20,
    marginBottom: 14,
  },
  lastReadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastReadSurah: {
    marginTop: 2,
    marginBottom: 2,
  },
  resumePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  emptyBookmarks: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  bookmarkCard: {
    padding: 14,
    marginBottom: 8,
  },
  bookmarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bookmarkIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(212,175,55,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
