import React, { useState } from 'react';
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
  BookCheck,
  Clock,
  ChevronRight,
  Sparkles,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { KNOWLEDGE_ARTICLES } from '@/features/knowledge/data/articles';
import { KnowledgeCategory } from '@/features/knowledge/types/knowledge';

export default function KnowledgeCatalogScreen() {
  const router = useRouter();
  const { theme } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'সকল বিষয়' },
    { id: 'aqeedah', name: 'আক্বীদাহ' },
    { id: 'salah', name: 'নামাজ' },
    { id: 'fasting', name: 'রোজা' },
    { id: 'zakat', name: 'জাকাত' },
    { id: 'manners', name: 'সুন্নাত ও আদব' },
  ];

  const filteredArticles = KNOWLEDGE_ARTICLES.filter((art) => {
    if (selectedCategory !== 'all' && art.category !== selectedCategory) {
      return false;
    }
    if (!searchQuery) return true;
    const clean = searchQuery.toLowerCase().trim();
    return (
      art.titleBn.includes(clean) ||
      art.summaryBn.includes(clean) ||
      art.contentBn.includes(clean)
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
            ইসলামিক জ্ঞান ভাণ্ডার
          </Typography>
          <Typography variant="caption" color={theme.colors.textSecondary}>
            Authentic Islamic Articles & Sunnah
          </Typography>
        </View>

        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Search Bar */}
        <View style={[styles.searchBar, { backgroundColor: theme.colors.card, borderColor: theme.colors.cardBorder }]}>
          <Search color={theme.colors.textMuted} size={18} />
          <TextInput
            placeholder="বিষয় বা শব্দ দিয়ে অনুসন্ধান করুন..."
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

        {/* Category Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                style={[
                  styles.categoryPill,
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
                  {cat.name}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Featured Article Banner */}
        {!searchQuery && selectedCategory === 'all' && (
          <Card
            variant="accent"
            onPress={() => router.push('/knowledge/tawheed-essence' as any)}
            style={styles.featuredCard}
          >
            <View style={styles.featuredBadge}>
              <Sparkles color="#D4AF37" size={14} />
              <Typography variant="caption" weight="bold" color="#D4AF37" style={{ marginLeft: 4 }}>
                গুরুত্বপূর্ণ প্রবন্ধ • FEATURED
              </Typography>
            </View>

            <Typography variant="h3" color="#FFFFFF" weight="bold" style={styles.featuredTitle}>
              তাওহীদের অর্থ, গুরুত্ব ও প্রকারভেদ
            </Typography>

            <Typography variant="bodySm" color="rgba(255,255,255,0.9)" numberOfLines={2}>
              তাওহীদ ইসলামের মূল ভিত্তি। তাওহীদে রুবূবিয়্যাহ, উলূহিয়্যাহ ও আসমা ওয়াস সিফাতের বিশদ আলোচনা।
            </Typography>

            <View style={styles.featuredFooter}>
              <View style={styles.timeRow}>
                <Clock color="rgba(255,255,255,0.8)" size={14} />
                <Typography variant="caption" color="rgba(255,255,255,0.8)" style={{ marginLeft: 4 }}>
                  ৪ মিনিট পড়ার সময়
                </Typography>
              </View>

              <Typography variant="caption" weight="bold" color="#FFFFFF">
                সম্পূর্ণ পড়ুন →
              </Typography>
            </View>
          </Card>
        )}

        {/* Article Cards */}
        <View style={styles.articlesList}>
          {filteredArticles.map((art) => (
            <Card
              key={art.id}
              variant="outlined"
              onPress={() => router.push(`/knowledge/${art.id}` as any)}
              style={styles.articleCard}
            >
              <View style={styles.articleHeader}>
                <Badge label={art.categoryNameBn} variant="primary" size="sm" />
                <View style={styles.timeRow}>
                  <Clock color={theme.colors.textMuted} size={14} />
                  <Typography variant="caption" color={theme.colors.textMuted} style={{ marginLeft: 4 }}>
                    {art.readTimeMinutes} মিনিট
                  </Typography>
                </View>
              </View>

              <Typography variant="title" weight="bold" style={styles.articleTitle}>
                {art.titleBn}
              </Typography>

              <Typography variant="bodySm" color={theme.colors.textSecondary} numberOfLines={2} style={styles.articleSummary}>
                {art.summaryBn}
              </Typography>

              <View style={styles.articleFooter}>
                <Typography variant="caption" color={theme.colors.textMuted}>
                  {art.references[0]}
                </Typography>
                <ChevronRight color={theme.colors.primary} size={18} />
              </View>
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
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
  },
  categoryScroll: {
    gap: 8,
    paddingBottom: 14,
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  featuredCard: {
    padding: 20,
    marginBottom: 16,
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featuredTitle: {
    marginBottom: 6,
  },
  featuredFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  articlesList: {
    gap: 12,
  },
  articleCard: {
    padding: 16,
  },
  articleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  articleTitle: {
    marginBottom: 6,
  },
  articleSummary: {
    lineHeight: 20,
    marginBottom: 10,
  },
  articleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
});
