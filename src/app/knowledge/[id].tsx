import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Share2,
  Clock,
  BookOpen,
  CheckCircle2,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { KNOWLEDGE_ARTICLES } from '@/features/knowledge/data/articles';

export default function ArticleDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useTheme();

  const article = KNOWLEDGE_ARTICLES.find((a) => a.id === id) || KNOWLEDGE_ARTICLES[0];

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${article.titleBn}\n\n${article.summaryBn}\n\nপড়ুন NoorDaily অ্যাপে।`,
      });
    } catch (e) {
      // share cancelled
    }
  };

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

        <Badge label={article.categoryNameBn} variant="primary" />

        <TouchableOpacity onPress={handleShare} style={styles.shareBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Share2 color={theme.colors.text} size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Title */}
        <Typography variant="h1" weight="bold" style={styles.title}>
          {article.titleBn}
        </Typography>

        <View style={styles.metaRow}>
          <View style={styles.timeRow}>
            <Clock color={theme.colors.textMuted} size={14} />
            <Typography variant="caption" color={theme.colors.textMuted} style={{ marginLeft: 4 }}>
              পড়ার সময়: {article.readTimeMinutes} মিনিট
            </Typography>
          </View>
        </View>

        {/* Summary Card */}
        <Card variant="subtle" style={styles.summaryCard}>
          <Typography variant="body" weight="medium" color={theme.colors.primary} style={{ lineHeight: 22 }}>
            সারসংক্ষেপ: {article.summaryBn}
          </Typography>
        </Card>

        {/* Main Article Content */}
        <View style={styles.body}>
          {article.contentBn.split('\n\n').map((paragraph, idx) => (
            <Typography
              key={idx}
              variant="body"
              style={[
                styles.paragraph,
                paragraph.startsWith('১.') || paragraph.startsWith('২.') || paragraph.startsWith('৩.')
                  ? { fontWeight: '600', color: theme.colors.primary }
                  : {},
              ]}
            >
              {paragraph}
            </Typography>
          ))}
        </View>

        {/* References Card */}
        <Card variant="outlined" style={styles.referencesCard}>
          <View style={styles.refHeader}>
            <CheckCircle2 color={theme.colors.primary} size={18} />
            <Typography variant="bodySm" weight="bold" style={{ marginLeft: 6 }}>
              প্রামাণ্য ইসলামিক উৎস ও রেফারেন্স
            </Typography>
          </View>

          <View style={styles.refList}>
            {article.references.map((ref, idx) => (
              <Typography key={idx} variant="caption" color={theme.colors.textSecondary} style={styles.refItem}>
                • {ref}
              </Typography>
            ))}
          </View>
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
  backBtn: { padding: 4 },
  shareBtn: { padding: 4 },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    marginBottom: 8,
    lineHeight: 34,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryCard: {
    padding: 16,
    marginBottom: 20,
  },
  body: {
    gap: 14,
    marginBottom: 24,
  },
  paragraph: {
    lineHeight: 26,
  },
  referencesCard: {
    padding: 16,
  },
  refHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  refList: {
    gap: 6,
  },
  refItem: {
    lineHeight: 18,
  },
});
