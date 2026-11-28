import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Search,
  X,
  Bookmark,
  BookmarkCheck,
  RotateCcw,
  Check,
  Share2,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { useDuaStore } from '@/features/dua/stores/useDuaStore';
import { DUA_CATEGORIES } from '@/features/dua/data/duasData';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';
import { DuaCategory } from '@/features/dua/types/dua';

export default function DuasCatalogScreen() {
  const router = useRouter();
  const { theme } = useTheme();

  const {
    selectedCategory,
    searchQuery,
    bookmarkedDuaIds,
    counters,
    setSelectedCategory,
    setSearchQuery,
    loadBookmarks,
    toggleBookmark,
    incrementCounter,
    resetCounter,
    getFilteredDuas,
  } = useDuaStore();

  useEffect(() => {
    loadBookmarks();
  }, []);

  const filteredDuas = getFilteredDuas();

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Top Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.card, borderBottomColor: theme.colors.cardBorder }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ArrowLeft color={theme.colors.text} size={22} />
        </TouchableOpacity>
        <Typography variant="title" weight="bold">হিসনুল মুসলিম • দোয়া ও আজকার</Typography>
        <View style={{ width: 36 }} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchSection}>
        <View style={[styles.searchBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.cardBorder }]}>
          <Search color={theme.colors.textMuted} size={18} />
          <TextInput
            placeholder="দোয়া, অর্থ বা বিষয় দিয়ে খুঁজুন..."
            placeholderTextColor={theme.colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={[styles.searchInput, { color: theme.colors.text }]}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X color={theme.colors.textMuted} size={18} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Category Pills Carousel */}
      <View style={styles.categoriesWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
          <TouchableOpacity
            onPress={() => setSelectedCategory('all')}
            style={[
              styles.categoryPill,
              {
                backgroundColor: selectedCategory === 'all' ? theme.colors.primary : theme.colors.card,
                borderColor: selectedCategory === 'all' ? theme.colors.primary : theme.colors.cardBorder,
              },
            ]}
          >
            <Typography
              variant="caption"
              weight="bold"
              color={selectedCategory === 'all' ? '#FFFFFF' : theme.colors.textSecondary}
            >
              সকল দোয়া
            </Typography>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSelectedCategory('bookmarks' as any)}
            style={[
              styles.categoryPill,
              {
                backgroundColor: (selectedCategory as any) === 'bookmarks' ? theme.colors.accent : theme.colors.card,
                borderColor: (selectedCategory as any) === 'bookmarks' ? theme.colors.accent : theme.colors.cardBorder,
              },
            ]}
          >
            <Typography
              variant="caption"
              weight="bold"
              color={(selectedCategory as any) === 'bookmarks' ? '#FFFFFF' : theme.colors.textSecondary}
            >
              বুকমার্ক ({toBengaliNumerals(bookmarkedDuaIds.length)})
            </Typography>
          </TouchableOpacity>

          {DUA_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setSelectedCategory(cat.id)}
              style={[
                styles.categoryPill,
                {
                  backgroundColor: selectedCategory === cat.id ? theme.colors.primary : theme.colors.card,
                  borderColor: selectedCategory === cat.id ? theme.colors.primary : theme.colors.cardBorder,
                },
              ]}
            >
              <Typography
                variant="caption"
                weight="bold"
                color={selectedCategory === cat.id ? '#FFFFFF' : theme.colors.textSecondary}
              >
                {cat.titleBn}
              </Typography>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Duas List */}
      <ScrollView contentContainerStyle={styles.scrollList}>
        {filteredDuas.length === 0 ? (
          <View style={styles.emptyState}>
            <Typography variant="body" color={theme.colors.textSecondary}>
              কোনো দোয়া পাওয়া যায়নি
            </Typography>
          </View>
        ) : (
          filteredDuas.map((dua) => {
            const isBookmarked = bookmarkedDuaIds.includes(dua.id);
            const count = counters[dua.id] || 0;
            const isTargetReached = count >= dua.targetCount;

            return (
              <Card key={dua.id} variant="outlined" style={styles.duaCard}>
                {/* Card Header */}
                <View style={styles.duaCardHeader}>
                  <View style={styles.categoryBadgeWrapper}>
                    <Badge label={dua.categoryNameBn} variant="primary" size="sm" />
                    <Badge label={dua.reference} variant="muted" size="sm" />
                  </View>
                  <TouchableOpacity
                    onPress={() => toggleBookmark(dua.id, dua.category)}
                    style={styles.bookmarkBtn}
                  >
                    {isBookmarked ? (
                      <BookmarkCheck color={theme.colors.accent} size={22} />
                    ) : (
                      <Bookmark color={theme.colors.textMuted} size={22} />
                    )}
                  </TouchableOpacity>
                </View>

                {/* Title */}
                <Typography variant="title" weight="bold" style={styles.duaTitle}>
                  {dua.titleBn}
                </Typography>
                <Typography variant="caption" color={theme.colors.textMuted} style={styles.duaSubtitle}>
                  {dua.titleEn}
                </Typography>

                {/* Arabic Text */}
                <View style={[styles.arabicBox, { backgroundColor: theme.isDark ? '#1C2923' : '#F4F9F6' }]}>
                  <Typography variant="h2" weight="bold" color={theme.colors.primary} style={styles.arabicText}>
                    {dua.arabic}
                  </Typography>
                </View>

                {/* Transliteration */}
                <View style={styles.textSection}>
                  <Typography variant="caption" weight="bold" color={theme.colors.textMuted}>
                    উচ্চারণ:
                  </Typography>
                  <Typography variant="body" style={styles.translitText}>
                    {dua.transliterationBn}
                  </Typography>
                </View>

                {/* Bengali Meaning */}
                <View style={styles.textSection}>
                  <Typography variant="caption" weight="bold" color={theme.colors.textMuted}>
                    অনুবাদ:
                  </Typography>
                  <Typography variant="bodySm" color={theme.colors.textSecondary} style={styles.meaningText}>
                    {dua.translationBn}
                  </Typography>
                </View>

                {/* Virtue if present */}
                {dua.virtueBn ? (
                  <View style={[styles.virtueBox, { backgroundColor: theme.isDark ? '#2D2817' : '#FDF8E7' }]}>
                    <Typography variant="caption" color="#B8860B">
                      ফজিলত: {dua.virtueBn}
                    </Typography>
                  </View>
                ) : null}

                {/* Repeat Counter Footer */}
                <View style={[styles.counterFooter, { borderTopColor: theme.colors.cardBorder }]}>
                  <View style={styles.counterLeft}>
                    <Typography variant="caption" color={theme.colors.textMuted}>
                      পড়ার সংখ্যা লক্ষ্য: {toBengaliNumerals(dua.targetCount)} বার
                    </Typography>
                  </View>

                  <View style={styles.counterControls}>
                    {count > 0 && (
                      <TouchableOpacity
                        onPress={() => resetCounter(dua.id)}
                        style={[styles.smallBtn, { borderColor: theme.colors.cardBorder }]}
                      >
                        <RotateCcw color={theme.colors.textMuted} size={16} />
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      onPress={() => incrementCounter(dua.id, dua.targetCount)}
                      style={[
                        styles.countBtn,
                        {
                          backgroundColor: isTargetReached
                            ? '#2E7D32'
                            : theme.isDark
                            ? '#1C2923'
                            : '#E8F5EE',
                          borderColor: isTargetReached ? '#2E7D32' : theme.colors.primary,
                        },
                      ]}
                    >
                      {isTargetReached ? (
                        <>
                          <Check color="#FFFFFF" size={16} />
                          <Typography variant="caption" weight="bold" color="#FFFFFF">
                            সম্পন্ন ({toBengaliNumerals(count)}/{toBengaliNumerals(dua.targetCount)})
                          </Typography>
                        </>
                      ) : (
                        <Typography variant="caption" weight="bold" color={theme.colors.primary}>
                          পাঠ করুন ({toBengaliNumerals(count)}/{toBengaliNumerals(dua.targetCount)})
                        </Typography>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              </Card>
            );
          })
        )}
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
  searchSection: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14 },
  categoriesWrapper: { paddingBottom: 10 },
  categoryScroll: { paddingHorizontal: 16, gap: 8 },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  scrollList: { padding: 16, gap: 16, paddingBottom: 40 },
  emptyState: { alignItems: 'center', paddingVertical: 40 },
  duaCard: { padding: 16, borderRadius: 16 },
  duaCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryBadgeWrapper: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  bookmarkBtn: { padding: 6 },
  duaTitle: { fontSize: 18, lineHeight: 24, marginTop: 4 },
  duaSubtitle: { marginBottom: 12 },
  arabicBox: {
    padding: 16,
    borderRadius: 12,
    marginVertical: 10,
    alignItems: 'flex-end',
  },
  arabicText: {
    fontSize: 22,
    lineHeight: 38,
    textAlign: 'right',
  },
  textSection: { marginVertical: 6 },
  translitText: { marginTop: 2, fontStyle: 'italic', lineHeight: 22 },
  meaningText: { marginTop: 2, lineHeight: 20 },
  virtueBox: {
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
  },
  counterFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    marginTop: 14,
    paddingTop: 12,
  },
  counterLeft: { flex: 1 },
  counterControls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  smallBtn: {
    padding: 8,
    borderWidth: 1,
    borderRadius: 8,
  },
  countBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
  },
});
