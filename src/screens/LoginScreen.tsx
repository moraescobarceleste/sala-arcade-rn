import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

import { getAuthErrorMessage } from '@/api/auth';
import { FormField } from '@/components/FormField';
import { loginSchema } from '@/schemas/authSchema';
import type { LoginFormData } from '@/schemas/authSchema';
import { useAuthStore } from '@/store/useAuthStore';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '@/theme';

export function LoginScreen() {
  const login = useAuthStore((state) => state.login);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = async (data: LoginFormData): Promise<void> => {
    setErrorMessage(null);
    try {
      await login(data);
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error));
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Sala Arcade</Text>
        <Text style={styles.subtitle}>Inicia sesión para jugar</Text>

        <FormField
          control={control}
          name="username"
          label="Usuario"
          placeholder="Tu usuario"
          autoCapitalize="none"
          autoCorrect={false}
        />
        <FormField
          control={control}
          name="password"
          label="Contraseña"
          placeholder="Tu contraseña"
          secureTextEntry
          autoCapitalize="none"
        />

        {errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

        <Pressable
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          style={[styles.submit, isSubmitting && styles.submitDisabled]}
        >
          {isSubmitting ? (
            <ActivityIndicator color={COLORS.ink} />
          ) : (
            <Text style={styles.submitLabel}>Entrar</Text>
          )}
        </Pressable>

        <Text style={styles.hint}>Cuenta de prueba: emilys / emilyspass</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.ink },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SPACING.xl,
    gap: SPACING.lg,
  },
  title: {
    fontSize: TYPOGRAPHY.title,
    fontWeight: '800',
    color: COLORS.token,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.muted,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  error: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.cabinet,
    textAlign: 'center',
  },
  submit: {
    backgroundColor: COLORS.token,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  submitDisabled: { opacity: 0.6 },
  submitLabel: { fontSize: TYPOGRAPHY.body, fontWeight: '800', color: COLORS.ink },
  hint: {
    fontSize: TYPOGRAPHY.caption,
    color: COLORS.muted,
    textAlign: 'center',
  },
});
