import { useQueryClient } from '@tanstack/react-query';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { SORT_LABEL } from '@/data/labels';
import { machineKeys } from '@/hooks/useMachines';
import { usePreferences } from '@/hooks/usePreferences';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import type { SortOrder } from '@/store/usePreferencesStore';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '@/theme';

const SORT_OPTIONS: SortOrder[] = ['name', 'zone', 'tokens'];

export function SettingsScreen() {
  const { sortOrder, setSortOrder, compactMode, setCompactMode } = usePreferences();
  const queryClient = useQueryClient();
  const simulateOffline = usePreferencesStore((state) => state.simulateOffline);
  const setSimulateOffline = usePreferencesStore((state) => state.setSimulateOffline);

  const handleOfflineChange = (value: boolean): void => {
    setSimulateOffline(value);
    void queryClient.invalidateQueries({ queryKey: machineKeys.all });
  };

  return (
    <View style={styles.screen}>
      <View style={styles.group}>
        <Text style={styles.label}>Ordenar máquinas por</Text>
        <View style={styles.chips}>
          {SORT_OPTIONS.map((option) => {
            const selected = sortOrder === option;
            return (
              <Pressable
                key={option}
                onPress={() => setSortOrder(option)}
                style={[styles.chip, selected && styles.chipSelected]}
              >
                <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>
                  {SORT_LABEL[option]}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.rowText}>
          <Text style={styles.label}>Modo compacto</Text>
          <Text style={styles.hint}>Tarjetas con menos información</Text>
        </View>
        <Switch
          value={compactMode}
          onValueChange={setCompactMode}
          trackColor={{ false: COLORS.surfaceRaised, true: COLORS.tokenDark }}
          thumbColor={compactMode ? COLORS.token : COLORS.muted}
        />
      </View>

      <View style={styles.row}>
        <View style={styles.rowText}>
          <Text style={styles.label}>Simular sin conexión</Text>
          <Text style={styles.hint}>Prueba la caché: la lista sale del almacenamiento local</Text>
        </View>
        <Switch
          value={simulateOffline}
          onValueChange={handleOfflineChange}
          trackColor={{ false: COLORS.surfaceRaised, true: COLORS.tokenDark }}
          thumbColor={simulateOffline ? COLORS.token : COLORS.muted}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.ink,
    padding: SPACING.lg,
    gap: SPACING.xl,
  },
  group: { gap: SPACING.sm },
  label: { fontSize: TYPOGRAPHY.body, fontWeight: '700', color: COLORS.bone },
  hint: { fontSize: TYPOGRAPHY.caption, color: COLORS.muted },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.surfaceRaised,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  chipSelected: { backgroundColor: COLORS.token, borderColor: COLORS.token },
  chipLabel: { fontSize: TYPOGRAPHY.body, color: COLORS.bone },
  chipLabelSelected: { color: COLORS.ink, fontWeight: '700' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
  },
  rowText: { flex: 1, gap: SPACING.xs },
});
