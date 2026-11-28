import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Plus,
  X,
  Trash2,
  Heart,
  Smile,
  BookMarked,
  Sparkles,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';
import { useJournalStore } from '@/features/journal/stores/useJournalStore';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';

const MOODS = [
  { id: 'peaceful', label: 'প্রশান্ত (Peaceful)', emoji: '🕊️' },
  { id: 'grateful', label: 'কৃতজ্ঞ (Grateful)', emoji: '🤲' },
  { id: 'seeking', label: 'ক্ষমা প্রার্থী (Repentant)', emoji: '💧' },
  { id: 'hopeful', label: 'আশাবাদী (Hopeful)', emoji: '🌱' },
];

export default function JournalScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { entries, loadEntries, addEntry, deleteEntry } = useJournalStore();

  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [selectedMood, setSelectedMood] = useState('grateful');

  useEffect(() => {
    loadEntries();
  }, []);

  const handleSaveEntry = async () => {
    if (!content.trim()) {
      Alert.alert('অপূর্ণ নোট', 'অনুগ্রহ করে আপনার অনুভূতি বা প্রতিফলন লিখুন।');
      return;
    }

    await addEntry(
      title.trim() || 'দৈনিক আত্মশুদ্ধি প্রতিফলন',
      content.trim(),
      gratitude.trim() || undefined,
      selectedMood
    );

    setTitle('');
    setContent('');
    setGratitude('');
    setModalVisible(false);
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
            আমল ও আত্মশুদ্ধি জার্নাল
          </Typography>
          <Typography variant="caption" color={theme.colors.textSecondary}>
            Private Worship & Gratitude Diary
          </Typography>
        </View>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={[styles.addBtn, { backgroundColor: theme.colors.primary }]}
        >
          <Plus color="#FFFFFF" size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Gratitude Prompt Hero */}
        <Card variant="accent" style={styles.heroCard}>
          <View style={styles.heroRow}>
            <View style={{ flex: 1 }}>
              <Typography variant="caption" weight="bold" color="rgba(255,255,255,0.85)">
                দৈনিক শুকরিয়া • DAILY GRATITUDE
              </Typography>
              <Typography variant="title" color="#FFFFFF" weight="bold" style={{ marginTop: 2 }}>
                "যদি তোমরা কৃতজ্ঞতা স্বীকার কর, তবে আমি অবশ্যই তোমাদের বাড়িয়ে দেব।"
              </Typography>
              <Typography variant="caption" color="rgba(255,255,255,0.8)" style={{ marginTop: 4 }}>
                — সূরা ইব্রাহিম • ৭
              </Typography>
            </View>
          </View>

          <Button
            title="+ নতুন অনুভূতি বা শুকরিয়া লিখুন"
            variant="gold"
            size="sm"
            onPress={() => setModalVisible(true)}
            style={{ marginTop: 12, alignSelf: 'flex-start' }}
          />
        </Card>

        {/* Entries List */}
        <View style={styles.entriesSection}>
          <Typography variant="title" weight="bold" style={{ marginBottom: 12 }}>
            আপনার সংরক্ষিত প্রতিফলন ({toBengaliNumerals(entries.length)})
          </Typography>

          {entries.length === 0 ? (
            <Card variant="subtle" style={styles.emptyCard}>
              <BookMarked color={theme.colors.textMuted} size={36} />
              <Typography variant="title" weight="semibold" style={{ marginTop: 10 }}>
                কোনো জার্নাল এন্ট্রি নেই
              </Typography>
              <Typography variant="bodySm" color={theme.colors.textSecondary} align="center" style={{ marginTop: 4 }}>
                নামাজের অনুভূতি, দোয়ার তালিকা কিংবা আল্লাহর প্রতি কৃতজ্ঞতা প্রকাশ করে আপনার প্রথম এন্ট্রিটি যুক্ত করুন। এটি সম্পূর্ণ আপনার ডিভাইসে সুরক্ষিত থাকে।
              </Typography>
            </Card>
          ) : (
            entries.map((item) => (
              <Card key={item.id} variant="outlined" style={styles.entryCard}>
                <View style={styles.entryHeader}>
                  <View style={{ flex: 1 }}>
                    <Typography variant="title" weight="bold">
                      {item.title}
                    </Typography>
                    <Typography variant="caption" color={theme.colors.textMuted}>
                      {item.date} • {MOODS.find((m) => m.id === item.mood)?.emoji || '🤲'}{' '}
                      {MOODS.find((m) => m.id === item.mood)?.label || 'কৃতজ্ঞ'}
                    </Typography>
                  </View>

                  <TouchableOpacity
                    onPress={() => deleteEntry(item.id)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Trash2 color={theme.colors.textMuted} size={18} />
                  </TouchableOpacity>
                </View>

                {item.gratitude && (
                  <View style={[styles.gratitudeBox, { backgroundColor: theme.isDark ? '#2D2817' : '#FDF8E7' }]}>
                    <Typography variant="caption" weight="bold" color={theme.colors.accent}>
                      আলহামদুলিল্লাহ যা পেয়েছি:
                    </Typography>
                    <Typography variant="bodySm" color={theme.colors.text} style={{ marginTop: 2 }}>
                      {item.gratitude}
                    </Typography>
                  </View>
                )}

                <Typography variant="body" style={styles.entryContent}>
                  {item.content}
                </Typography>
              </Card>
            ))
          )}
        </View>
      </ScrollView>

      {/* New Entry Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView edges={['top']} style={[styles.modalContainer, { backgroundColor: theme.colors.background }]}>
          <View style={[styles.modalHeader, { backgroundColor: theme.colors.card, borderBottomColor: theme.colors.cardBorder }]}>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <X color={theme.colors.text} size={24} />
            </TouchableOpacity>

            <Typography variant="title" weight="bold">
              নতুন প্রতিফলন লিখুন
            </Typography>

            <TouchableOpacity onPress={handleSaveEntry}>
              <Typography variant="body" weight="bold" color={theme.colors.primary}>
                সংরক্ষণ
              </Typography>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.modalContent}>
            {/* Title Input */}
            <Typography variant="caption" color={theme.colors.textSecondary} style={styles.inputLabel}>
              শিরোনাম (ঐচ্ছিক)
            </Typography>
            <TextInput
              placeholder="যেমন: আজকের তাহাজ্জুদ ও অন্তরের প্রশান্তি..."
              placeholderTextColor={theme.colors.textMuted}
              value={title}
              onChangeText={setTitle}
              style={[
                styles.modalInput,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.cardBorder,
                  color: theme.colors.text,
                },
              ]}
            />

            {/* Gratitude Prompt */}
            <Typography variant="caption" color={theme.colors.textSecondary} style={styles.inputLabel}>
              আজকে কোন ৩টি নিয়ামতের জন্য আল্লাহর কাছে কৃতজ্ঞ?
            </Typography>
            <TextInput
              placeholder="১. সুস্থতা ২. পরিবার ৩. নামাজ পড়ার তাওফিক..."
              placeholderTextColor={theme.colors.textMuted}
              value={gratitude}
              onChangeText={setGratitude}
              style={[
                styles.modalInput,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.cardBorder,
                  color: theme.colors.text,
                },
              ]}
            />

            {/* Content Input */}
            <Typography variant="caption" color={theme.colors.textSecondary} style={styles.inputLabel}>
              আপনার অনুভূতি, ব্যক্তিগত দোয়া বা আত্মশুদ্ধি চিন্তা
            </Typography>
            <TextInput
              placeholder="এখানে আপনার মনের অনুভূতি বা দোয়ার কথা লিখুন..."
              placeholderTextColor={theme.colors.textMuted}
              value={content}
              onChangeText={setContent}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              style={[
                styles.modalTextArea,
                {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.cardBorder,
                  color: theme.colors.text,
                },
              ]}
            />

            {/* Mood Selector */}
            <Typography variant="caption" color={theme.colors.textSecondary} style={styles.inputLabel}>
              বর্তমান মানসিক বা আত্মিক অবস্থা:
            </Typography>
            <View style={styles.moodRow}>
              {MOODS.map((m) => {
                const isSelected = selectedMood === m.id;
                return (
                  <TouchableOpacity
                    key={m.id}
                    onPress={() => setSelectedMood(m.id)}
                    style={[
                      styles.moodPill,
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
                      {m.emoji} {m.label.split(' ')[0]}
                    </Typography>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Button
              title="জার্নালে সংরক্ষণ করুন"
              size="lg"
              fullWidth
              onPress={handleSaveEntry}
              style={{ marginTop: 24 }}
            />
          </ScrollView>
        </SafeAreaView>
      </Modal>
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
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  heroCard: {
    padding: 18,
    marginBottom: 16,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  entriesSection: {
    marginTop: 8,
  },
  emptyCard: {
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  entryCard: {
    padding: 16,
    marginBottom: 12,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  gratitudeBox: {
    padding: 10,
    borderRadius: 8,
    marginVertical: 6,
  },
  entryContent: {
    lineHeight: 22,
    marginTop: 6,
  },
  modalContainer: { flex: 1 },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  modalContent: {
    padding: 20,
    paddingBottom: 40,
  },
  inputLabel: {
    marginBottom: 6,
    marginTop: 10,
  },
  modalInput: {
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 14,
  },
  modalTextArea: {
    height: 120,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingTop: 10,
    fontSize: 14,
  },
  moodRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  moodPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
});
