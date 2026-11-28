import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Search,
  X,
  Heart,
  CheckCircle2,
  Circle,
  Sparkles,
  BookOpen,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { Button } from '@/shared/components/Button';
import { useNamesStore } from '@/features/asmaul-husna/stores/useNamesStore';
import { AllahName } from '@/features/asmaul-husna/types/name';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';

export default function AsmaulHusnaScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const {
    names,
    favorites,
    memorized,
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    selectedName,
    setSelectedName,
    toggleFavorite,
    toggleMemorized,
    getProgress,
    loadData,
  } = useNamesStore();

  useEffect(() => {
    loadData();
  }, []);

  const progress = getProgress();

  const filteredNames = names.filter((n) => {
    // Filter by tab
    if (activeFilter === 'favorites' && !favorites.includes(n.id)) return false;
    if (activeFilter === 'memorized' && !memorized.includes(n.id)) return false;

    // Filter by search
    if (!searchQuery) return true;
    const clean = searchQuery.toLowerCase().trim();
    return (
      n.id.toString() === clean ||
      n.arabic.includes(clean) ||
      n.transliterationBn.includes(clean) ||
      n.meaningBn.includes(clean) ||
      n.transliterationEn.toLowerCase().includes(clean) ||
      n.meaningEn.toLowerCase().includes(clean)
    );
  });

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Top Header */}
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
            আসমাউল হুসনা (৯৯টি নাম)
          </Typography>
          <Typography variant="caption" color={theme.colors.textSecondary}>
            99 Beautiful Names of Allah
          </Typography>
        </View>

        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Hadith Quote Card */}
        <Card variant="subtle" style={styles.quoteCard}>
          <View style={styles.quoteRow}>
            <View style={[styles.iconCircle, { backgroundColor: theme.isDark ? '#2D2817' : '#FDF7E7' }]}>
              <Sparkles color={theme.colors.accent} size={20} />
            </View>
            <View style={{ flex: 1 }}>
              <Typography variant="bodySm" weight="bold" color={theme.colors.accent}>
                হাদিসের সুসংবাদ
              </Typography>
              <Typography variant="bodySm" color={theme.colors.text} style={{ marginTop: 2 }}>
                "নিশ্চয়ই আল্লাহর ৯৯টি নাম রয়েছে; যে ব্যক্তি এগুলো সংরক্ষণ ও আত্মস্থ করবে, সে জান্নাতে প্রবেশ করবে।"
              </Typography>
              <Typography variant="caption" color={theme.colors.textMuted} style={{ marginTop: 4 }}>
                — সহীহ বুখারী • ২৭৩৬
              </Typography>
            </View>
          </View>
        </Card>

        {/* Learning Progress Card */}
        <Card variant="accent" style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <View>
              <Typography variant="caption" weight="bold" color="rgba(255,255,255,0.85)">
                মুখস্থের অগ্রগতি • MEMORIZATION PROGRESS
              </Typography>
              <Typography variant="h2" color="#FFFFFF" weight="bold" style={{ marginTop: 2 }}>
                {toBengaliNumerals(progress.memorized)} / {toBengaliNumerals(progress.total)} টি নাম
              </Typography>
            </View>
            <Badge label={`${progress.percentage}% সম্পন্ন`} variant="accent" size="md" />
          </View>

          <ProgressBar
            progress={progress.percentage / 100}
            height={8}
            color="#D4AF37"
            style={styles.progressBar}
          />
        </Card>

        {/* Search Bar */}
        <View style={[styles.searchBar, { backgroundColor: theme.colors.card, borderColor: theme.colors.cardBorder }]}>
          <Search color={theme.colors.textMuted} size={18} />
          <TextInput
            placeholder="নাম বা অর্থ দিয়ে খুঁজুন..."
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

        {/* Filter Tabs */}
        <View style={styles.filterRow}>
          {[
            { id: 'all', label: `সকল (${names.length})` },
            { id: 'favorites', label: `পছন্দ (${favorites.length})` },
            { id: 'memorized', label: `মুখস্থ (${memorized.length})` },
          ].map((f) => {
            const isSelected = activeFilter === f.id;
            return (
              <TouchableOpacity
                key={f.id}
                onPress={() => setActiveFilter(f.id as any)}
                style={[
                  styles.filterBtn,
                  {
                    backgroundColor: isSelected
                      ? theme.colors.primary
                      : theme.isDark
                      ? '#1C2923'
                      : '#E8F5EE',
                  },
                ]}
              >
                <Typography
                  variant="caption"
                  weight="bold"
                  color={isSelected ? '#FFFFFF' : theme.colors.primary}
                >
                  {f.label}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Names Grid */}
        <View style={styles.namesGrid}>
          {filteredNames.map((name) => {
            const isFav = favorites.includes(name.id);
            const isMem = memorized.includes(name.id);

            return (
              <Card
                key={name.id}
                variant="outlined"
                onPress={() => setSelectedName(name)}
                style={styles.nameCard}
              >
                <View style={styles.cardTopRow}>
                  <View style={[styles.idBadge, { backgroundColor: theme.isDark ? '#1C2923' : '#E8F5EE' }]}>
                    <Typography variant="caption" weight="bold" color={theme.colors.primary}>
                      {name.id}
                    </Typography>
                  </View>

                  <View style={styles.cardActions}>
                    <TouchableOpacity
                      onPress={() => toggleFavorite(name.id)}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                      <Heart
                        color={isFav ? '#EF4444' : theme.colors.textMuted}
                        fill={isFav ? '#EF4444' : 'transparent'}
                        size={18}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => toggleMemorized(name.id)}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      style={{ marginLeft: 8 }}
                    >
                      <CheckCircle2
                        color={isMem ? theme.colors.success : theme.colors.textMuted}
                        size={18}
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Arabic Calligraphy */}
                <Typography variant="arabic" style={styles.nameArabic}>
                  {name.arabic}
                </Typography>

                <Typography variant="body" weight="bold" align="center" style={styles.nameBn}>
                  {name.transliterationBn}
                </Typography>

                <Typography variant="caption" color={theme.colors.textSecondary} align="center" numberOfLines={1}>
                  {name.meaningBn}
                </Typography>
              </Card>
            );
          })}
        </View>
      </ScrollView>

      {/* Name Details Modal */}
      {selectedName && (
        <Modal
          visible={!!selectedName}
          animationType="fade"
          transparent
          onRequestClose={() => setSelectedName(null)}
        >
          <View style={styles.modalOverlay}>
            <View style={[styles.modalCard, { backgroundColor: theme.colors.card }]}>
              <View style={styles.modalHeader}>
                <Badge label={`নাম নং ${toBengaliNumerals(selectedName.id)}`} variant="primary" />
                <TouchableOpacity onPress={() => setSelectedName(null)}>
                  <X color={theme.colors.text} size={22} />
                </TouchableOpacity>
              </View>

              <Typography variant="arabic" style={styles.modalArabic}>
                {selectedName.arabic}
              </Typography>

              <Typography variant="h2" weight="bold" align="center" style={{ marginTop: 4 }}>
                {selectedName.transliterationBn} ({selectedName.transliterationEn})
              </Typography>

              <Typography variant="title" color={theme.colors.primary} weight="semibold" align="center" style={{ marginVertical: 6 }}>
                "{selectedName.meaningBn}"
              </Typography>

              <Typography variant="bodySm" color={theme.colors.textSecondary} align="center" style={{ fontStyle: 'italic', marginBottom: 14 }}>
                "{selectedName.meaningEn}"
              </Typography>

              <Card variant="subtle" style={styles.modalExplanation}>
                <Typography variant="caption" weight="bold" color={theme.colors.primary} style={{ marginBottom: 4 }}>
                  ব্যাখ্যা ও আত্মিক তাৎপর্য
                </Typography>
                <Typography variant="bodySm" style={{ lineHeight: 22 }}>
                  {selectedName.explanationBn}
                </Typography>
              </Card>

              <View style={styles.modalActions}>
                <Button
                  title={memorized.includes(selectedName.id) ? 'মুখস্থ সম্পন্ন ✓' : 'মুখস্থ হিসেবে চিহ্নিত করুন'}
                  variant={memorized.includes(selectedName.id) ? 'outline' : 'primary'}
                  fullWidth
                  onPress={() => toggleMemorized(selectedName.id)}
                />
              </View>
            </View>
          </View>
        </Modal>
      )}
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
  quoteCard: {
    padding: 14,
    marginBottom: 14,
  },
  quoteRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressCard: {
    padding: 18,
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressBar: {
    marginTop: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  namesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  nameCard: {
    width: '48%',
    padding: 14,
    alignItems: 'center',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
  },
  idBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nameArabic: {
    fontSize: 26,
    lineHeight: 34,
    textAlign: 'center',
    marginVertical: 4,
  },
  nameBn: {
    marginTop: 2,
    marginBottom: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 20,
    padding: 22,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalArabic: {
    fontSize: 42,
    lineHeight: 56,
    textAlign: 'center',
    marginVertical: 8,
  },
  modalExplanation: {
    padding: 14,
    marginVertical: 14,
  },
  modalActions: {
    marginTop: 6,
  },
});
