import React from 'react';
import { View, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { X, ArrowUp, ArrowDown, Eye, EyeOff } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Button } from '@/shared/components/Button';
import { useDashboardStore } from '@/features/dashboard/stores/useDashboardStore';

export default function WidgetSettingsModal() {
  const router = useRouter();
  const { theme } = useTheme();
  const { widgets, toggleWidget, reorderWidgets } = useDashboardStore();

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newWidgets = [...widgets];
    const temp = newWidgets[index];
    newWidgets[index] = newWidgets[index - 1];
    newWidgets[index - 1] = temp;
    reorderWidgets(newWidgets.map((w) => w.id));
  };

  const handleMoveDown = (index: number) => {
    if (index === widgets.length - 1) return;
    const newWidgets = [...widgets];
    const temp = newWidgets[index];
    newWidgets[index] = newWidgets[index + 1];
    newWidgets[index + 1] = temp;
    reorderWidgets(newWidgets.map((w) => w.id));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Typography variant="h3" weight="bold">Customize Dashboard</Typography>
        <TouchableOpacity
          onPress={() => router.back()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <X color={theme.colors.text} size={24} />
        </TouchableOpacity>
      </View>

      <Typography variant="bodySm" color={theme.colors.textSecondary} style={styles.subtitle}>
        Rearrange your daily dashboard widgets or hide widgets you don't need right now.
      </Typography>

      <ScrollView contentContainerStyle={styles.list}>
        {widgets.map((widget, index) => {
          const isEnabled = widget.enabled === 1;
          return (
            <Card key={widget.id} variant="outlined" style={styles.widgetCard}>
              <View style={styles.widgetRow}>
                <View style={styles.widgetInfo}>
                  <Typography variant="body" weight="semibold">
                    {widget.title}
                  </Typography>
                  <Typography variant="caption">
                    Position #{index + 1} • {isEnabled ? 'Visible' : 'Hidden'}
                  </Typography>
                </View>

                <View style={styles.actionControls}>
                  {/* Move Up */}
                  <TouchableOpacity
                    disabled={index === 0}
                    onPress={() => handleMoveUp(index)}
                    style={[styles.arrowButton, index === 0 && { opacity: 0.3 }]}
                  >
                    <ArrowUp color={theme.colors.text} size={18} />
                  </TouchableOpacity>

                  {/* Move Down */}
                  <TouchableOpacity
                    disabled={index === widgets.length - 1}
                    onPress={() => handleMoveDown(index)}
                    style={[styles.arrowButton, index === widgets.length - 1 && { opacity: 0.3 }]}
                  >
                    <ArrowDown color={theme.colors.text} size={18} />
                  </TouchableOpacity>

                  {/* Switch */}
                  <Switch
                    value={isEnabled}
                    onValueChange={(val) => toggleWidget(widget.id, val)}
                    trackColor={{ false: '#CBD5E1', true: theme.colors.primary }}
                    thumbColor="#FFFFFF"
                  />
                </View>
              </View>
            </Card>
          );
        })}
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
  subtitle: {
    paddingHorizontal: 20,
    marginTop: 6,
    marginBottom: 16,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 10,
  },
  widgetCard: {
    padding: 14,
  },
  widgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  widgetInfo: {
    flex: 1,
  },
  actionControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  arrowButton: {
    padding: 6,
    borderRadius: 6,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
});
