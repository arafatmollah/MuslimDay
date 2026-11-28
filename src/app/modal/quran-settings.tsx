import React from 'react';
import { View, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { X, Minus, Plus, Check } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Button } from '@/shared/components/Button';
import { useQuranStore } from '@/features/quran/stores/useQuranStore';
import { useQuranAudioStore } from '@/features/quran/stores/useQuranAudioStore';
import { RECITERS } from '@/features/quran/data/reciters';

export default function QuranSettingsModal() {
  const router = useRouter();
  const { theme } = useTheme();
  const { readerSettings, updateReaderSettings } = useQuranStore();
  const { reciterId, setReciter } = useQuranAudioStore();

  const handleReciterChange = (id: string) => {
    setReciter(id);
    updateReaderSettings({ selectedReciter: id });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Typography variant="h3" weight="bold">Quran Reader Settings</Typography>
        <TouchableOpacity
          onPress={() => router.back()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <X color={theme.colors.text} size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Font Size Adjusters */}
        <Typography variant="title" weight="semibold" style={styles.sectionTitle}>
          Typography & Font Sizes
        </Typography>

        <Card variant="outlined" style={styles.card}>
          {/* Arabic Font Size */}
          <View style={styles.row}>
            <View>
              <Typography variant="body" weight="medium">Arabic Font Size</Typography>
              <Typography variant="caption" color={theme.colors.textSecondary}>
                {readerSettings.arabicFontSize}px
              </Typography>
            </View>
            <View style={styles.counterRow}>
              <TouchableOpacity
                onPress={() =>
                  updateReaderSettings({
                    arabicFontSize: Math.max(20, readerSettings.arabicFontSize - 2),
                  })
                }
                style={[styles.counterBtn, { backgroundColor: theme.colors.surfaceSubtle }]}
              >
                <Minus color={theme.colors.text} size={16} />
              </TouchableOpacity>
              <Typography variant="body" weight="bold" style={styles.counterVal}>
                {readerSettings.arabicFontSize}
              </Typography>
              <TouchableOpacity
                onPress={() =>
                  updateReaderSettings({
                    arabicFontSize: Math.min(42, readerSettings.arabicFontSize + 2),
                  })
                }
                style={[styles.counterBtn, { backgroundColor: theme.colors.surfaceSubtle }]}
              >
                <Plus color={theme.colors.text} size={16} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Translation Font Size */}
          <View style={styles.row}>
            <View>
              <Typography variant="body" weight="medium">Translation Font Size</Typography>
              <Typography variant="caption" color={theme.colors.textSecondary}>
                {readerSettings.translationFontSize}px
              </Typography>
            </View>
            <View style={styles.counterRow}>
              <TouchableOpacity
                onPress={() =>
                  updateReaderSettings({
                    translationFontSize: Math.max(12, readerSettings.translationFontSize - 1),
                  })
                }
                style={[styles.counterBtn, { backgroundColor: theme.colors.surfaceSubtle }]}
              >
                <Minus color={theme.colors.text} size={16} />
              </TouchableOpacity>
              <Typography variant="body" weight="bold" style={styles.counterVal}>
                {readerSettings.translationFontSize}
              </Typography>
              <TouchableOpacity
                onPress={() =>
                  updateReaderSettings({
                    translationFontSize: Math.min(24, readerSettings.translationFontSize + 1),
                  })
                }
                style={[styles.counterBtn, { backgroundColor: theme.colors.surfaceSubtle }]}
              >
                <Plus color={theme.colors.text} size={16} />
              </TouchableOpacity>
            </View>
          </View>
        </Card>

        {/* Visibility Toggles */}
        <Typography variant="title" weight="semibold" style={styles.sectionTitle}>
          Display Options
        </Typography>

        <Card variant="outlined" style={styles.card}>
          <View style={styles.row}>
            <Typography variant="body" weight="medium">Show Arabic Text</Typography>
            <Switch
              value={readerSettings.showArabic}
              onValueChange={(val) => updateReaderSettings({ showArabic: val })}
              trackColor={{ false: '#CBD5E1', true: theme.colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Typography variant="body" weight="medium">Show Bengali Translation</Typography>
            <Switch
              value={readerSettings.showBengali}
              onValueChange={(val) => updateReaderSettings({ showBengali: val })}
              trackColor={{ false: '#CBD5E1', true: theme.colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Typography variant="body" weight="medium">Show English Translation</Typography>
            <Switch
              value={readerSettings.showEnglish}
              onValueChange={(val) => updateReaderSettings({ showEnglish: val })}
              trackColor={{ false: '#CBD5E1', true: theme.colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Typography variant="body" weight="medium">Show Transliteration</Typography>
            <Switch
              value={readerSettings.showTransliteration}
              onValueChange={(val) => updateReaderSettings({ showTransliteration: val })}
              trackColor={{ false: '#CBD5E1', true: theme.colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View>
              <Typography variant="body" weight="medium">Word-by-Word View</Typography>
              <Typography variant="caption" color={theme.colors.textSecondary}>
                Arabic vocabulary with Bengali & English
              </Typography>
            </View>
            <Switch
              value={readerSettings.wordByWordMode}
              onValueChange={(val) => updateReaderSettings({ wordByWordMode: val })}
              trackColor={{ false: '#CBD5E1', true: theme.colors.accent }}
              thumbColor="#FFFFFF"
            />
          </View>
        </Card>

        {/* Audio Reciter Picker */}
        <Typography variant="title" weight="semibold" style={styles.sectionTitle}>
          Audio Reciter (ক্বারী নির্বাচন)
        </Typography>

        <Card variant="outlined" style={styles.card}>
          {RECITERS.map((r, idx) => {
            const isSelected = reciterId === r.id;
            return (
              <React.Fragment key={r.id}>
                <TouchableOpacity
                  onPress={() => handleReciterChange(r.id)}
                  style={styles.reciterRow}
                >
                  <View style={{ flex: 1 }}>
                    <Typography
                      variant="body"
                      weight={isSelected ? 'bold' : 'medium'}
                      color={isSelected ? theme.colors.primary : theme.colors.text}
                    >
                      {r.name}
                    </Typography>
                    <Typography variant="caption" color={theme.colors.textSecondary}>
                      {r.subtext}
                    </Typography>
                  </View>
                  {isSelected && <Check color={theme.colors.primary} size={20} />}
                </TouchableOpacity>
                {idx < RECITERS.length - 1 && <View style={styles.divider} />}
              </React.Fragment>
            );
          })}
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Done"
          size="lg"
          fullWidth
          onPress={() => router.back()}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  content: {
    padding: 20,
    paddingBottom: 24,
  },
  sectionTitle: {
    marginTop: 14,
    marginBottom: 10,
  },
  card: {
    padding: 16,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  counterBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterVal: {
    width: 28,
    textAlign: 'center',
  },
  reciterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.06)',
    marginVertical: 12,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
});
