import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Vibration,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  RotateCcw,
  Volume2,
  VolumeX,
  Smartphone,
  Plus,
  Check,
  ChevronDown,
  Sparkles,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';
import { useTasbeehStore } from '@/features/tasbeeh/stores/useTasbeehStore';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';
import { TasbeehEntity } from '@/core/database/repositories/tasbeehRepository';

export default function DigitalTasbeehScreen() {
  const router = useRouter();
  const { theme } = useTheme();

  const {
    items,
    activeItem,
    hapticEnabled,
    soundEnabled,
    loadItems,
    setActiveItem,
    incrementCount,
    resetCount,
    setTargetCount,
    addCustomDhikr,
    toggleHaptic,
    toggleSound,
    getTotalCountAll,
  } = useTasbeehStore();

  const [presetModalVisible, setPresetModalVisible] = useState(false);
  const [customModalVisible, setCustomModalVisible] = useState(false);
  const [customArabic, setCustomArabic] = useState('');
  const [customTranslit, setCustomTranslit] = useState('');
  const [customMeaning, setCustomMeaning] = useState('');
  const [customTarget, setCustomTarget] = useState('33');

  useEffect(() => {
    loadItems();
  }, []);

  const handleTap = () => {
    if (hapticEnabled && Platform.OS !== 'web') {
      try {
        Vibration.vibrate(25);
      } catch (e) {
        // ignore
      }
    }
    incrementCount();
  };

  const handleCreateCustom = async () => {
    if (!customTranslit.trim()) return;
    const target = parseInt(customTarget, 10) || 33;
    await addCustomDhikr(
      customArabic.trim() || customTranslit.trim(),
      customTranslit.trim(),
      customMeaning.trim() || 'Custom Dhikr',
      target
    );
    setCustomArabic('');
    setCustomTranslit('');
    setCustomMeaning('');
    setCustomModalVisible(false);
  };

  const currentCount = activeItem?.current_count || 0;
  const targetCount = activeItem?.target_count || 33;
  const progressPercent = Math.min(100, Math.round((currentCount / targetCount) * 100));

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Top Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.card, borderBottomColor: theme.colors.cardBorder }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ArrowLeft color={theme.colors.text} size={22} />
        </TouchableOpacity>
        <Typography variant="title" weight="bold">ডিজিটাল তাসবীহ</Typography>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={toggleHaptic} style={styles.iconBtn}>
            <Smartphone color={hapticEnabled ? theme.colors.primary : theme.colors.textMuted} size={20} />
          </TouchableOpacity>
          <TouchableOpacity onPress={resetCount} style={styles.iconBtn}>
            <RotateCcw color={theme.colors.textSecondary} size={20} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Preset Selector Card */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setPresetModalVisible(true)}
          style={[styles.selectorCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.cardBorder }]}
        >
          <View style={styles.selectorLeft}>
            <Typography variant="caption" color={theme.colors.textMuted}>বর্তমান জিকির</Typography>
            <Typography variant="h3" weight="bold" color={theme.colors.primary} style={styles.arabicHeading}>
              {activeItem?.arabic || 'سُبْحَانَ اللَّهِ'}
            </Typography>
            <Typography variant="body" weight="semibold">
              {activeItem?.transliteration || 'SubhanAllah'}
            </Typography>
            <Typography variant="caption" color={theme.colors.textSecondary}>
              {activeItem?.bengali_translation || activeItem?.translation || 'আল্লাহ অতি পবিত্র'}
            </Typography>
          </View>
          <ChevronDown color={theme.colors.textSecondary} size={20} />
        </TouchableOpacity>

        {/* Target Buttons */}
        <View style={styles.targetRow}>
          {[33, 99, 100, 1000].map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => setTargetCount(t)}
              style={[
                styles.targetBtn,
                {
                  backgroundColor: targetCount === t ? theme.colors.primary : theme.colors.card,
                  borderColor: targetCount === t ? theme.colors.primary : theme.colors.cardBorder,
                },
              ]}
            >
              <Typography
                variant="caption"
                weight="bold"
                color={targetCount === t ? '#FFFFFF' : theme.colors.textSecondary}
              >
                {toBengaliNumerals(t)}
              </Typography>
            </TouchableOpacity>
          ))}
        </View>

        {/* Big Interactive Tap Circle */}
        <View style={styles.counterWrapper}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleTap}
            style={[
              styles.tapCircle,
              {
                backgroundColor: theme.isDark ? '#1C2923' : '#E8F5EE',
                borderColor: theme.colors.primary,
              },
            ]}
          >
            <Typography variant="caption" color={theme.colors.textMuted} style={styles.tapLabel}>
              গণনা করতে স্পর্শ করুন
            </Typography>
            <Typography variant="h1" weight="bold" color={theme.colors.primary} style={styles.counterNum}>
              {toBengaliNumerals(currentCount)}
            </Typography>
            <View style={styles.targetProgressPill}>
              <Typography variant="caption" weight="medium" color={theme.colors.textSecondary}>
                লক্ষ্য: {toBengaliNumerals(targetCount)} ({toBengaliNumerals(progressPercent)}%)
              </Typography>
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statsContainer}>
          <Card variant="outlined" style={styles.statCard}>
            <Typography variant="caption" color={theme.colors.textMuted}>এই জিকিরে মোট</Typography>
            <Typography variant="title" weight="bold" color={theme.colors.primary}>
              {toBengaliNumerals(activeItem?.total_count || 0)}
            </Typography>
          </Card>
          <Card variant="outlined" style={styles.statCard}>
            <Typography variant="caption" color={theme.colors.textMuted}>সর্বমোট জিকির</Typography>
            <Typography variant="title" weight="bold" color={theme.colors.accent}>
              {toBengaliNumerals(getTotalCountAll())}
            </Typography>
          </Card>
        </View>
      </ScrollView>

      {/* Preset Picker Modal */}
      <Modal visible={presetModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { backgroundColor: theme.colors.card }]}>
            <View style={styles.modalHeader}>
              <Typography variant="title" weight="bold">জিকির নির্বাচন করুন</Typography>
              <TouchableOpacity onPress={() => setPresetModalVisible(false)}>
                <Typography variant="body" color={theme.colors.primary} weight="bold">সম্পন্ন</Typography>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalList}>
              {items.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => {
                    setActiveItem(item);
                    setPresetModalVisible(false);
                  }}
                  style={[
                    styles.presetOption,
                    {
                      borderColor: activeItem?.id === item.id ? theme.colors.primary : theme.colors.cardBorder,
                      backgroundColor: activeItem?.id === item.id ? (theme.isDark ? '#1C2923' : '#E8F5EE') : 'transparent',
                    },
                  ]}
                >
                  <View style={styles.presetTextCol}>
                    <Typography variant="body" weight="bold">{item.transliteration}</Typography>
                    <Typography variant="title" color={theme.colors.primary}>{item.arabic}</Typography>
                    <Typography variant="caption" color={theme.colors.textSecondary}>
                      {item.bengali_translation || item.translation}
                    </Typography>
                  </View>
                  {activeItem?.id === item.id && <Check color={theme.colors.primary} size={20} />}
                </TouchableOpacity>
              ))}

              <Button
                title="+ নতুন নিজস্ব জিকির যোগ করুন"
                variant="outline"
                onPress={() => {
                  setPresetModalVisible(false);
                  setCustomModalVisible(true);
                }}
                style={styles.addCustomBtn}
              />
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Add Custom Dhikr Modal */}
      <Modal visible={customModalVisible} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: theme.colors.card }]}>
            <Typography variant="title" weight="bold" style={styles.boxTitle}>
              নিজস্ব জিকির যুক্ত করুন
            </Typography>
            <TextInput
              placeholder="আরবি (ঐচ্ছিক)"
              placeholderTextColor={theme.colors.textMuted}
              value={customArabic}
              onChangeText={setCustomArabic}
              style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.cardBorder }]}
            />
            <TextInput
              placeholder="উচ্চারণ (যেমন: লা হাওলা ওয়ালা...)"
              placeholderTextColor={theme.colors.textMuted}
              value={customTranslit}
              onChangeText={setCustomTranslit}
              style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.cardBorder }]}
            />
            <TextInput
              placeholder="অর্থ / অনুবাদ"
              placeholderTextColor={theme.colors.textMuted}
              value={customMeaning}
              onChangeText={setCustomMeaning}
              style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.cardBorder }]}
            />
            <TextInput
              placeholder="লক্ষ্য সংখ্যা (যেমন: ৩৩ বা ১০০)"
              placeholderTextColor={theme.colors.textMuted}
              value={customTarget}
              keyboardType="number-pad"
              onChangeText={setCustomTarget}
              style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.cardBorder }]}
            />
            <View style={styles.modalBtnRow}>
              <Button
                title="বাতিল"
                variant="ghost"
                onPress={() => setCustomModalVisible(false)}
                style={styles.modalBtn}
              />
              <Button
                title="সংরক্ষণ করুন"
                onPress={handleCreateCustom}
                style={styles.modalBtn}
              />
            </View>
          </View>
        </View>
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
  headerActions: { flexDirection: 'row', gap: 8 },
  iconBtn: { padding: 8 },
  scrollContent: { padding: 16, alignItems: 'center' },
  selectorCard: {
    width: '100%',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  selectorLeft: { flex: 1 },
  arabicHeading: { marginVertical: 4 },
  targetRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  targetBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  counterWrapper: {
    marginVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tapCircle: {
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  tapLabel: { marginBottom: 8 },
  counterNum: { fontSize: 56, lineHeight: 64 },
  targetProgressPill: {
    marginTop: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginTop: 20,
  },
  statCard: {
    flex: 1,
    padding: 14,
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '75%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalList: { marginBottom: 16 },
  presetOption: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  presetTextCol: { flex: 1, gap: 2 },
  addCustomBtn: { marginTop: 8, marginBottom: 20 },
  modalBox: {
    margin: 20,
    borderRadius: 20,
    padding: 20,
    justifyContent: 'center',
  },
  boxTitle: { marginBottom: 16, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
    fontSize: 14,
  },
  modalBtnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 8,
  },
  modalBtn: { minWidth: 100 },
});
