import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '@/theme';

type Props<T extends FieldValues> = TextInputProps & {
  control: Control<T, any, any>;
  name: Path<T>;
  label: string;
};

export function FormField<T extends FieldValues>({
  control,
  name,
  label,
  ...inputProps
}: Props<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={styles.wrapper}>
          <Text style={styles.label}>{label}</Text>
          <TextInput
            placeholderTextColor={COLORS.muted}
            style={[styles.input, error && styles.inputError]}
            value={value == null ? '' : String(value)}
            onChangeText={onChange}
            onBlur={onBlur}
            {...inputProps}
          />
          {error && <Text style={styles.error}>{error.message}</Text>}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: SPACING.xs },
  label: { fontSize: TYPOGRAPHY.body, fontWeight: '700', color: COLORS.bone },
  input: {
    backgroundColor: COLORS.surface,
    color: COLORS.bone,
    fontSize: TYPOGRAPHY.body,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.surfaceRaised,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  inputError: { borderColor: COLORS.cabinet },
  error: { fontSize: TYPOGRAPHY.caption, color: COLORS.cabinet },
});
