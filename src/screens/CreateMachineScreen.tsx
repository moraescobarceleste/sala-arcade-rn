import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { FormField } from '@/components/FormField';
import { GENRE_LABEL } from '@/data/labels';
import { useCreateMachine } from '@/hooks/useMachines';
import type { HomeStackParamList } from '@/navigation/types';
import { MACHINE_GENRES, machineSchema } from '@/schemas/machineSchema';
import type { MachineFormData, MachineFormInput } from '@/schemas/machineSchema';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '@/theme';

export function CreateMachineScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList, 'HomeCreate'>>();
  const { mutate, isPending, isError } = useCreateMachine();

  const { control, handleSubmit } = useForm<MachineFormInput, unknown, MachineFormData>({
    resolver: zodResolver(machineSchema),
    defaultValues: { name: '', genre: undefined, zone: '', tokensPerPlay: '' },
  });

  const onSubmit = (data: MachineFormData): void => {
    mutate(data, { onSuccess: () => navigation.goBack() });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <FormField control={control} name="name" label="Nombre de la máquina" placeholder="Ej. Space Raiders" />

        <Controller
          control={control}
          name="genre"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <View style={styles.group}>
              <Text style={styles.label}>Género</Text>
              <View style={styles.chips}>
                {MACHINE_GENRES.map((genre) => {
                  const selected = value === genre;
                  return (
                    <Pressable
                      key={genre}
                      onPress={() => onChange(genre)}
                      style={[styles.chip, selected && styles.chipSelected]}
                    >
                      <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>
                        {GENRE_LABEL[genre]}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              {error && <Text style={styles.error}>{error.message}</Text>}
            </View>
          )}
        />

        <FormField control={control} name="zone" label="Zona" placeholder="Ej. Zona A" />
        <FormField
          control={control}
          name="tokensPerPlay"
          label="Fichas por partida"
          placeholder="1 a 20"
          keyboardType="numeric"
        />

        {isError && <Text style={styles.error}>No pudimos guardar la máquina. Intenta de nuevo.</Text>}

        <Pressable
          onPress={handleSubmit(onSubmit)}
          disabled={isPending}
          style={[styles.submit, isPending && styles.submitDisabled]}
        >
          {isPending ? (
            <ActivityIndicator color={COLORS.ink} />
          ) : (
            <Text style={styles.submitLabel}>Guardar máquina</Text>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.lg },
  group: { gap: SPACING.xs },
  label: { fontSize: TYPOGRAPHY.body, fontWeight: '700', color: COLORS.bone },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.surfaceRaised,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  chipSelected: { backgroundColor: COLORS.token, borderColor: COLORS.token },
  chipLabel: { fontSize: TYPOGRAPHY.body, color: COLORS.bone },
  chipLabelSelected: { color: COLORS.ink, fontWeight: '700' },
  error: { fontSize: TYPOGRAPHY.caption, color: COLORS.cabinet },
  submit: {
    backgroundColor: COLORS.token,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  submitDisabled: { opacity: 0.6 },
  submitLabel: { fontSize: TYPOGRAPHY.body, fontWeight: '800', color: COLORS.ink },
});
